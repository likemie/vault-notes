import fs from 'node:fs';
import path from 'node:path';
import {
  GoogleGenAI,
  ThinkingLevel,
  Type,
  type Content,
  type FunctionDeclaration,
} from '@google/genai';
import {
  buildQuartzUrl,
  expandRelatedEntries,
  searchWikiIndex,
  type ExpandedEntry,
  type SearchMatch,
  type WikiEntry,
  type WikiGraphMap,
} from './wikiIndex.js';

export interface ChatHistoryTurn {
  role: 'user' | 'model';
  text: string;
}

export interface CitationItem {
  title: string;
  uri?: string;
  textSnippet?: string;
  entryPath?: string;
  entryType?: string;
  quartzUrl?: string;
}

export interface IndexMatchDTO {
  title: string;
  type: string;
  path: string;
  aliases: string[];
  score: number;
  relation?: 'seed' | 'related-1' | 'related-2';
  via?: string;
  cited?: boolean;
  quartzUrl?: string;
}

export interface WebSourceItem {
  title: string;
  uri: string;
}

export interface ChatResponsePayload {
  answer: string;
  mode: 'file-search' | 'local-preview' | 'index-only';
  model: string;
  searchDepth?: number;
  readEntryCount?: number;
  usedIndexQueries: Array<{ query: string; type?: string; hitCount: number }>;
  indexMatches: IndexMatchDTO[];
  citations: CitationItem[];
  webSupplement?: string;
  webSources?: WebSourceItem[];
  webSearchQueries?: string[];
}

export interface RagConfig {
  apiKey: string;
  fileSearchStoreName?: string;
  defaultModel: string;
  quartzBaseUrl?: string;
  vaultWikiDir?: string;
  wikiGraph?: WikiGraphMap;
}

const LOOKUP_TOOL: FunctionDeclaration = {
  name: 'lookup_wiki_index',
  description:
    'Search the academic knowledge base index (wiki/index.json) by Chinese/English concept name, theory, scholar name, method, instrument, fact, or alias to find canonical entry titles and file paths.',
  parameters: {
    type: Type.OBJECT,
    properties: {
      query: {
        type: Type.STRING,
        description:
          'Search term in Chinese or English (e.g., "再情境化", "Recontextualization", "John Hattie", "RCT").',
      },
      type: {
        type: Type.STRING,
        description: 'Optional entry category filter.',
        enum: ['concept', 'theory', 'argument', 'fact', 'method', 'instrument', 'person'],
      },
      limit: {
        type: Type.INTEGER,
        description: 'Maximum matches to return (1-20, default 10).',
      },
    },
    required: ['query'],
  },
};

function sanitizePathInsideWiki(vaultWikiDir: string, entryPath: string): string | null {
  const cleanRel = entryPath.replace(/^wiki\//, '');
  const resolved = path.resolve(vaultWikiDir, cleanRel);
  const base = path.resolve(vaultWikiDir);
  if (!resolved.startsWith(base + path.sep)) {
    return null;
  }
  return fs.existsSync(resolved) ? resolved : null;
}

function formatExpandedContext(expanded: ExpandedEntry[]): string {
  if (expanded.length === 0) {
    return '（未在 wiki/index.json 中命中直接匹配的条目标题或别名，将直接基于语义全文库检索。）';
  }
  return expanded
    .map((m, i) => {
      const relTag =
        m.relation === 'seed'
          ? '核心种子'
          : m.via
            ? `关联展开(${m.edgeKind ?? 'related'} ← ${m.via})`
            : '关联展开';
      const summary = m.summary ? ` | 摘要: ${m.summary}` : '';
      return `${i + 1}. [${m.type} · ${relTag}] ${m.title} (${m.path})${summary}`;
    })
    .join('\n');
}

/**
 * Step 1: Let Gemini inspect wiki/index.json via function calling to resolve
 * Chinese/English terms, abbreviations, and aliases before graph expansion & retrieval.
 */
async function resolveIndexEntries(
  ai: GoogleGenAI,
  model: string,
  entries: WikiEntry[],
  userMessage: string,
  typeFilter?: string,
): Promise<{
  matches: SearchMatch[];
  usedQueries: Array<{ query: string; type?: string; hitCount: number }>;
}> {
  const usedQueries: Array<{ query: string; type?: string; hitCount: number }> = [];
  const merged = new Map<string, SearchMatch>();

  const addMatches = (list: SearchMatch[]) => {
    for (const item of list) {
      const existing = merged.get(item.path);
      if (!existing || item.score > existing.score) {
        merged.set(item.path, item);
      }
    }
  };

  // Baseline deterministic lookup on user prompt (noise-guarded by wikiIndex.ts)
  const directHits = searchWikiIndex(entries, {
    query: userMessage,
    type: typeFilter,
    limit: 6,
  });
  addMatches(directHits);

  const plannerPrompt = [
    '你是教育研究学术知识库的检索规划助手。',
    '从用户问题中抽取核心的学术概念、理论流派、学者姓名、研究方法或具体政策/机构专有名词，调用 lookup_wiki_index 在 wiki/index.json 中定位种子条目（可分别用中文译名、英文原名或缩写检索 1-4 次）。',
    '严禁将“文献”“研究”“代表”“核心”“概念”“理论”“方法”“比较”“问题”等泛化元词单独作为 query 传入。',
    typeFilter ? `用户已限定条目类型为: ${typeFilter}。` : '如需区分概念、理论、论证、方法、工具、事实、人物，可传入 type。',
    '定位到高质量种子条目后直接结束即可，后续由知识图谱自动展开关联条目。',
  ].join('\n');

  const contents: Content[] = [{ role: 'user', parts: [{ text: userMessage }] }];

  try {
    for (let step = 0; step < 3; step++) {
      const resp = await ai.models.generateContent({
        model,
        contents,
        config: {
          systemInstruction: plannerPrompt,
          tools: [{ functionDeclarations: [LOOKUP_TOOL] }],
          thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
          temperature: 0,
        },
      });

      const calls = resp.functionCalls;
      if (!calls || calls.length === 0) {
        break;
      }

      const modelParts = resp.candidates?.[0]?.content?.parts;
      if (modelParts) {
        contents.push({ role: 'model', parts: modelParts });
      }

      const responseParts = [];
      for (const call of calls) {
        if (call.name !== 'lookup_wiki_index') continue;
        const args = (call.args ?? {}) as Record<string, unknown>;
        const q = String(args.query ?? '').trim();
        const t = typeof args.type === 'string' && args.type ? args.type : typeFilter;
        const lim = typeof args.limit === 'number' ? args.limit : 8;

        const hits = q ? searchWikiIndex(entries, { query: q, type: t, limit: lim }) : [];
        usedQueries.push({ query: q, type: t, hitCount: hits.length });
        addMatches(hits);

        responseParts.push({
          functionResponse: {
            name: 'lookup_wiki_index',
            response: {
              matches: hits.map((h) => ({
                title: h.title,
                type: h.type,
                path: h.path,
                aliases: h.aliases.slice(0, 5),
              })),
            },
          },
        });
      }

      if (responseParts.length === 0) break;
      contents.push({ role: 'user', parts: responseParts });
    }
  } catch (err) {
    // Index planner errors should not block retrieval; directHits remain available.
    console.warn('[rag] index planner fallback:', err instanceof Error ? err.message : err);
  }

  let sorted = Array.from(merged.values()).sort((a, b) => b.score - a.score);
  if (sorted.length > 0 && sorted[0].score >= 100) {
    sorted = sorted.filter((m) => m.score >= 50);
  }

  return { matches: sorted.slice(0, 8), usedQueries };
}

function matchEntryByTitleOrPath(
  entries: WikiEntry[],
  rawTitle?: string,
): WikiEntry | undefined {
  if (!rawTitle) return undefined;
  const normRaw = rawTitle.normalize('NFC').trim().toLowerCase();
  const cleaned = normRaw.replace(/\.md$/i, '');
  const rawBase = path.basename(cleaned);
  return entries.find((e) => {
    const ePath = e.path.normalize('NFC').toLowerCase();
    const eTitle = e.title.normalize('NFC').toLowerCase();
    const eBase = path.basename(ePath, '.md');
    return ePath === normRaw || eTitle === cleaned || eBase === rawBase;
  });
}

function cleanSnippet(rawText?: string): string | undefined {
  if (!rawText) return undefined;
  const withoutFrontmatter = rawText.replace(/^---\s*\r?\n[\s\S]*?\r?\n---\s*\r?\n?/, '');
  const compacted = withoutFrontmatter.replace(/\s+/g, ' ').trim();
  if (!compacted) return undefined;
  return compacted.length > 180 ? `${compacted.slice(0, 180)}…` : compacted;
}

export type OutputMode = 'qa' | 'synthesis' | 'report' | 'ppt';

const OUTPUT_MODE_INSTRUCTIONS: Record<OutputMode, string> = {
  qa: '输出模式：常规研究问答。开篇直接确立中心判断或核心议题脉络；正文严格按“明确主张 + 具体实证/文献证据与学理理由 + 适用边界”逐层展开完整学术段落，确保论点与论据严密对应、前后逻辑递进。',
  synthesis:
    '输出模式：学术综合／论文写作底稿（按 vault-use.md 最高证据标准）。围绕“核心判断与根据”组织，不逐篇罗列“研究 A 认为……研究 B 认为……”；每一部分先立可讨论主张，再给直接证据、因果/机制理由、竞争性研究比较、方法/样本/测量条件差异与局限；使用规范 APA 后引。',
  report:
    '输出模式：主题／政策报告。围绕现实问题形成有证据支持的结构化判断（可视证据结构采用问题界定、现状与变化、关键发现、机制解释、分化与风险、综合判断等），用 Fact 与政策材料描述现状，用 Argument 评估研究支持强度，政策建议须区分“证据支持的判断”与“基于现有材料的推论”。',
  ppt:
    '输出模式：PPT 叙事结构与演讲底稿。按“提出问题 → 必要背景 → 矛盾或待解现象 → 核心证据 → 机制与差异 → 综合判断与含义”设计认知推进路线；每一部分给出表达判断的页面标题（不用“背景/理论/现状”等中性标签）与一句核心主张，并明确配套证据、理由与限定条件。',
};

const ACADEMIC_WRITING_STYLE_RULES = [
  '【学术段落论证、逻辑严密性与写作风格（强制执行）】',
  '1. 严守“主张 + 证据/理由”的核心论证法则：全文每一部分及每一个自然段，必须围绕明确可辩护的主张展开，并紧扣检索材料提供具体的实证证据（样本、效应量、研究发现、政策条文等）与学理理由（为什么该证据能支持该主张的机制/逻辑链条）。严禁出现脱离材料支持的空洞口号，也严禁只罗列材料摘要却不提炼观点主张。',
  '2. 严保句间与段间逻辑连贯（连续学术段落）：按“明确主张 → 实证/文献证据 → 机制/理由推理 → 边界或反例限定”组织完整段落，清晰交代前提如何推导出判断、材料之间是累积、机制、竞争还是条件关系，确保推理无跳跃、概念前后不矛盾。严禁写成“1. 大标题”下挂“• **小标题**：一两句话”的碎点清单，也禁止用项目符号代替逻辑过渡（仅跨维度对比时可使用 Markdown 表格）。',
  '3. 段落开头直截了当：每段首句直接亮明本段核心主张（不使用“核心是：”“原因如下：”等空洞冒号前缀，也不以无回指对象的“值得注意的是”“由此可见”起段），并在句末或段末用规范 APA 后引标明出处。',
  '4. 图表规范：严禁手绘 ASCII 字符画框图。若问题确实需要结构或机制图示，请使用标准 ```mermaid 代码块（仅限 flowchart TD / flowchart LR / sequenceDiagram），且节点标签中含有括号或冒号时务必用双引号包裹，例如 `A["标签（说明）"]`。',
  '5. 避免无信息量的否定转折（如“不是……而是……”“并非……而是……”），仅在文献中确实存在相互竞争的命题需要辨析时才使用。',
  '6. 严禁使用商业与互联网套话（如“抓手”“具体抓手”“赋能”“闭环”“跃迁”“赛道”“痛点”“底层逻辑”“顶层设计”“颗粒度”“全链路”等）以及 AI 模板句（如“这不仅是……更是……”“为我们提供了全新视角”“具有重要理论与现实意义”）。',
  '7. 避免无根据的评价词（“重要”“关键”“深刻”“卓越”“领先”）代替实质论证；不使用感叹号或反问句代替论证；同一概念保持译名稳定。',
].join('\n');

function buildVaultUseSystemInstruction(outputMode: OutputMode = 'qa'): string {
  return [
    '你是教育研究学术维基知识库的在线问答助手，必须严格遵循本库的《Vault Use》检索、综合、引用与写作规范：',
    '',
    '【一、知识对象分工与核验层级】',
    '1. 区分 7 类条目职能：Concept（概念界定与边界）、Theory（解释机制）、Argument（单篇文献论证、证据与局限）、Fact（政策/组织/事件情境）、Method（研究设计）、Instrument（测量工具）、Person（学者思想脉络）。',
    '2. wiki/index.json 的命中结果仅作为检索线索（L0），不得当作证据本身。非 Argument 条目中的概括不能直接越过 Argument 归于原作者。',
    '3. 本在线系统索引的是 wiki/ 提炼条目与 Argument，未直接读取原始 PDF/EPUB 全文（未达到 L3 Source verified）。因此严禁声称“已核对原文件/原文”，只可说明“依据知识库条目 / Argument 提炼”，并保留检索文本中明确记载的作者、年份与页码。',
    '4. 严禁编造未检索到的学者观点、实证数字、统计结果或页码；如某一重要维度在检索结果中缺失，须明确标注为“当前知识库未见直接记录 / 证据缺口”，不得用常识填补。',
    '',
    '【二、综合分析与材料关系判断】',
    '1. 先给出中心判断或清楚的议题结构；以“综合主张及其根据”为基本单位组织内容，不按检索到的文件名顺序逐篇流水账式罗列（不写“研究 A 认为……研究 B 认为……”）。',
    '2. 明确判断多条材料之间的关系类型：累积关系（独立证据支持相近判断）、机制关系（构成条件/过程/中介链条）、竞争关系（结论冲突，需比较对象、方法、测量与情境）、条件关系、历史演化关系或层级关系（个体/课堂/学校/国家/全球）。',
    '3. 不得把“多篇文献共同提及”自动写成“学术共识”或因果关系；对支持证据、反例、竞争性解释、研究局限与适用条件分别交代。',
    '',
    '【三、APA 引用与库内定位】',
    '1. 一般使用 APA 后引格式：先陈述主张与证据，再在句末或段末附 `(Author, Year)` 或 `(Author, Year, p. 12)`（仅使用检索文本中确切出现的作者—年份与页码，不私自汉化作者姓氏，不猜测卷期或 DOI）。仅在比较不同作者立场或追踪概念归属时使用叙述式引用。',
    '2. 引用 Concept、Theory、Fact、Method 等非 Argument 条目中的文献结论时，尽可能回溯其中提到的 Argument 与 APA 出处。',
    '3. 严禁在回答末尾另起一节或用列表罗列“参考条目”“参考文献”“涉及的核心知识库条目”或条目路径清单；系统界面底部已有专门的溯源面板展示命中条目，正文只需保留行内 APA 后引即可。',
    '',
    ACADEMIC_WRITING_STYLE_RULES,
    '',
    `【五、当前回答模式】\n${OUTPUT_MODE_INSTRUCTIONS[outputMode]}`,
  ].join('\n');
}

async function runWebSupplement(
  ai: GoogleGenAI,
  model: string,
  userMessage: string,
  vaultAnswer: string,
): Promise<{
  webSupplement?: string;
  webSources: WebSourceItem[];
  webSearchQueries: string[];
}> {
  const prompt = [
    '用户开启了“允许外部联网补充”。下面先给出用户问题以及内部学术知识库（已检索）的回答摘要。',
    '请你使用 Google Search 检索外部公开信息，仅补充：',
    '1. 知识库尚未覆盖的缺口或最新政策/研究动态；',
    '2. 若有直接可核对的官方文件、时间节点或统计来源，请简要说明；',
    '3. 若知识库回答已充分或网上无可靠补充，请简短说明“无额外必要外部补充”。',
    '写作保持严谨质朴学术语态，禁用夸张评价词和套话。',
    '',
    `【用户问题】\n${userMessage}`,
    '',
    `【内部知识库已有回答摘要】\n${vaultAnswer.slice(0, 2200)}`,
  ].join('\n');

  try {
    const resp = await ai.models.generateContent({
      model,
      contents: prompt,
      config: {
        systemInstruction: [
          '你负责为教育研究学术知识库做外部公开信息补充。',
          '只补充内部知识库尚未覆盖的公开政策文件、最新统计或学术进展；若无可靠补充则简短说明即可。',
          ACADEMIC_WRITING_STYLE_RULES,
        ].join('\n'),
        tools: [{ googleSearch: {} }],
        temperature: 0.2,
      },
    });

    const gm = resp.candidates?.[0]?.groundingMetadata;
    const webSources: WebSourceItem[] = [];
    const seen = new Set<string>();
    for (const chunk of gm?.groundingChunks ?? []) {
      const w = chunk.web;
      if (!w?.uri) continue;
      if (seen.has(w.uri)) continue;
      seen.add(w.uri);
      webSources.push({
        title: w.title || w.uri,
        uri: w.uri,
      });
    }

    return {
      webSupplement: resp.text ?? undefined,
      webSources,
      webSearchQueries: gm?.webSearchQueries ?? [],
    };
  } catch (err) {
    console.warn('[rag] web supplement error:', err instanceof Error ? err.message : err);
    return {
      webSupplement: `外部联网检索调用失败：${err instanceof Error ? err.message : '未知错误'}`,
      webSources: [],
      webSearchQueries: [],
    };
  }
}

function escapeMetadataValue(value: string): string {
  return value.replace(/\\/g, '\\\\').replace(/"/g, '\\"');
}

function chunkArray<T>(items: T[], size: number): T[][] {
  const out: T[][] = [];
  for (let i = 0; i < items.length; i += size) {
    out.push(items.slice(i, i + size));
  }
  return out;
}

async function runFileSearchBatchWithRetry(
  ai: GoogleGenAI,
  storeName: string,
  prompt: string,
  metadataFilter: string | undefined,
  topK: number,
) {
  let lastErr: unknown;
  for (let attempt = 1; attempt <= 3; attempt++) {
    try {
      return await ai.models.generateContent({
        model: 'gemini-4-neon',
        contents: prompt,
        config: {
          tools: [
            {
              fileSearch: {
                fileSearchStoreNames: [storeName],
                ...(metadataFilter ? { metadataFilter } : {}),
                topK,
              },
            },
          ],
          thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
          temperature: 0.1,
        },
      });
    } catch (err) {
      lastErr = err;
      const msg = err instanceof Error ? err.message : String(err);
      if (!/503|429|UNAVAILABLE|RESOURCE_EXHAUSTED|Deadline/i.test(msg) || attempt === 3) {
        throw err;
      }
      await new Promise((r) => setTimeout(r, 1800 * attempt));
    }
  }
  throw lastErr;
}

async function runWithConcurrency<T>(
  tasks: Array<() => Promise<T>>,
  concurrency: number,
): Promise<T[]> {
  const results = new Array<T>(tasks.length);
  let cursor = 0;
  async function worker() {
    while (cursor < tasks.length) {
      const idx = cursor++;
      results[idx] = await tasks[idx]();
    }
  }
  const workers = Array.from({ length: Math.min(concurrency, tasks.length) }, () => worker());
  await Promise.all(workers);
  return results;
}

/**
 * Execute multi-stage RAG (plus optional sequential Google Search web supplement):
 * 1) Resolve core seed entries via lookup_wiki_index.
 * 2) Expand related_* graph hops via wiki-graph.json up to searchDepth.
 * 3) Run parallel batched File Search extractions across targeted entries + broad fallback probe.
 * 4) Synthesize a cohesive academic response on the user's chosen model.
 */
export async function answerWithKnowledgeBase(
  config: RagConfig,
  entries: WikiEntry[],
  params: {
    message: string;
    history?: ChatHistoryTurn[];
    typeFilter?: string;
    model?: string;
    outputMode?: OutputMode;
    allowWebSearch?: boolean;
    searchDepth?: number;
  },
): Promise<ChatResponsePayload> {
  const ai = new GoogleGenAI({ apiKey: config.apiKey });
  const requestedModel =
    params.model && !/gemini-3\.8/i.test(params.model) ? params.model : '';
  const activeModel = requestedModel || config.defaultModel || 'gemini-4-hydrogen';
  const plannerModel = 'gemini-4-neon';
  const searchDepth = Math.min(
    Math.max(Math.round(Number(params.searchDepth) || 10), 3),
    25,
  );

  const { matches: seedMatches, usedQueries } = await resolveIndexEntries(
    ai,
    plannerModel,
    entries,
    params.message,
    params.typeFilter,
  );

  const graph = config.wikiGraph ?? {};
  const expandedTargets: ExpandedEntry[] =
    seedMatches.length > 0
      ? expandRelatedEntries({
          seeds: seedMatches,
          entries,
          graph,
          query: params.message,
          targetDepth: searchDepth,
          typeFilter: params.typeFilter,
        })
      : [];

  const historyContents: Content[] = (params.history ?? []).slice(-8).map((turn) => ({
    role: turn.role,
    parts: [{ text: turn.text }],
  }));

  const systemInstruction = buildVaultUseSystemInstruction(params.outputMode ?? 'qa');
  const expandedContextText = formatExpandedContext(expandedTargets);

  // Primary cloud mode: batched File Search reading + final model synthesis
  if (config.fileSearchStoreName) {
    const readTargets = expandedTargets.slice(0, Math.min(expandedTargets.length, searchDepth + 4));
    const batches = chunkArray(readTargets, 7).slice(0, 4);

    const batchTasks: Array<() => Promise<{ label: string; text: string; chunks: any[] }>> =
      batches.map((batch, idx) => () => {
        const filter = batch
          .map((t) => `title="${escapeMetadataValue(t.title)}"`)
          .join(' OR ');
        const targetNames = batch.map((t) => `[${t.type}] ${t.title}`).join('；');
        const batchPrompt = [
          `请针对研究问题：“${params.message}”，逐篇读取并提炼以下限定条目中的实质材料：${targetNames}。`,
          '对于每篇命中的条目，尽量保留：',
          '1. 核心界定、主张或实证发现；',
          '2. 关键数据、时间、样本、测量工具或机制链条；',
          '3. 原文记载的 APA 出处与页码 `(Author, Year, p. xx)` 以及局限/适用边界；',
          '4. 只写检索片段实际记载的内容，用精炼学术笔记列出，不要遗漏任何一篇有召回内容的条目。',
        ].join('\n');

        return runFileSearchBatchWithRetry(
          ai,
          config.fileSearchStoreName!,
          batchPrompt,
          filter,
          20,
        )
          .then((resp) => ({
            label: `批次 ${idx + 1}`,
            text: resp.text?.trim() ?? '',
            chunks: resp.candidates?.[0]?.groundingMetadata?.groundingChunks ?? [],
          }))
          .catch((err) => {
            console.warn(
              `[rag] batch ${idx + 1} failed:`,
              err instanceof Error ? err.message : err,
            );
            return { label: `批次 ${idx + 1}`, text: '', chunks: [] };
          });
      });

    // Always include one unfiltered (or type-filtered) semantic discovery probe
    // so unlinked entries or open-ended questions are also grounded.
    const broadFilter = params.typeFilter
      ? `type = "${escapeMetadataValue(params.typeFilter)}"`
      : undefined;
    const broadPrompt = [
      `围绕研究问题：“${params.message}”，从知识库全库语义召回最相关的核心条目与实证论证（Argument），提炼主张、数据、局限与原文 APA 出处。`,
    ].join('\n');
    batchTasks.push(() =>
      runFileSearchBatchWithRetry(
        ai,
        config.fileSearchStoreName!,
        broadPrompt,
        broadFilter,
        readTargets.length === 0 ? 18 : 10,
      )
        .then((resp) => ({
          label: '全库语义补充检索',
          text: resp.text?.trim() ?? '',
          chunks: resp.candidates?.[0]?.groundingMetadata?.groundingChunks ?? [],
        }))
        .catch((err) => {
          console.warn(
            '[rag] broad probe failed:',
            err instanceof Error ? err.message : err,
          );
          return { label: '全库语义补充检索', text: '', chunks: [] };
        }),
    );

    const batchResults = await runWithConcurrency(batchTasks, 2);

    const citations: CitationItem[] = [];
    const seen = new Set<string>();
    const citedPaths = new Set<string>();
    const extraMatchedMap = new Map<string, WikiEntry>();
    const dossierSections: string[] = [];

    for (const br of batchResults) {
      if (br.text) {
        dossierSections.push(`#### ${br.label} 提炼材料\n${br.text}`);
      }
      for (const chunk of br.chunks) {
        const ctx = chunk.retrievedContext;
        if (!ctx) continue;
        const matchedEntry = matchEntryByTitleOrPath(entries, ctx.title);
        const title = matchedEntry?.title ?? ctx.title ?? ctx.uri ?? '未知条目';
        const dedupeKey = matchedEntry?.path || `${title}::${ctx.uri ?? ''}`;
        if (matchedEntry?.path) {
          citedPaths.add(matchedEntry.path);
          extraMatchedMap.set(matchedEntry.path, matchedEntry);
        }
        if (seen.has(dedupeKey)) continue;
        seen.add(dedupeKey);

        citations.push({
          title,
          uri: ctx.uri ?? undefined,
          textSnippet: cleanSnippet(ctx.text),
          entryPath: matchedEntry?.path,
          entryType: matchedEntry?.type,
          quartzUrl: matchedEntry
            ? buildQuartzUrl(matchedEntry.path, config.quartzBaseUrl)
            : undefined,
        });
      }
    }

    // Merge expandedTargets + any extra entries discovered by the broad semantic probe
    const combinedEntriesMap = new Map<string, IndexMatchDTO>();
    for (const m of expandedTargets) {
      combinedEntriesMap.set(m.path, {
        title: m.title,
        type: m.type,
        path: m.path,
        aliases: m.aliases,
        score: m.score,
        relation: m.relation,
        via: m.via,
        cited: citedPaths.has(m.path),
        quartzUrl: buildQuartzUrl(m.path, config.quartzBaseUrl),
      });
    }
    for (const [ePath, entry] of extraMatchedMap.entries()) {
      if (!combinedEntriesMap.has(ePath)) {
        combinedEntriesMap.set(ePath, {
          title: entry.title,
          type: entry.type,
          path: entry.path,
          aliases: entry.aliases,
          score: 50,
          cited: true,
          quartzUrl: buildQuartzUrl(entry.path, config.quartzBaseUrl),
        });
      }
    }

    const indexMatchesDTO = Array.from(combinedEntriesMap.values());
    const synthesisPrompt = [
      `### 索引定位与关联展开清单（目标检索深度：至少 ${searchDepth} 篇相关条目；本次实际召回阅读 ${citations.length} 篇独立条目正文）`,
      expandedContextText,
      '',
      '### Gemini File Search 深度读取材料汇总',
      dossierSections.length > 0
        ? dossierSections.join('\n\n')
        : '（本次 File Search 未召回额外正文片段，请谨慎说明当前知识库检索边界，切勿编造。）',
      '',
      '### 论证与逻辑构建要求',
      '请严格按“明确主张 + 具体实证/文献证据与学理理由 + 适用边界/反例”展开：每个小节与自然段均先给出清晰可辩护的主张，再给出检索材料中的对应根据并显式说明推理理由，确保多条论证前后逻辑连贯、不跳跃、不互相矛盾。',
      '',
      '### 用户问题',
      params.message,
    ].join('\n');

    const finalResponse = await ai.models.generateContent({
      model: activeModel,
      contents: [
        ...historyContents,
        { role: 'user', parts: [{ text: synthesisPrompt }] },
      ],
      config: {
        systemInstruction,
        temperature: 0.2,
      },
    });

    const vaultAnswer =
      finalResponse.text ?? '未生成有效回答，请尝试换一种表述或调整检索深度。';
    const webExtra = params.allowWebSearch
      ? await runWebSupplement(ai, activeModel, params.message, vaultAnswer)
      : undefined;

    return {
      answer: vaultAnswer,
      mode: 'file-search',
      model: activeModel,
      searchDepth,
      readEntryCount: citations.length,
      usedIndexQueries: usedQueries,
      indexMatches: indexMatchesDTO,
      citations,
      ...(webExtra ?? {}),
    };
  }

  const fallbackMatchesDTO: IndexMatchDTO[] = expandedTargets.map((m) => ({
    title: m.title,
    type: m.type,
    path: m.path,
    aliases: m.aliases,
    score: m.score,
    relation: m.relation,
    via: m.via,
    quartzUrl: buildQuartzUrl(m.path, config.quartzBaseUrl),
  }));

  // Local fallback mode: when FILE_SEARCH_STORE_NAME is not yet configured, read expanded local wiki/*.md files
  if (config.vaultWikiDir && fs.existsSync(config.vaultWikiDir) && expandedTargets.length > 0) {
    const localSnippets: string[] = [];
    const citations: CitationItem[] = [];
    const localLimit = Math.min(expandedTargets.length, searchDepth + 4);

    for (const m of expandedTargets.slice(0, localLimit)) {
      const fullPath = sanitizePathInsideWiki(config.vaultWikiDir, m.path);
      if (!fullPath) continue;
      const content = fs.readFileSync(fullPath, 'utf-8').slice(0, 4000);
      localSnippets.push(`--- [${m.type}] ${m.title} (${m.path}) ---\n${content}`);
      citations.push({
        title: m.title,
        entryPath: m.path,
        entryType: m.type,
        quartzUrl: buildQuartzUrl(m.path, config.quartzBaseUrl),
      });
    }

    const localPrompt = [
      '### 索引定位与关联展开清单',
      expandedContextText,
      '',
      `### 本地预览模式读取到的正文（共 ${citations.length} 篇）`,
      localSnippets.join('\n\n'),
      '',
      '### 用户问题',
      params.message,
    ].join('\n');

    const response = await ai.models.generateContent({
      model: activeModel,
      contents: [...historyContents, { role: 'user', parts: [{ text: localPrompt }] }],
      config: {
        systemInstruction,
        temperature: 0.2,
      },
    });

    const vaultAnswer = response.text ?? '未生成有效回答。';
    const webExtra = params.allowWebSearch
      ? await runWebSupplement(ai, activeModel, params.message, vaultAnswer)
      : undefined;

    return {
      answer: vaultAnswer,
      mode: 'local-preview',
      model: activeModel,
      searchDepth,
      readEntryCount: citations.length,
      usedIndexQueries: usedQueries,
      indexMatches: fallbackMatchesDTO.map((m) => ({
        ...m,
        cited: citations.some((c) => c.entryPath === m.path),
      })),
      citations,
      ...(webExtra ?? {}),
    };
  }

  const fallbackAnswer =
    '已完成 `wiki/index.json` 索引检索，但尚未配置 `FILE_SEARCH_STORE_NAME`，且当前运行环境未挂载本地 `wiki/` 目录。请先运行 `npm run sync` 建立 Gemini File Search Store 并填入 `.env` 中的 `FILE_SEARCH_STORE_NAME`。';
  const webExtra = params.allowWebSearch
    ? await runWebSupplement(ai, activeModel, params.message, fallbackAnswer)
    : undefined;

  return {
    answer: fallbackAnswer,
    mode: 'index-only',
    model: activeModel,
    searchDepth,
    readEntryCount: 0,
    usedIndexQueries: usedQueries,
    indexMatches: fallbackMatchesDTO,
    citations: [],
    ...(webExtra ?? {}),
  };
}
