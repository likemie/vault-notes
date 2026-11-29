use aho_corasick::{AhoCorasick, AhoCorasickBuilder, MatchKind};
use pyo3::prelude::*;
use pyo3::types::PySet;
use regex::Regex;
use rustc_hash::{FxHashMap, FxHashSet};
use std::sync::OnceLock;

#[inline]
fn is_ascii_word_char(c: char) -> bool {
    c.is_ascii_alphanumeric() || c == '_'
}

#[inline]
fn is_cjk(c: char) -> bool {
    ('\u{4e00}'..='\u{9fff}').contains(&c)
}

#[inline]
fn casefold_char_into(c: char, buf: &mut String) {
    if c.is_ascii() {
        buf.push(c.to_ascii_lowercase());
        return;
    }
    match c {
        'ß' | 'ẞ' => buf.push_str("ss"),
        'µ' => buf.push('μ'),
        'ς' => buf.push('σ'),
        'İ' => buf.push_str("i\u{0307}"),
        'ſ' => buf.push('s'),
        'ﬀ' => buf.push_str("ff"),
        'ﬁ' => buf.push_str("fi"),
        'ﬂ' => buf.push_str("fl"),
        'ﬃ' => buf.push_str("ffi"),
        'ﬄ' => buf.push_str("ffl"),
        'ﬅ' | 'ﬆ' => buf.push_str("st"),
        _ => {
            for lc in c.to_lowercase() {
                buf.push(lc);
            }
        }
    }
}

#[inline]
fn casefold_char(c: char) -> String {
    let mut s = String::with_capacity(4);
    casefold_char_into(c, &mut s);
    s
}

#[inline]
fn casefold_str(s: &str) -> String {
    let mut out = String::with_capacity(s.len());
    for c in s.chars() {
        casefold_char_into(c, &mut out);
    }
    out
}

#[inline]
fn valid_boundary(
    chars: &[char],
    start: usize,
    end: usize,
    has_ascii_alnum: bool,
    is_single_cjk: bool,
) -> bool {
    if has_ascii_alnum {
        if start > 0 && is_ascii_word_char(chars[start - 1]) {
            return false;
        }
        if end < chars.len() && is_ascii_word_char(chars[end]) {
            return false;
        }
    }
    if is_single_cjk {
        if start > 0 && is_cjk(chars[start - 1]) {
            return false;
        }
        if end < chars.len() && is_cjk(chars[end]) {
            return false;
        }
    }
    true
}

#[inline]
fn append_link_text(out: &mut String, display: &str, target: &str, table_safe: bool) {
    out.push_str("[[");
    out.push_str(target);
    if display != target {
        if table_safe {
            out.push_str("\\|");
        } else {
            out.push('|');
        }
        out.push_str(display);
    }
    out.push_str("]]");
}

struct TermInfo {
    text: String,
    char_len: usize,
    target: String,
    rank: usize,
    exact_only: bool,
    has_ascii_alnum: bool,
    contains_cjk: bool,
    is_single_cjk: bool,
    is_longer_person: bool,
    folded_text: String,
}

#[derive(Default)]
struct ExactNode {
    children: FxHashMap<char, u32>,
    terminals: Vec<u32>,
}

#[derive(Default)]
struct FoldedNode {
    // Fast path for single-char folded keys (99.99% of chars), plus fallback for multi-char folds like ß -> "ss"
    children_char: FxHashMap<char, u32>,
    children_str: FxHashMap<String, u32>,
    terminals: Vec<u32>,
}

#[pyclass]
pub struct RsTermMatcher {
    terms: Vec<TermInfo>,
    exact_nodes: Vec<ExactNode>,
    folded_nodes: Vec<FoldedNode>,
    // Fast ASCII root lookup tables (0 = no child)
    exact_ascii_root: [u32; 128],
    folded_ascii_root: [u32; 128],
}

impl RsTermMatcher {
    #[inline]
    fn exact_root_child(&self, c: char) -> u32 {
        if c.is_ascii() {
            self.exact_ascii_root[c as usize]
        } else {
            self.exact_nodes[0].children.get(&c).copied().unwrap_or(0)
        }
    }

    #[inline]
    fn folded_root_child(&self, c: char, buf: &mut String) -> u32 {
        if c.is_ascii() {
            self.folded_ascii_root[c.to_ascii_lowercase() as usize]
        } else {
            buf.clear();
            casefold_char_into(c, buf);
            let mut it = buf.chars();
            let first = it.next().unwrap();
            if it.next().is_none() {
                self.folded_nodes[0]
                    .children_char
                    .get(&first)
                    .copied()
                    .unwrap_or(0)
            } else {
                self.folded_nodes[0]
                    .children_str
                    .get(buf.as_str())
                    .copied()
                    .unwrap_or(0)
            }
        }
    }

    fn matches_at_into(
        &self,
        chunk: &str,
        chars: &[char],
        byte_offsets: &[usize],
        start: usize,
        out: &mut Vec<u32>,
        buf: &mut String,
    ) {
        out.clear();
        let n = chars.len();

        // 1. Walk exact trie
        let mut node_idx = self.exact_root_child(chars[start]);
        if node_idx != 0 {
            let mut idx = start;
            loop {
                let node = &self.exact_nodes[node_idx as usize];
                if !node.terminals.is_empty() {
                    out.extend_from_slice(&node.terminals);
                }
                idx += 1;
                if idx >= n {
                    break;
                }
                match node.children.get(&chars[idx]) {
                    Some(&next) => node_idx = next,
                    None => break,
                }
            }
        }

        // 2. Walk folded trie
        let mut fnode_idx = self.folded_root_child(chars[start], buf);
        if fnode_idx != 0 {
            let mut idx = start;
            loop {
                let node = &self.folded_nodes[fnode_idx as usize];
                if !node.terminals.is_empty() {
                    out.extend_from_slice(&node.terminals);
                }
                idx += 1;
                if idx >= n {
                    break;
                }
                let c = chars[idx];
                let next = if c.is_ascii() {
                    node.children_char.get(&c.to_ascii_lowercase()).copied()
                } else {
                    buf.clear();
                    casefold_char_into(c, buf);
                    let mut it = buf.chars();
                    let first = it.next().unwrap();
                    if it.next().is_none() {
                        node.children_char.get(&first).copied()
                    } else {
                        node.children_str.get(buf.as_str()).copied()
                    }
                };
                match next {
                    Some(nxt) => fnode_idx = nxt,
                    None => break,
                }
            }
        }

        if out.is_empty() {
            return;
        }

        // Verify exact match_term_at semantics and sort by rank
        out.retain(|&tid| {
            let t = &self.terms[tid as usize];
            let end = start + t.char_len;
            if end > n {
                return false;
            }
            let cand = &chunk[byte_offsets[start]..byte_offsets[end]];
            if cand == t.text {
                return true;
            }
            if t.exact_only {
                return false;
            }
            casefold_str(cand) == t.folded_text
        });

        if out.len() > 1 {
            out.sort_unstable_by_key(|&tid| self.terms[tid as usize].rank);
        }
    }
}

#[pymethods]
impl RsTermMatcher {
    /// terms_data: list of (text, target, exact_only, is_longer_person)
    #[new]
    pub fn new(terms_data: Vec<(String, String, bool, bool)>) -> Self {
        let mut terms = Vec::with_capacity(terms_data.len());
        let mut exact_nodes = vec![ExactNode::default()];
        let mut folded_nodes = vec![FoldedNode::default()];
        let mut exact_ascii_root = [0u32; 128];
        let mut folded_ascii_root = [0u32; 128];

        for (rank, (text, target, exact_only, is_longer_person)) in
            terms_data.into_iter().enumerate()
        {
            let char_len = text.chars().count();
            let has_ascii_alnum = text.chars().any(|c| c.is_ascii_alphanumeric());
            let contains_cjk = text.chars().any(is_cjk);
            let is_single_cjk = char_len == 1 && contains_cjk;
            let folded_text = if exact_only {
                String::new()
            } else {
                casefold_str(&text)
            };

            let tid = rank as u32;
            if char_len > 0 {
                if exact_only {
                    let mut node_idx: u32 = 0;
                    for (ci, c) in text.chars().enumerate() {
                        let existing = exact_nodes[node_idx as usize].children.get(&c).copied();
                        let next = match existing {
                            Some(n) => n,
                            None => {
                                let new_id = exact_nodes.len() as u32;
                                exact_nodes.push(ExactNode::default());
                                exact_nodes[node_idx as usize].children.insert(c, new_id);
                                if ci == 0 && c.is_ascii() {
                                    exact_ascii_root[c as usize] = new_id;
                                }
                                new_id
                            }
                        };
                        node_idx = next;
                    }
                    exact_nodes[node_idx as usize].terminals.push(tid);
                } else {
                    let mut node_idx: u32 = 0;
                    for (ci, c) in text.chars().enumerate() {
                        let cf = casefold_char(c);
                        let mut it = cf.chars();
                        let first = it.next().unwrap();
                        let single = it.next().is_none();
                        let existing = if single {
                            folded_nodes[node_idx as usize]
                                .children_char
                                .get(&first)
                                .copied()
                        } else {
                            folded_nodes[node_idx as usize]
                                .children_str
                                .get(&cf)
                                .copied()
                        };
                        let next = match existing {
                            Some(n) => n,
                            None => {
                                let new_id = folded_nodes.len() as u32;
                                folded_nodes.push(FoldedNode::default());
                                if single {
                                    folded_nodes[node_idx as usize]
                                        .children_char
                                        .insert(first, new_id);
                                    if ci == 0 && first.is_ascii() {
                                        folded_ascii_root[first as usize] = new_id;
                                    }
                                } else {
                                    folded_nodes[node_idx as usize]
                                        .children_str
                                        .insert(cf, new_id);
                                }
                                new_id
                            }
                        };
                        node_idx = next;
                    }
                    folded_nodes[node_idx as usize].terminals.push(tid);
                }
            }

            terms.push(TermInfo {
                text,
                char_len,
                target,
                rank,
                exact_only,
                has_ascii_alnum,
                contains_cjk,
                is_single_cjk,
                is_longer_person,
                folded_text,
            });
        }

        RsTermMatcher {
            terms,
            exact_nodes,
            folded_nodes,
            exact_ascii_root,
            folded_ascii_root,
        }
    }

    pub fn link_plain_text(
        &self,
        chunk: &str,
        current_title: &str,
        already_linked: &Bound<'_, PySet>,
        table_safe: bool,
        use_person_prefix: bool,
    ) -> PyResult<(String, usize)> {
        if chunk.is_empty() {
            return Ok((String::new(), 0));
        }

        // Build char slice and byte offsets once
        let mut chars: Vec<char> = Vec::with_capacity(chunk.len());
        let mut byte_offsets: Vec<usize> = Vec::with_capacity(chunk.len() + 1);
        for (b, c) in chunk.char_indices() {
            byte_offsets.push(b);
            chars.push(c);
        }
        byte_offsets.push(chunk.len());
        let n = chars.len();

        let mut out = String::with_capacity(chunk.len() + 32);
        let mut additions: usize = 0;
        let mut i: usize = 0;
        let mut candidates: Vec<u32> = Vec::with_capacity(8);
        let mut buf = String::with_capacity(8);
        // Lazy local cache of already_linked: only populated when we actually hit a candidate!
        let mut local_linked: Option<FxHashSet<String>> = None;
        let mut newly_added: Vec<String> = Vec::new();

        while i < n {
            // Fast skip positions where no term can start
            let mut j = i;
            while j < n {
                let c = chars[j];
                if self.exact_root_child(c) != 0 || self.folded_root_child(c, &mut buf) != 0 {
                    break;
                }
                j += 1;
            }
            if j > i {
                out.push_str(&chunk[byte_offsets[i]..byte_offsets[j]]);
                i = j;
                if i >= n {
                    break;
                }
            }

            self.matches_at_into(chunk, &chars, &byte_offsets, i, &mut candidates, &mut buf);
            if candidates.is_empty() {
                out.push(chars[i]);
                i += 1;
                continue;
            }

            // Populate local_linked lazily on first candidate hit
            let linked_set = local_linked.get_or_insert_with(|| {
                let mut s = FxHashSet::default();
                for item in already_linked.iter() {
                    if let Ok(st) = item.extract::<String>() {
                        s.insert(st);
                    }
                }
                s
            });

            if use_person_prefix {
                let mut protected_person: Option<&TermInfo> = None;
                for &tid in &candidates {
                    let t = &self.terms[tid as usize];
                    if t.is_longer_person {
                        protected_person = Some(t);
                        break;
                    }
                }
                if let Some(pp) = protected_person {
                    let end = i + pp.char_len;
                    if pp.target != current_title
                        && !linked_set.contains(&pp.target)
                        && valid_boundary(&chars, i, end, pp.has_ascii_alnum, pp.is_single_cjk)
                    {
                        append_link_text(&mut out, &pp.text, &pp.target, table_safe);
                        linked_set.insert(pp.target.clone());
                        newly_added.push(pp.target.clone());
                        additions += 1;
                    } else {
                        out.push_str(&chunk[byte_offsets[i]..byte_offsets[end]]);
                    }
                    i = end;
                    continue;
                }
            }

            let mut preferred_cjk_length: usize = 0;
            for &tid in &candidates {
                let t = &self.terms[tid as usize];
                if t.target != current_title
                    && t.contains_cjk
                    && t.char_len > preferred_cjk_length
                    && valid_boundary(&chars, i, i + t.char_len, t.has_ascii_alnum, t.is_single_cjk)
                {
                    preferred_cjk_length = t.char_len;
                }
            }

            let mut matched: Option<&TermInfo> = None;
            for &tid in &candidates {
                let t = &self.terms[tid as usize];
                if t.target == current_title || linked_set.contains(&t.target) {
                    continue;
                }
                if t.contains_cjk && preferred_cjk_length > t.char_len {
                    continue;
                }
                if !valid_boundary(&chars, i, i + t.char_len, t.has_ascii_alnum, t.is_single_cjk) {
                    continue;
                }
                matched = Some(t);
                break;
            }

            match matched {
                None => {
                    out.push(chars[i]);
                    i += 1;
                }
                Some(m) => {
                    let end = i + m.char_len;
                    let display = &chunk[byte_offsets[i]..byte_offsets[end]];
                    append_link_text(&mut out, display, &m.target, table_safe);
                    linked_set.insert(m.target.clone());
                    newly_added.push(m.target.clone());
                    additions += 1;
                    i = end;
                }
            }
        }

        // Write back newly linked targets to Python set
        for tgt in newly_added {
            already_linked.add(tgt)?;
        }

        Ok((out, additions))
    }
}

struct ExcTermMeta {
    target: String,
    char_len: usize,
    has_ascii_alnum: bool,
    is_single_cjk: bool,
}

/// Fast Aho-Corasick index for mask_link_exceptions's "longer covering term" check.
#[pyclass]
pub struct RsExceptionTermIndex {
    ac: AhoCorasick,
    metas: Vec<ExcTermMeta>,
}

#[pymethods]
impl RsExceptionTermIndex {
    /// all_terms: list of (term_text, target_path)
    #[new]
    pub fn new(all_terms: Vec<(String, String)>) -> PyResult<Self> {
        let mut patterns: Vec<String> = Vec::with_capacity(all_terms.len());
        let mut metas: Vec<ExcTermMeta> = Vec::with_capacity(all_terms.len());
        for (term, target) in all_terms {
            if term.is_empty() {
                continue;
            }
            let char_len = term.chars().count();
            let has_ascii_alnum = term.chars().any(|c| c.is_ascii_alphanumeric());
            let is_single_cjk = char_len == 1 && term.chars().any(is_cjk);
            // Python re.I matches using Unicode lowercase
            patterns.push(term.to_lowercase());
            metas.push(ExcTermMeta {
                target,
                char_len,
                has_ascii_alnum,
                is_single_cjk,
            });
        }
        let ac = AhoCorasickBuilder::new()
            .match_kind(MatchKind::Standard)
            .build(&patterns)
            .map_err(|e| pyo3::exceptions::PyRuntimeError::new_err(e.to_string()))?;
        Ok(RsExceptionTermIndex { ac, metas })
    }

    /// Return all valid-boundary matches in `raw` as (start_char, end_char, term_char_len, target_path).
    pub fn find_all_valid_matches(&self, raw: &str) -> Vec<(usize, usize, usize, String)> {
        if raw.is_empty() {
            return Vec::new();
        }
        let raw_chars: Vec<char> = raw.chars().collect();
        // Build lowercased string while tracking exact char index in `raw` for each byte boundary
        let mut lowered = String::with_capacity(raw.len());
        let mut byte_to_char_start: Vec<usize> = Vec::with_capacity(raw.len() + 1);
        let mut byte_to_char_end: Vec<usize> = Vec::with_capacity(raw.len() + 1);
        for (ci, ch) in raw_chars.iter().enumerate() {
            let lc: String = ch.to_lowercase().collect();
            let b_len = lc.len();
            lowered.push_str(&lc);
            for _ in 0..b_len {
                byte_to_char_start.push(ci);
                byte_to_char_end.push(ci + 1);
            }
        }
        byte_to_char_start.push(raw_chars.len());
        byte_to_char_end.push(raw_chars.len());

        let mut out = Vec::new();
        for m in self.ac.find_overlapping_iter(&lowered) {
            let meta = &self.metas[m.pattern().as_usize()];
            let start_c = byte_to_char_start[m.start()];
            let end_c = byte_to_char_end[m.end() - 1];
            if valid_boundary(
                &raw_chars,
                start_c,
                end_c,
                meta.has_ascii_alnum,
                meta.is_single_cjk,
            ) {
                out.push((start_c, end_c, meta.char_len, meta.target.clone()));
            }
        }
        out
    }
}

// ---------------------------------------------------------------------------
// Compiled regexes for link_exception_visible_map & split_protected_spans
// ---------------------------------------------------------------------------

struct ProtectedRegexes {
    fenced_code: Regex,
    quoted_fenced_code: Regex,
    inline_code: Regex,
    citation_narrative: Regex,
    citation_paren: Regex,
    citation_fw_paren: Regex,
    heading: Regex,
    callout_marker: Regex,
    def_callout: Regex,
    quote_or_gen_callout: Regex,
    table_sep: Regex,
    table_unsafe_cell: Regex,
    embed: Regex,
    md_link: Regex,
    url: Regex,
    html_tag: Regex,
    wikilink: Regex,
}

fn protected_regexes() -> &'static ProtectedRegexes {
    static RE: OnceLock<ProtectedRegexes> = OnceLock::new();
    RE.get_or_init(|| {
        let author = r"[A-Z\u{3400}-\u{9fff}][A-Za-zÀ-ÖØ-öø-ÿ\u{3400}-\u{9fff}0-9'’ .&和等-]*(?:\s+(?:&|and)\s+[A-Z][A-Za-zÀ-ÖØ-öø-ÿ0-9'’ .-]+|\s+et\s+al\.)?";
        let narrative = format!(
            r"{author}\s*[（(]\d{{4}}[a-z]?(?:\s*[,，]\s*(?:p\.|pp\.)\s*[^)）]+)?[）)]"
        );
        ProtectedRegexes {
            fenced_code: Regex::new(r"(?ms)^```.*?^```\s*").unwrap(),
            quoted_fenced_code: Regex::new(r"(?ms)^>\s*```.*?^>\s*```\s*").unwrap(),
            inline_code: Regex::new(r"`[^`\n]*`").unwrap(),
            citation_narrative: Regex::new(&narrative).unwrap(),
            citation_paren: Regex::new(r"\([^()\n]*\b\d{4}[a-z]?[^()\n]*\)").unwrap(),
            citation_fw_paren: Regex::new(r"（[^（）\n]*\b\d{4}[a-z]?[^（）\n]*）").unwrap(),
            heading: Regex::new(r"^#{1,6}\s").unwrap(),
            callout_marker: Regex::new(r"^(?:>\s*)+\[![^\]\s]+(?:\]\])?\]").unwrap(),
            def_callout: Regex::new(r"(?i)^(?:>\s*)+\[!def\][+-]?\s*(.*?)\s*$").unwrap(),
            quote_or_gen_callout: Regex::new(
                r"(?i)^>\s*\[!(?:quote|metax[\w-]*|eef[\w-]*)(?:\|[^\]]*)?\]",
            )
            .unwrap(),
            table_sep: Regex::new(r"^\s*\|?\s*:?-{3,}:?\s*(?:\|\s*:?-{3,}:?\s*)+\|?\s*$").unwrap(),
            table_unsafe_cell: Regex::new(
                r"(?i)`|\$|\[\[|\]\]|!?\[[^\]]*\]\([^)]*\)|https?://|doi:\s*\S+|10\.\d{4,9}/\S+|<[^>]+>",
            )
            .unwrap(),
            embed: Regex::new(r"!\[\[[^\]]+\]\]").unwrap(),
            md_link: Regex::new(r"!?\[[^\]]*\]\([^)]*\)").unwrap(),
            url: Regex::new(r"(?i)https?://\S+|doi:\s*\S+|10\.\d{4,9}/\S+").unwrap(),
            html_tag: Regex::new(r"<[^>]+>").unwrap(),
            wikilink: Regex::new(r"\[\[([^\]|#]+?)(?:#[^\]|]+)?(?:(?:\\\||\|)([^\]]+))?\]\]")
                .unwrap(),
        }
    })
}

#[inline]
fn prev_char_before(text: &str, byte_idx: usize) -> Option<char> {
    if byte_idx == 0 {
        None
    } else {
        text[..byte_idx].chars().next_back()
    }
}

#[inline]
fn next_char_boundary(text: &str, byte_idx: usize) -> usize {
    if byte_idx >= text.len() {
        return text.len();
    }
    let ch = text[byte_idx..].chars().next().unwrap();
    byte_idx + ch.len_utf8()
}

/// Mirror Python `link_exception_visible_map(text)` with exact Python char indices.
#[pyfunction]
pub fn link_exception_visible_map(text: &str) -> (String, Vec<(usize, usize)>) {
    if text.is_empty() {
        return (String::new(), Vec::new());
    }
    let rx = &protected_regexes().wikilink;

    // Precompute byte -> char index mapping for boundaries we touch
    let mut byte_to_char: Vec<usize> = vec![0; text.len() + 1];
    let mut cidx = 0usize;
    for (b, _) in text.char_indices() {
        byte_to_char[b] = cidx;
        cidx += 1;
    }
    byte_to_char[text.len()] = cidx;

    let mut visible = String::with_capacity(text.len());
    let mut offsets: Vec<(usize, usize)> = Vec::with_capacity(cidx);

    let mut cursor_byte = 0usize;
    let mut search_pos = 0usize;
    let bytes = text.as_bytes();

    while search_pos < text.len() {
        let Some(caps) = rx.captures_at(text, search_pos) else {
            break;
        };
        let full = caps.get(0).unwrap();
        let m_start = full.start();
        let m_end = full.end();
        // Emulate `(?<!!)` lookbehind
        if m_start > 0 && bytes[m_start - 1] == b'!' {
            search_pos = m_start + 1;
            continue;
        }

        // Emit plain chars before match
        if cursor_byte < m_start {
            let mut pos_c = byte_to_char[cursor_byte];
            let slice = &text[cursor_byte..m_start];
            visible.push_str(slice);
            for _ in slice.chars() {
                offsets.push((pos_c, pos_c + 1));
                pos_c += 1;
            }
        }

        let label = caps
            .get(2)
            .unwrap_or_else(|| caps.get(1).unwrap())
            .as_str();
        let start_c = byte_to_char[m_start];
        let end_c = byte_to_char[m_end];
        visible.push_str(label);
        for _ in label.chars() {
            offsets.push((start_c, end_c));
        }

        cursor_byte = m_end;
        search_pos = m_end;
    }

    if cursor_byte < text.len() {
        let mut pos_c = byte_to_char[cursor_byte];
        let slice = &text[cursor_byte..];
        visible.push_str(slice);
        for _ in slice.chars() {
            offsets.push((pos_c, pos_c + 1));
            pos_c += 1;
        }
    }

    (visible, offsets)
}

#[inline]
fn count_unescaped_pipes(line: &str) -> usize {
    let core = line.trim_end_matches('\n');
    let mut count = 0usize;
    let mut escaped = false;
    for ch in core.chars() {
        if escaped {
            escaped = false;
            continue;
        }
        if ch == '\\' {
            escaped = true;
            continue;
        }
        if ch == '|' {
            count += 1;
        }
    }
    count
}

#[inline]
fn unescaped_pipe_byte_positions(line: &str) -> Vec<usize> {
    let core = line.trim_end_matches('\n');
    let mut positions = Vec::new();
    let mut escaped = false;
    for (b, ch) in core.char_indices() {
        if escaped {
            escaped = false;
            continue;
        }
        if ch == '\\' {
            escaped = true;
            continue;
        }
        if ch == '|' {
            positions.push(b);
        }
    }
    positions
}

#[inline]
fn markdown_table_content(line: &str) -> &str {
    let mut s = line.trim();
    while let Some(rest) = s.strip_prefix('>') {
        s = rest.trim_start();
    }
    s
}

#[inline]
fn is_markdown_table_line(line: &str, rx: &ProtectedRegexes) -> bool {
    let stripped = markdown_table_content(line);
    if stripped.is_empty() || stripped.starts_with("```") {
        return false;
    }
    if rx.table_sep.is_match(stripped) {
        return true;
    }
    stripped.starts_with('|') && count_unescaped_pipes(stripped) >= 2
}

/// Mirror Python `split_protected_spans(text, protect_wikilinks=True, current_title="")`.
#[pyfunction]
#[pyo3(signature = (text, protect_wikilinks=true, current_title=""))]
pub fn split_protected_spans(
    text: &str,
    protect_wikilinks: bool,
    current_title: &str,
) -> Vec<(bool, String)> {
    let rx = protected_regexes();
    let mut protected: Vec<(usize, usize)> = Vec::new();

    // 1. Fenced code blocks & inline code
    for m in rx.fenced_code.find_iter(text) {
        if m.start() < m.end() {
            protected.push((m.start(), m.end()));
        }
    }
    for m in rx.quoted_fenced_code.find_iter(text) {
        if m.start() < m.end() {
            protected.push((m.start(), m.end()));
        }
    }
    for m in rx.inline_code.find_iter(text) {
        if m.start() < m.end() {
            protected.push((m.start(), m.end()));
        }
    }

    // 2. Citation spans (with lookbehind emulation)
    // CITATION_NARRATIVE_RE: (?<![\w\]\)])
    let mut pos = 0usize;
    while pos < text.len() {
        let Some(m) = rx.citation_narrative.find_at(text, pos) else {
            break;
        };
        let blocked_before = match prev_char_before(text, m.start()) {
            Some(c) => c.is_alphanumeric() || c == '_' || c == ']' || c == ')',
            None => false,
        };
        if blocked_before {
            pos = next_char_boundary(text, m.start());
            continue;
        }
        if m.start() < m.end() {
            protected.push((m.start(), m.end()));
        }
        pos = m.end();
    }

    // CITATION_PAREN_GROUP_RE: (?<!\[)
    let bytes = text.as_bytes();
    pos = 0;
    while pos < text.len() {
        let Some(m) = rx.citation_paren.find_at(text, pos) else {
            break;
        };
        if m.start() > 0 && bytes[m.start() - 1] == b'[' {
            pos = m.start() + 1;
            continue;
        }
        if m.start() < m.end() {
            protected.push((m.start(), m.end()));
        }
        pos = m.end();
    }

    // CITATION_FULLWIDTH_PAREN_GROUP_RE
    for m in rx.citation_fw_paren.find_iter(text) {
        if m.start() < m.end() {
            protected.push((m.start(), m.end()));
        }
    }

    // 3. Line-by-line scan (tables, headings, callout markers, quote/metax/eef callouts)
    let current_title_folded = if current_title.is_empty() {
        String::new()
    } else {
        casefold_str(current_title)
    };
    let mut in_quote_callout = false;
    let mut line_start = 0usize;
    while line_start < text.len() {
        let line_end = match text[line_start..].find('\n') {
            Some(rel) => line_start + rel + 1,
            None => text.len(),
        };
        let line = &text[line_start..line_end];
        let stripped = line.trim_start();
        let leading_bytes = line.len() - stripped.len();

        if is_markdown_table_line(line, rx) {
            let content = markdown_table_content(line);
            if !rx.table_sep.is_match(content) {
                let positions = unescaped_pipe_byte_positions(line);
                if positions.len() >= 2 {
                    let mut cursor = positions[0] + 1;
                    for &pipe_pos in &positions[1..] {
                        let cell = &line[cursor..pipe_pos];
                        if !cell.trim().is_empty() && rx.table_unsafe_cell.is_match(cell) {
                            if cursor < pipe_pos {
                                protected.push((line_start + cursor, line_start + pipe_pos));
                            }
                        }
                        cursor = pipe_pos + 1;
                    }
                }
            }
        }

        if rx.heading.is_match(stripped) {
            protected.push((line_start, line_end));
        }

        if let Some(m) = rx.callout_marker.find(stripped) {
            let ms = line_start + leading_bytes + m.start();
            let me = line_start + leading_bytes + m.end();
            if ms < me {
                protected.push((ms, me));
            }
            if !current_title_folded.is_empty() {
                if let Some(dm) = rx.def_callout.captures(stripped) {
                    if let Some(g1) = dm.get(1) {
                        if casefold_str(g1.as_str()) == current_title_folded {
                            protected.push((line_start, line_end));
                        }
                    }
                }
            }
        }

        if rx.quote_or_gen_callout.is_match(stripped) {
            in_quote_callout = true;
        }
        if in_quote_callout && stripped.starts_with('>') {
            protected.push((line_start, line_end));
        } else if in_quote_callout {
            in_quote_callout = false;
        }

        line_start = line_end;
    }

    // 4. Embeds, MD links, URLs, HTML tags
    for m in rx.embed.find_iter(text) {
        if m.start() < m.end() {
            protected.push((m.start(), m.end()));
        }
    }
    for m in rx.md_link.find_iter(text) {
        if m.start() < m.end() {
            protected.push((m.start(), m.end()));
        }
    }
    for m in rx.url.find_iter(text) {
        if m.start() < m.end() {
            protected.push((m.start(), m.end()));
        }
    }
    for m in rx.html_tag.find_iter(text) {
        if m.start() < m.end() {
            protected.push((m.start(), m.end()));
        }
    }

    // 5. Wikilinks (with `(?<!!)` emulation)
    pos = 0;
    while pos < text.len() {
        let Some(caps) = rx.wikilink.captures_at(text, pos) else {
            break;
        };
        let full = caps.get(0).unwrap();
        let m_start = full.start();
        let m_end = full.end();
        if m_start > 0 && bytes[m_start - 1] == b'!' {
            pos = m_start + 1;
            continue;
        }
        if protect_wikilinks || caps.get(1).unwrap().as_str().trim().starts_with("Argument_") {
            if m_start < m_end {
                protected.push((m_start, m_end));
            }
        }
        pos = m_end;
    }

    if protected.is_empty() {
        return vec![(false, text.to_string())];
    }

    protected.sort_unstable();
    let mut merged: Vec<(usize, usize)> = Vec::with_capacity(protected.len());
    for (s, e) in protected {
        if let Some(last) = merged.last_mut() {
            if s > last.1 {
                merged.push((s, e));
            } else if e > last.1 {
                last.1 = e;
            }
        } else {
            merged.push((s, e));
        }
    }

    let mut chunks: Vec<(bool, String)> = Vec::with_capacity(merged.len() * 2 + 1);
    let mut cursor = 0usize;
    for (s, e) in merged {
        if cursor < s {
            chunks.push((false, text[cursor..s].to_string()));
        }
        chunks.push((true, text[s..e].to_string()));
        cursor = e;
    }
    if cursor < text.len() {
        chunks.push((false, text[cursor..].to_string()));
    }
    chunks
}

// ---------------------------------------------------------------------------
// Citation sightings scanner (for citation_index.py & vault_lint.py)
// ---------------------------------------------------------------------------

struct CitationRegexes {
    metax_block: Regex,
    apa_code_fence: Regex,
    apa_html_comment: Regex,
    apa_obsidian_comment: Regex,
    apa_wikilink: Regex,
    apa_inline_code: Regex,
    apa_heading_line: Regex,
    apa_paren_group: Regex,
    apa_fw_paren_group: Regex,
    apa_paren_item: Regex,
    apa_paren_item_prefix: Regex,
    apa_tail_citation: Regex,
    apa_narrative: Regex,
}

fn citation_regexes() -> &'static CitationRegexes {
    static RE: OnceLock<CitationRegexes> = OnceLock::new();
    RE.get_or_init(|| {
        let author = r"[A-Z\u{3400}-\u{9fff}][A-Za-zÀ-ÖØ-öø-ÿ\u{3400}-\u{9fff}0-9'’ .&和等-]*(?:\s+(?:&|and|和)\s+[A-Z][A-Za-zÀ-ÖØ-öø-ÿ0-9'’ .-]+|\s+et\s+al\.)?";
        let locator = r"(?:\s*[,，]\s*(?:(?:p|pp|ch|chap)\.?\s*|chapter\s+)[^,，;）)]+|\s*:\s*[^,，;）)]+)";
        let paren_item = format!(
            r"^\s*(?P<author>{author})\s*(?P<sep>[,，])\s*(?P<year>\d{{4}}[a-z]?)(?P<locator>{locator})?\s*$"
        );
        let paren_item_prefix = format!(
            r"^\s*(?P<author>{author})\s*(?P<sep>[,，])\s*(?P<year>\d{{4}}[a-z]?)(?P<locator>{locator})?(?P<tail>\s*[,，].+)\s*$"
        );
        let tail_citation = format!(
            r"(?i)(?P<label>(?:[,，]\s*(?:(?:引自|引|cited in)\s*)?|(?:引自|引|cited in)\s*))(?P<author>{author})\s*(?P<sep>[,，])\s*(?P<year>\d{{4}}[a-z]?)(?P<locator>{locator})?"
        );
        let narrative = format!(
            r"(?P<author>{author})\s*[（(](?P<year>\d{{4}}[a-z]?)(?P<locator>{locator})?[）)]"
        );
        CitationRegexes {
            metax_block: Regex::new(
                r"(?m)^>[ \t]*\[!(?:metax|eef)[\w-]*(?:\|[^\]]*)?\][^\n]*(?:\n>[^\n]*)*",
            )
            .unwrap(),
            apa_code_fence: Regex::new(r"(?s)```.*?```").unwrap(),
            apa_html_comment: Regex::new(r"(?s)<!--.*?-->").unwrap(),
            apa_obsidian_comment: Regex::new(r"(?s)%%.*?%%").unwrap(),
            apa_wikilink: Regex::new(r"\[\[[^\]]+\]\]").unwrap(),
            apa_inline_code: Regex::new(r"`[^`]*`").unwrap(),
            apa_heading_line: Regex::new(r"(?m)^#{1,6}\s[^\n]*").unwrap(),
            apa_paren_group: Regex::new(r"\(([^()\n]*\b\d{4}[a-z]?[^()\n]*)\)").unwrap(),
            apa_fw_paren_group: Regex::new(r"（([^（）\n]*\b\d{4}[a-z]?[^（）\n]*)）").unwrap(),
            apa_paren_item: Regex::new(&paren_item).unwrap(),
            apa_paren_item_prefix: Regex::new(&paren_item_prefix).unwrap(),
            apa_tail_citation: Regex::new(&tail_citation).unwrap(),
            apa_narrative: Regex::new(&narrative).unwrap(),
        }
    })
}

fn blank_regex_matches(text: &mut String, rx: &Regex) {
    let mut it = rx.find_iter(text.as_str()).peekable();
    if it.peek().is_none() {
        return;
    }
    let mut out = String::with_capacity(text.len());
    let mut cursor = 0usize;
    for m in it {
        if cursor < m.start() {
            out.push_str(&text[cursor..m.start()]);
        }
        for ch in text[m.start()..m.end()].chars() {
            out.push(if ch == '\n' { '\n' } else { ' ' });
        }
        cursor = m.end();
    }
    if cursor < text.len() {
        out.push_str(&text[cursor..]);
    }
    *text = out;
}

fn mask_citation_body(body: &str, rx: &CitationRegexes) -> String {
    let mut text = String::with_capacity(body.len());
    let mut skipping = false;
    let mut line_start = 0usize;
    while line_start < body.len() {
        let line_end = match body[line_start..].find('\n') {
            Some(rel) => line_start + rel + 1,
            None => body.len(),
        };
        let line = &body[line_start..line_end];
        if let Some(rest) = line.strip_prefix("## ") {
            let heading = rest.trim().to_lowercase();
            skipping = heading == "来源" || heading == "sources" || heading == "source";
        }
        if skipping {
            for ch in line.chars() {
                text.push(if ch == '\n' { '\n' } else { ' ' });
            }
        } else {
            text.push_str(line);
        }
        line_start = line_end;
    }

    blank_regex_matches(&mut text, &rx.metax_block);
    blank_regex_matches(&mut text, &rx.apa_code_fence);
    blank_regex_matches(&mut text, &rx.apa_html_comment);
    blank_regex_matches(&mut text, &rx.apa_obsidian_comment);
    blank_regex_matches(&mut text, &rx.apa_wikilink);
    blank_regex_matches(&mut text, &rx.apa_inline_code);
    blank_regex_matches(&mut text, &rx.apa_heading_line);
    text
}

/// Scan masked body for parenthetical and narrative citation candidates.
/// Returns (paren_candidates, narrative_candidates), each as (author, year, char_offset_in_full_text).
#[pyfunction]
pub fn scan_citation_sightings(
    body: &str,
    fm_char_len: usize,
) -> (Vec<(String, String, usize)>, Vec<(String, String, usize)>) {
    let rx = citation_regexes();
    let masked = mask_citation_body(body, rx);

    // Helper: advance (last_byte, last_char) monotonically for O(1) amortized byte->char conversion
    let mut paren_out: Vec<(String, String, usize)> = Vec::new();
    let bytes = masked.as_bytes();

    // 1a. APA_PAREN_GROUP_RE with `(?<!\[)` emulation
    let mut pos = 0usize;
    let mut last_b = 0usize;
    let mut last_c = 0usize;
    while pos < masked.len() {
        let Some(caps) = rx.apa_paren_group.captures_at(&masked, pos) else {
            break;
        };
        let full = caps.get(0).unwrap();
        if full.start() > 0 && bytes[full.start() - 1] == b'[' {
            pos = full.start() + 1;
            continue;
        }
        last_c += masked[last_b..full.start()].chars().count();
        last_b = full.start();
        let offset = fm_char_len + last_c;

        let inner = caps.get(1).unwrap().as_str();
        for piece in inner.split(|c| c == ';' || c == '；') {
            let item = piece.trim();
            if item.is_empty() {
                continue;
            }
            let m = rx
                .apa_paren_item
                .captures(item)
                .or_else(|| rx.apa_paren_item_prefix.captures(item));
            if let Some(mc) = m {
                let author = mc.name("author").unwrap().as_str().to_string();
                let year = mc.name("year").unwrap().as_str().to_string();
                paren_out.push((author, year, offset));
                if let Some(tail) = mc.name("tail") {
                    for tc in rx.apa_tail_citation.captures_iter(tail.as_str()) {
                        paren_out.push((
                            tc.name("author").unwrap().as_str().to_string(),
                            tc.name("year").unwrap().as_str().to_string(),
                            offset,
                        ));
                    }
                }
            }
        }
        pos = full.end();
    }

    // 1b. APA_FULLWIDTH_PAREN_GROUP_RE
    last_b = 0;
    last_c = 0;
    for caps in rx.apa_fw_paren_group.captures_iter(&masked) {
        let full = caps.get(0).unwrap();
        last_c += masked[last_b..full.start()].chars().count();
        last_b = full.start();
        let offset = fm_char_len + last_c;

        let inner = caps.get(1).unwrap().as_str();
        for piece in inner.split(|c| c == ';' || c == '；') {
            let item = piece.trim();
            if item.is_empty() {
                continue;
            }
            let m = rx
                .apa_paren_item
                .captures(item)
                .or_else(|| rx.apa_paren_item_prefix.captures(item));
            if let Some(mc) = m {
                let author = mc.name("author").unwrap().as_str().to_string();
                let year = mc.name("year").unwrap().as_str().to_string();
                paren_out.push((author, year, offset));
                if let Some(tail) = mc.name("tail") {
                    for tc in rx.apa_tail_citation.captures_iter(tail.as_str()) {
                        paren_out.push((
                            tc.name("author").unwrap().as_str().to_string(),
                            tc.name("year").unwrap().as_str().to_string(),
                            offset,
                        ));
                    }
                }
            }
        }
    }

    // 2. APA_NARRATIVE_RE with `(?<![\w\]\)])` emulation
    let mut narr_out: Vec<(String, String, usize)> = Vec::new();
    pos = 0;
    last_b = 0;
    last_c = 0;
    while pos < masked.len() {
        let Some(caps) = rx.apa_narrative.captures_at(&masked, pos) else {
            break;
        };
        let full = caps.get(0).unwrap();
        let blocked_before = match prev_char_before(&masked, full.start()) {
            Some(c) => c.is_alphanumeric() || c == '_' || c == ']' || c == ')',
            None => false,
        };
        if blocked_before {
            pos = next_char_boundary(&masked, full.start());
            continue;
        }
        last_c += masked[last_b..full.start()].chars().count();
        last_b = full.start();
        let offset = fm_char_len + last_c;
        narr_out.push((
            caps.name("author").unwrap().as_str().to_string(),
            caps.name("year").unwrap().as_str().to_string(),
            offset,
        ));
        pos = full.end();
    }

    (paren_out, narr_out)
}

// ---------------------------------------------------------------------------
// Vault lint kernels: academic_prose_scan, RsAcademicScanner, mask_markdown_code,
// scan_markdown_misc_body
// ---------------------------------------------------------------------------

struct LintRegexes {
    fence_marker: Regex,
    comments: Regex,
    metax_eef: Regex,
    embed: Regex,
    img_link: Regex,
    wikilink: Regex,
    md_link: Regex,
    url_html: Regex,
    code_fence_dotall: Regex,
    inline_code_single: Regex,
    source_subject: Regex,
    bold_colon: Regex,
    bold_english: Regex,
}

fn lint_regexes() -> &'static LintRegexes {
    static RE: OnceLock<LintRegexes> = OnceLock::new();
    RE.get_or_init(|| LintRegexes {
        fence_marker: Regex::new(r"^[ \t]*(?:>[ \t]*)*(?P<fence>`{3,}|~{3,})(?P<tail>[^\n]*)")
            .unwrap(),
        comments: Regex::new(r"(?s)<!--.*?-->|%%.*?%%").unwrap(),
        metax_eef: Regex::new(
            r"(?m)^>[ \t]*\[!(?:metax|eef)[\w-]*(?:\|[^\]]*)?\][^\n]*(?:\n>[^\n]*)*",
        )
        .unwrap(),
        embed: Regex::new(r"!\[\[([^\]\n]+)\]\]").unwrap(),
        img_link: Regex::new(r"!\[[^\]\n]*\]\([^\n]*?\)").unwrap(),
        wikilink: Regex::new(r"\[\[([^\]\n]+)\]\]").unwrap(),
        md_link: Regex::new(r"\[([^\]]+)\]\(([^)]+)\)").unwrap(),
        url_html: Regex::new(r"https?://[^\s<>]+|<[^>\n]+>").unwrap(),
        code_fence_dotall: Regex::new(r"(?s)```.*?```").unwrap(),
        inline_code_single: Regex::new(r"`[^`\n]*`").unwrap(),
        source_subject: Regex::new(
            r"(?:^|[。！？\n>|])\s*(?:[-*]\s*)?(?:\*\*[^*\n]+\*\*\s*)?(论文|本文|本章|作者|本研究|本论证|第[一二三四五六七八九十百0-9]+章|全章)\s*(认为|指出|发现|报告|显示|表明|提出|讨论|介绍|说明|分析|检验|考察|引用|援引|使用|采用|通过|将|把|未|没有|旨在|聚焦|关注|强调|主张)",
        )
        .unwrap(),
        bold_colon: Regex::new(r"\*\*([^*\n]+?)\*\*\s*[：:]").unwrap(),
        bold_english: Regex::new(
            r"\*\*([^*\n]*[\u{3400}-\u{9fff}][^*\n]*)\*\*\s*([（(][^）)\n]*[A-Za-z][^）)\n]*[）)])",
        )
        .unwrap(),
    })
}

/// Blank `(?P<ticks>`+)(?!`)[^\n]*?(?P=ticks)(?!`)` preserving newlines.
fn blank_matching_backticks(text: &mut String) {
    if !text.contains('`') {
        return;
    }
    let bytes = text.as_bytes();
    let n = bytes.len();
    let mut spans: Vec<(usize, usize)> = Vec::new();
    let mut i = 0usize;
    while i < n {
        if bytes[i] != b'`' {
            i += 1;
            continue;
        }
        let start = i;
        while i < n && bytes[i] == b'`' {
            i += 1;
        }
        let tick_len = i - start;
        // Search for exact closing run of `tick_len` backticks before '\n'
        let mut j = i;
        let mut found_end = None;
        while j < n && bytes[j] != b'\n' {
            if bytes[j] == b'`' {
                let run_start = j;
                while j < n && bytes[j] == b'`' {
                    j += 1;
                }
                if j - run_start == tick_len {
                    found_end = Some(j);
                    break;
                }
            } else {
                j += 1;
            }
        }
        if let Some(end) = found_end {
            spans.push((start, end));
            i = end;
        } else {
            // Python regex backtracks tick_len when greedy `+` fails to find a match,
            // e.g. ``foo` matches `foo` starting at start+1. Advance by 1 to mirror.
            i = start + 1;
        }
    }
    if spans.is_empty() {
        return;
    }
    let mut out = String::with_capacity(text.len());
    let mut cursor = 0usize;
    for (s, e) in spans {
        if cursor < s {
            out.push_str(&text[cursor..s]);
        }
        for ch in text[s..e].chars() {
            out.push(if ch == '\n' { '\n' } else { ' ' });
        }
        cursor = e;
    }
    if cursor < n {
        out.push_str(&text[cursor..]);
    }
    *text = out;
}

/// Blank `\$\$[\s\S]*?\$\$|(?<!\\)\$[^\n$]+(?<!\\)\$` preserving newlines.
fn blank_latex_math(text: &mut String) {
    if !text.contains('$') {
        return;
    }
    let bytes = text.as_bytes();
    let n = bytes.len();
    let mut spans: Vec<(usize, usize)> = Vec::new();
    let mut i = 0usize;
    while i < n {
        if bytes[i] != b'$' {
            i += 1;
            continue;
        }
        // Display math: $$...$$
        if i + 1 < n && bytes[i + 1] == b'$' {
            if let Some(rel) = text[i + 2..].find("$$") {
                let end = i + 2 + rel + 2;
                spans.push((i, end));
                i = end;
                continue;
            }
        }
        // Inline math: (?<!\\)\$[^\n$]+(?<!\\)\$
        if i > 0 && bytes[i - 1] == b'\\' {
            i += 1;
            continue;
        }
        let mut j = i + 1;
        let mut matched_end = None;
        while j < n && bytes[j] != b'\n' {
            if bytes[j] == b'$' {
                if j > i + 1 && bytes[j - 1] != b'\\' {
                    matched_end = Some(j + 1);
                }
                break;
            }
            j += 1;
        }
        if let Some(end) = matched_end {
            spans.push((i, end));
            i = end;
        } else {
            i += 1;
        }
    }
    if spans.is_empty() {
        return;
    }
    let mut out = String::with_capacity(text.len());
    let mut cursor = 0usize;
    for (s, e) in spans {
        if cursor < s {
            out.push_str(&text[cursor..s]);
        }
        for ch in text[s..e].chars() {
            out.push(if ch == '\n' { '\n' } else { ' ' });
        }
        cursor = e;
    }
    if cursor < n {
        out.push_str(&text[cursor..]);
    }
    *text = out;
}

fn blank_h2_sections_academic(text: &mut String) {
    let mut has_target = false;
    for line in text.split('\n') {
        if let Some(rest) = line.strip_prefix("## ") {
            let h = rest.trim().to_lowercase();
            if matches!(h.as_str(), "来源" | "sources" | "source" | "references" | "参考文献") {
                has_target = true;
                break;
            }
        }
    }
    if !has_target {
        return;
    }
    let mut out = String::with_capacity(text.len());
    let mut skipping = false;
    let mut line_start = 0usize;
    while line_start < text.len() {
        let line_end = match text[line_start..].find('\n') {
            Some(rel) => line_start + rel + 1,
            None => text.len(),
        };
        let line = &text[line_start..line_end];
        if let Some(rest) = line.strip_prefix("## ") {
            let h = rest.trim().to_lowercase();
            skipping = matches!(h.as_str(), "来源" | "sources" | "source" | "references" | "参考文献");
        }
        if skipping {
            for ch in line.chars() {
                out.push(if ch == '\n' { '\n' } else { ' ' });
            }
        } else {
            out.push_str(line);
        }
        line_start = line_end;
    }
    *text = out;
}

fn visible_label_wikilinks(text: &mut String, rx: &Regex) {
    if !text.contains("[[") {
        return;
    }
    let bytes = text.as_bytes();
    let mut out = String::with_capacity(text.len());
    let mut cursor = 0usize;
    let mut search_pos = 0usize;
    let mut changed = false;
    while search_pos < text.len() {
        let Some(caps) = rx.captures_at(text, search_pos) else {
            break;
        };
        let full = caps.get(0).unwrap();
        let m_start = full.start();
        let m_end = full.end();
        if m_start > 0 && bytes[m_start - 1] == b'!' {
            search_pos = m_start + 1;
            continue;
        }
        changed = true;
        if cursor < m_start {
            out.push_str(&text[cursor..m_start]);
        }
        let g1 = caps.get(1).unwrap();
        let inner = g1.as_str();
        // Mirror `sep = re.search(r"\\?\|", inner)`
        let label_rel_start = if let Some(p) = inner.find('|') {
            p + 1
        } else {
            0
        };
        let start = (g1.start() - m_start) + label_rel_start;
        let end = g1.end() - m_start;
        let raw = &text[m_start..m_end];
        for ch in raw[..start].chars() {
            out.push(if ch == '\n' { '\n' } else { ' ' });
        }
        out.push_str(&raw[start..end]);
        for ch in raw[end..].chars() {
            out.push(if ch == '\n' { '\n' } else { ' ' });
        }
        cursor = m_end;
        search_pos = m_end;
    }
    if changed {
        if cursor < text.len() {
            out.push_str(&text[cursor..]);
        }
        *text = out;
    }
}

fn visible_label_md_links(text: &mut String, rx: &Regex) {
    if !text.contains("](") {
        return;
    }
    let mut it = rx.captures_iter(text.as_str()).peekable();
    if it.peek().is_none() {
        return;
    }
    let mut out = String::with_capacity(text.len());
    let mut cursor = 0usize;
    for caps in it {
        let full = caps.get(0).unwrap();
        let g1 = caps.get(1).unwrap();
        let m_start = full.start();
        let m_end = full.end();
        if cursor < m_start {
            out.push_str(&text[cursor..m_start]);
        }
        let start = g1.start() - m_start;
        let end = g1.end() - m_start;
        let raw = &text[m_start..m_end];
        for ch in raw[..start].chars() {
            out.push(if ch == '\n' { '\n' } else { ' ' });
        }
        out.push_str(&raw[start..end]);
        for ch in raw[end..].chars() {
            out.push(if ch == '\n' { '\n' } else { ' ' });
        }
        cursor = m_end;
    }
    if cursor < text.len() {
        out.push_str(&text[cursor..]);
    }
    *text = out;
}

fn academic_prose_scan_impl(text: &str) -> String {
    let rx = lint_regexes();
    // Step 1: Fenced code blocks
    let mut scan = String::with_capacity(text.len());
    let mut fence: Option<(u8, usize)> = None;
    let mut line_start = 0usize;
    while line_start < text.len() {
        let line_end = match text[line_start..].find('\n') {
            Some(rel) => line_start + rel + 1,
            None => text.len(),
        };
        let line = &text[line_start..line_end];
        let marker = rx.fence_marker.captures(line);
        if let Some((fch, flen)) = fence {
            for ch in line.chars() {
                scan.push(if ch == '\n' { '\n' } else { ' ' });
            }
            if let Some(m) = marker {
                let mf = m.name("fence").unwrap().as_str();
                let mt = m.name("tail").unwrap().as_str();
                if mf.as_bytes()[0] == fch && mf.len() >= flen && mt.trim().is_empty() {
                    fence = None;
                }
            }
        } else if let Some(m) = marker {
            let mf = m.name("fence").unwrap().as_str();
            let mt = m.name("tail").unwrap().as_str();
            if mf.as_bytes()[0] == b'~' || !mt.contains('`') {
                fence = Some((mf.as_bytes()[0], mf.len()));
                for ch in line.chars() {
                    scan.push(if ch == '\n' { '\n' } else { ' ' });
                }
            } else {
                scan.push_str(line);
            }
        } else {
            scan.push_str(line);
        }
        line_start = line_end;
    }

    blank_regex_matches(&mut scan, &rx.comments);
    blank_matching_backticks(&mut scan);
    blank_h2_sections_academic(&mut scan);
    blank_regex_matches(&mut scan, &rx.metax_eef);
    blank_regex_matches(&mut scan, &rx.embed);
    blank_regex_matches(&mut scan, &rx.img_link);
    visible_label_wikilinks(&mut scan, &rx.wikilink);
    visible_label_md_links(&mut scan, &rx.md_link);
    blank_regex_matches(&mut scan, &rx.url_html);
    blank_latex_math(&mut scan);
    scan
}

#[pyfunction]
pub fn academic_prose_scan(text: &str) -> String {
    academic_prose_scan_impl(text)
}

#[pyclass]
pub struct RsAcademicScanner {
    ac: AhoCorasick,
    // (group_idx: 0|1|2, word_idx_in_group)
    pattern_meta: Vec<(u8, usize)>,
    groups: [Vec<String>; 3],
}

#[pymethods]
impl RsAcademicScanner {
    #[new]
    pub fn new(
        buzzwords: Vec<String>,
        contrasts: Vec<String>,
        self_refs: Vec<String>,
    ) -> PyResult<Self> {
        let mut patterns: Vec<String> = Vec::new();
        let mut pattern_meta: Vec<(u8, usize)> = Vec::new();
        for (gi, grp) in [&buzzwords, &contrasts, &self_refs].iter().enumerate() {
            for (wi, w) in grp.iter().enumerate() {
                patterns.push(w.clone());
                pattern_meta.push((gi as u8, wi));
            }
        }
        let ac = AhoCorasickBuilder::new()
            .match_kind(MatchKind::Standard)
            .build(&patterns)
            .map_err(|e| pyo3::exceptions::PyRuntimeError::new_err(e.to_string()))?;
        Ok(RsAcademicScanner {
            ac,
            pattern_meta,
            groups: [buzzwords, contrasts, self_refs],
        })
    }

    /// Scan `content` and return only lines with >=1 marker hit:
    /// (line_index, scanned_line, buzz_hits, contrast_hits, self_ref_hits).
    pub fn scan_hits(
        &self,
        content: &str,
    ) -> Vec<(usize, String, Vec<String>, Vec<String>, Vec<String>)> {
        let scanned = academic_prose_scan_impl(content);
        let mut results = Vec::new();
        for (idx, line) in scanned.lines().enumerate() {
            if line.trim().is_empty() {
                continue;
            }
            let mut hit_flags: [Vec<bool>; 3] = [Vec::new(), Vec::new(), Vec::new()];
            let mut any_hit = false;
            for m in self.ac.find_overlapping_iter(line) {
                let (gi, wi) = self.pattern_meta[m.pattern().as_usize()];
                let g = gi as usize;
                if hit_flags[g].is_empty() {
                    hit_flags[g].resize(self.groups[g].len(), false);
                }
                hit_flags[g][wi] = true;
                any_hit = true;
            }
            if !any_hit {
                continue;
            }
            let collect = |g: usize| -> Vec<String> {
                if hit_flags[g].is_empty() {
                    return Vec::new();
                }
                self.groups[g]
                    .iter()
                    .enumerate()
                    .filter(|(wi, _)| hit_flags[g][*wi])
                    .map(|(_, w)| w.clone())
                    .collect()
            };
            results.push((idx, line.to_string(), collect(0), collect(1), collect(2)));
        }
        results
    }
}

#[pyfunction]
pub fn mask_markdown_code(text: &str) -> String {
    let rx = lint_regexes();
    let mut out = text.to_string();
    blank_regex_matches(&mut out, &rx.code_fence_dotall);
    blank_regex_matches(&mut out, &rx.inline_code_single);
    out
}

/// Fast Rust scan for check_markdown_misc body checks.
/// Returns:
///   (source_subjects: Vec<(usize, String)>,       // (0-based line offset, subject)
///    bold_colons: Vec<(usize, String)>,           // (0-based line offset, title)
///    bold_english: Vec<(usize, String, String)>)  // (0-based line offset, chinese, annotation)
#[pyfunction]
pub fn scan_markdown_misc_body(
    body: &str,
    check_source_subject: bool,
) -> (
    Vec<(usize, String)>,
    Vec<(usize, String)>,
    Vec<(usize, String, String)>,
) {
    let rx = lint_regexes();
    let mut scan = body.to_string();
    blank_regex_matches(&mut scan, &rx.code_fence_dotall);
    blank_regex_matches(&mut scan, &rx.inline_code_single);

    let line_of_byte = |b: usize| -> usize { scan.as_bytes()[..b].iter().filter(|&&c| c == b'\n').count() };

    let mut source_subjects = Vec::new();
    if check_source_subject {
        for caps in rx.source_subject.captures_iter(&scan) {
            let m0 = caps.get(0).unwrap();
            let g1 = caps.get(1).unwrap();
            let ls = scan[..g1.start()].rfind('\n').map(|p| p + 1).unwrap_or(0);
            let le = scan[g1.start()..]
                .find('\n')
                .map(|p| g1.start() + p)
                .unwrap_or(scan.len());
            if scan[ls..le].contains("____") {
                continue;
            }
            source_subjects.push((line_of_byte(m0.start()), g1.as_str().to_string()));
        }
    }

    let mut bold_colons = Vec::new();
    for caps in rx.bold_colon.captures_iter(&scan) {
        let m0 = caps.get(0).unwrap();
        let title = caps.get(1).unwrap().as_str().trim().to_string();
        bold_colons.push((line_of_byte(m0.start()), title));
    }

    let mut bold_english = Vec::new();
    for caps in rx.bold_english.captures_iter(&scan) {
        let m0 = caps.get(0).unwrap();
        let chinese = caps.get(1).unwrap().as_str().trim().to_string();
        let annotation = caps.get(2).unwrap().as_str().to_string();
        bold_english.push((line_of_byte(m0.start()), chinese, annotation));
    }

    (source_subjects, bold_colons, bold_english)
}

#[pymodule]
fn _wiki_linker_rs(m: &Bound<'_, PyModule>) -> PyResult<()> {
    m.add_class::<RsTermMatcher>()?;
    m.add_class::<RsExceptionTermIndex>()?;
    m.add_class::<RsAcademicScanner>()?;
    m.add_function(wrap_pyfunction!(link_exception_visible_map, m)?)?;
    m.add_function(wrap_pyfunction!(split_protected_spans, m)?)?;
    m.add_function(wrap_pyfunction!(scan_citation_sightings, m)?)?;
    m.add_function(wrap_pyfunction!(academic_prose_scan, m)?)?;
    m.add_function(wrap_pyfunction!(mask_markdown_code, m)?)?;
    m.add_function(wrap_pyfunction!(scan_markdown_misc_body, m)?)?;
    Ok(())
}
