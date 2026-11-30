import fs from 'node:fs';
import path from 'node:path';

export interface WikiEntry {
  title: string;
  type: string;
  path: string;
  aliases: string[];
}

export interface SearchMatch extends WikiEntry {
  score: number;
  matchedIn: string[];
}

export interface SearchOptions {
  query: string;
  type?: string;
  limit?: number;
}

export interface WikiGraphNode {
  /** Brief Chinese summary from YAML frontmatter. */
  s?: string;
  /** related_arguments */
  a?: string[];
  /** related_theories */
  t?: string[];
  /** related_concepts */
  c?: string[];
  /** related_facts */
  f?: string[];
  /** related_methods */
  m?: string[];
  /** related_instruments */
  i?: string[];
  /** related_persons */
  p?: string[];
}

export type WikiGraphMap = Record<string, WikiGraphNode>;

export interface ExpandedEntry extends WikiEntry {
  summary?: string;
  relation: 'seed' | 'related-1' | 'related-2';
  via?: string;
  edgeKind?: string;
  score: number;
}

/**
 * Resolve wiki-index.json from bundled data/ first, then parent vault ../wiki/index.json.
 */
export function resolveIndexPath(appDir: string): string {
  const bundled = path.join(appDir, 'data', 'wiki-index.json');
  if (fs.existsSync(bundled)) {
    return bundled;
  }
  const vaultIndex = path.resolve(appDir, '..', 'wiki', 'index.json');
  if (fs.existsSync(vaultIndex)) {
    return vaultIndex;
  }
  throw new Error('Could not locate data/wiki-index.json or ../wiki/index.json');
}

export function loadWikiIndex(indexPath: string): WikiEntry[] {
  const raw = fs.readFileSync(indexPath, 'utf-8');
  const parsed = JSON.parse(raw);
  if (!Array.isArray(parsed)) {
    throw new Error(`Invalid wiki index format at ${indexPath}: expected array`);
  }
  return parsed.map((item) => ({
    title: String(item.title ?? ''),
    type: String(item.type ?? 'unknown'),
    path: String(item.path ?? ''),
    aliases: Array.isArray(item.aliases) ? item.aliases.map(String) : [],
  }));
}

function normalize(value: string): string {
  return value.normalize('NFC').trim().toLowerCase().replace(/\s+/g, ' ');
}

const GENERIC_QUERY_STOPWORDS = new Set([
  // Chinese question / meta words that must not trigger reverse-substring hits inside long sentences
  '文献',
  '参考文献',
  '研究',
  '论文',
  '理论',
  '概念',
  '方法',
  '事实',
  '工具',
  '人物',
  '教育',
  '问题',
  '分析',
  '评估',
  '评价',
  '比较',
  '对比',
  '综述',
  '核心',
  '代表',
  '主要',
  '关键',
  '机制',
  '因素',
  '影响',
  '效果',
  '作用',
  '模式',
  '策略',
  '政策',
  '改革',
  '课程',
  '知识库',
  '界定',
  '定义',
  '争议',
  '批评',
  '梳理',
  '总结',
  '有哪些',
  // Common English stopwords / question filler words
  'the',
  'and',
  'for',
  'with',
  'from',
  'into',
  'about',
  'what',
  'how',
  'why',
  'who',
  'when',
  'where',
  'which',
  'are',
  'was',
  'were',
  'that',
  'this',
  'these',
  'those',
  'core',
  'key',
  'main',
  'study',
  'studies',
  'paper',
  'papers',
  'article',
  'articles',
  'literature',
  'document',
  'research',
  'education',
  'educational',
  'theory',
  'concept',
  'method',
  'between',
  'among',
  'versus',
]);

function escapeRegExp(text: string): string {
  return text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function isPureLatin(text: string): boolean {
  return /^[a-z0-9\s\-_.:'&/]+$/i.test(text);
}

function hasLatinBoundaryMatch(haystack: string, needle: string, caseSensitive = false): boolean {
  if (!needle) return false;
  const escaped = escapeRegExp(needle);
  const re = new RegExp(`(?:^|[^a-z0-9])${escaped}(?:$|[^a-z0-9])`, caseSensitive ? '' : 'i');
  return re.test(haystack);
}

/**
 * Split query into meaningful search tokens while preserving the full normalized query.
 */
function tokenize(query: string): string[] {
  const norm = normalize(query);
  if (!norm) return [];
  const parts = norm
    .split(/[\s,，、;；:：?？!！"'“”‘’()（）[\]【】《》/]+/)
    .map((p) => p.trim())
    .filter((p) => {
      if (!p || GENERIC_QUERY_STOPWORDS.has(p)) return false;
      return p.length >= 2 || /[\u4e00-\u9fff]/.test(p);
    });
  return Array.from(new Set([norm, ...parts]));
}

/**
 * Search wiki/index.json entries by title, aliases, path, and optional type.
 */
export function searchWikiIndex(
  entries: WikiEntry[],
  options: SearchOptions,
): SearchMatch[] {
  const rawQuery = options.query.normalize('NFC').trim();
  const normQuery = normalize(options.query);
  const typeFilter = options.type ? normalize(options.type) : '';
  const limit = Math.min(Math.max(options.limit ?? 15, 1), 50);

  if (!normQuery && !typeFilter) {
    return [];
  }

  const isLongNaturalQuestion =
    normQuery.length >= 16 || /[？?。！!]/.test(rawQuery) || /\s/.test(normQuery);
  const tokens = tokenize(normQuery);
  const meaningfulTokens = tokens.filter((t) => t !== normQuery);
  const results: SearchMatch[] = [];

  for (const entry of entries) {
    if (typeFilter && normalize(entry.type) !== typeFilter) {
      continue;
    }

    if (!normQuery) {
      results.push({ ...entry, score: 1, matchedIn: ['type'] });
      if (results.length >= limit) break;
      continue;
    }

    const normTitle = normalize(entry.title);
    const normPath = normalize(entry.path);
    const rawAliases = Array.isArray(entry.aliases) ? entry.aliases : [];
    const normAliases = rawAliases.map(normalize);

    let score = 0;
    const matchedIn = new Set<string>();

    const shortLatinQuery = isPureLatin(normQuery) && normQuery.length <= 4;

    if (normTitle === normQuery) {
      score += 220;
      matchedIn.add('title:exact');
    } else if (
      shortLatinQuery
        ? hasLatinBoundaryMatch(normTitle, normQuery)
        : normTitle.includes(normQuery)
    ) {
      score += 75;
      matchedIn.add('title');
    } else if (
      isLongNaturalQuestion &&
      normTitle.length >= 3 &&
      !GENERIC_QUERY_STOPWORDS.has(normTitle) &&
      (isPureLatin(normTitle)
        ? hasLatinBoundaryMatch(rawQuery, normTitle)
        : normQuery.includes(normTitle))
    ) {
      score += 105;
      matchedIn.add('title:in-query');
    }

    for (let i = 0; i < normAliases.length; i++) {
      const alias = normAliases[i];
      const rawAlias = rawAliases[i]?.normalize('NFC').trim() ?? '';
      if (!alias) continue;

      if (alias === normQuery) {
        score += 200;
        matchedIn.add('alias:exact');
        break;
      }

      if (shortLatinQuery ? hasLatinBoundaryMatch(alias, normQuery) : alias.includes(normQuery)) {
        score += 65;
        matchedIn.add('alias');
        break;
      }

      // Reverse containment (user's sentence mentions an entry alias):
      // Guard strictly against Latin substrings ("ec" in "Recontextualization") and generic words ("文献").
      if (alias.length >= 2) {
        if (isPureLatin(alias)) {
          const isShortUpperAcronym =
            rawAlias.length <= 4 && rawAlias === rawAlias.toUpperCase() && /[A-Z]/.test(rawAlias);
          const matched = isShortUpperAcronym
            ? hasLatinBoundaryMatch(rawQuery, rawAlias, true)
            : hasLatinBoundaryMatch(normQuery, alias);
          if (matched && !GENERIC_QUERY_STOPWORDS.has(alias)) {
            score += 70;
            matchedIn.add('alias:in-query');
            break;
          }
        } else {
          const isSingleGenericMeta =
            normQuery.length > alias.length + 2 && GENERIC_QUERY_STOPWORDS.has(alias);
          if (!isSingleGenericMeta && normQuery.includes(alias)) {
            score += 68;
            matchedIn.add('alias:in-query');
            break;
          }
        }
      }
    }

    if (
      shortLatinQuery
        ? hasLatinBoundaryMatch(normPath, normQuery)
        : normPath.includes(normQuery)
    ) {
      score += 30;
      matchedIn.add('path');
    }

    for (const token of meaningfulTokens) {
      if (isPureLatin(token) && token.length <= 4) {
        if (hasLatinBoundaryMatch(normTitle, token)) {
          score += 24;
          matchedIn.add('title:token');
        }
        if (normAliases.some((a) => hasLatinBoundaryMatch(a, token))) {
          score += 20;
          matchedIn.add('alias:token');
        }
      } else {
        if (normTitle.includes(token)) {
          score += 22;
          matchedIn.add('title:token');
        }
        if (normAliases.some((a) => a.includes(token))) {
          score += 18;
          matchedIn.add('alias:token');
        }
      }
      if (token.length >= 3 && normPath.includes(token)) {
        score += 6;
        matchedIn.add('path:token');
      }
    }

    if (score > 0) {
      results.push({
        ...entry,
        score,
        matchedIn: Array.from(matchedIn),
      });
    }
  }

  results.sort((a, b) => b.score - a.score || a.title.localeCompare(b.title));

  // If the query matched high-confidence exact/title/alias candidates, drop weak incidental noise.
  if (results.length > 0 && results[0].score >= 85 && isLongNaturalQuestion) {
    const filtered = results.filter((r) => r.score >= 40);
    return filtered.slice(0, limit);
  }

  return results.slice(0, limit);
}

export function resolveGraphPath(appDir: string): string | null {
  const bundled = path.join(appDir, 'data', 'wiki-graph.json');
  if (fs.existsSync(bundled)) {
    return bundled;
  }
  return null;
}

export function loadWikiGraph(graphPath: string | null): WikiGraphMap {
  if (!graphPath || !fs.existsSync(graphPath)) {
    return {};
  }
  try {
    const parsed = JSON.parse(fs.readFileSync(graphPath, 'utf-8'));
    return parsed && typeof parsed === 'object' ? (parsed as WikiGraphMap) : {};
  } catch {
    return {};
  }
}

const EDGE_WEIGHTS: Array<{ key: keyof Omit<WikiGraphNode, 's'>; label: string; weight: number }> = [
  { key: 'a', label: 'related_arguments', weight: 36 },
  { key: 't', label: 'related_theories', weight: 24 },
  { key: 'c', label: 'related_concepts', weight: 20 },
  { key: 'f', label: 'related_facts', weight: 16 },
  { key: 'm', label: 'related_methods', weight: 13 },
  { key: 'i', label: 'related_instruments', weight: 10 },
  { key: 'p', label: 'related_persons', weight: 8 },
];

/**
 * Expand seed wiki entries across YAML related_* edges (1-hop then 2-hop) up to targetDepth
 * related entries, prioritizing Argument nodes first per vault-use.md.
 */
export function expandRelatedEntries(params: {
  seeds: SearchMatch[];
  entries: WikiEntry[];
  graph: WikiGraphMap;
  query: string;
  targetDepth: number;
  typeFilter?: string;
}): ExpandedEntry[] {
  const { seeds, entries, graph, query, typeFilter } = params;
  const targetDepth = Math.min(Math.max(Math.round(params.targetDepth), 1), 30);

  if (seeds.length === 0) return [];

  const byNormTitle = new Map<string, WikiEntry>();
  const byNormPath = new Map<string, WikiEntry>();
  for (const e of entries) {
    byNormTitle.set(normalize(e.title), e);
    byNormPath.set(normalize(e.path), e);
    for (const a of e.aliases ?? []) {
      const na = normalize(a);
      if (na && !byNormTitle.has(na)) {
        byNormTitle.set(na, e);
      }
    }
  }

  const queryTokens = tokenize(query).filter((t) => t.length >= 2);
  const typeNorm = typeFilter ? normalize(typeFilter) : '';

  const seedSet = new Map<string, ExpandedEntry>();
  for (const s of seeds.slice(0, 6)) {
    const node = graph[s.path];
    seedSet.set(s.path, {
      ...s,
      summary: node?.s,
      relation: 'seed',
      score: s.score,
    });
  }

  const candidateScores = new Map<
    string,
    { entry: WikiEntry; score: number; relation: 'related-1' | 'related-2'; via: string; edgeKind: string }
  >();

  const scoreNeighbor = (
    parentPath: string,
    parentTitle: string,
    relation: 'related-1' | 'related-2',
    hopPenalty: number,
  ) => {
    const node = graph[parentPath];
    if (!node) return;
    for (const { key, label, weight } of EDGE_WEIGHTS) {
      const refs = node[key];
      if (!refs || refs.length === 0) continue;
      for (let idx = 0; idx < refs.length; idx++) {
        const refTitle = refs[idx];
        const target =
          byNormTitle.get(normalize(refTitle)) || byNormPath.get(normalize(refTitle));
        if (!target || seedSet.has(target.path)) continue;
        if (typeNorm && normalize(target.type) !== typeNorm) continue;

        const targetNode = graph[target.path];
        const summary = targetNode?.s ?? '';
        let relevanceBonus = 0;
        const haystack = normalize(`${target.title} ${target.aliases.join(' ')} ${summary}`);
        for (const tok of queryTokens) {
          if (haystack.includes(tok)) {
            relevanceBonus += 12;
          }
        }
        // Slight preference for entries listed earlier in YAML and with fewer hops
        const orderBonus = Math.max(0, 8 - idx * 0.4);
        const total = weight + relevanceBonus + orderBonus - hopPenalty;

        const existing = candidateScores.get(target.path);
        if (existing) {
          existing.score += Math.max(12, total * 0.45);
        } else {
          candidateScores.set(target.path, {
            entry: target,
            score: total,
            relation,
            via: parentTitle,
            edgeKind: label,
          });
        }
      }
    }
  };

  // Hop 1 from primary seeds
  for (const seed of seedSet.values()) {
    scoreNeighbor(seed.path, seed.title, 'related-1', 0);
  }

  // Hop 2 if Hop 1 candidates are fewer than targetDepth (or to surface deeper Arguments linked via concepts/theories)
  const hop1Top = Array.from(candidateScores.values())
    .sort((a, b) => b.score - a.score)
    .slice(0, Math.max(6, Math.min(targetDepth, 12)));
  if (candidateScores.size < targetDepth) {
    for (const hop1 of hop1Top) {
      scoreNeighbor(hop1.entry.path, hop1.entry.title, 'related-2', 14);
    }
  }

  const pickedRelated: ExpandedEntry[] = Array.from(candidateScores.values())
    .sort((a, b) => b.score - a.score || a.entry.title.localeCompare(b.entry.title))
    .slice(0, targetDepth)
    .map((item) => ({
      ...item.entry,
      summary: graph[item.entry.path]?.s,
      relation: item.relation,
      via: item.via,
      edgeKind: item.edgeKind,
      score: Math.round(item.score),
    }));

  return [...seedSet.values(), ...pickedRelated];
}

export function getIndexStats(entries: WikiEntry[]): Record<string, number> {
  const counts: Record<string, number> = {};
  for (const entry of entries) {
    counts[entry.type] = (counts[entry.type] ?? 0) + 1;
  }
  return counts;
}

export function buildQuartzUrl(entryPath: string, quartzBaseUrl?: string): string | undefined {
  if (!quartzBaseUrl) return undefined;
  const base = quartzBaseUrl.replace(/\/+$/, '');
  const clean = entryPath.replace(/^\/+/, '').replace(/\.md$/i, '');
  const encoded = clean
    .split('/')
    .map((seg) => encodeURIComponent(seg.replace(/\s+/g, '-')))
    .join('/');
  return `${base}/${encoded}`;
}
