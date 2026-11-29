use aho_corasick::{AhoCorasick, AhoCorasickBuilder, MatchKind};
use pyo3::prelude::*;
use pyo3::types::PySet;
use rustc_hash::{FxHashMap, FxHashSet};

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

#[pymodule]
fn _wiki_linker_rs(m: &Bound<'_, PyModule>) -> PyResult<()> {
    m.add_class::<RsTermMatcher>()?;
    m.add_class::<RsExceptionTermIndex>()?;
    Ok(())
}
