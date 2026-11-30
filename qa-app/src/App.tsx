import { FormEvent, useEffect, useRef, useState } from 'react';
import { MarkdownView } from './MarkdownView';

interface HealthInfo {
  ok: boolean;
  indexCount: number;
  typeCounts: Record<string, number>;
  storeConfigured: boolean;
  apiKeyConfigured: boolean;
  authRequired: boolean;
  quartzBaseUrl: string | null;
  defaultModel: string;
}

interface IndexEntry {
  title: string;
  type: string;
  path: string;
  aliases: string[];
  score?: number;
  relation?: 'seed' | 'related-1' | 'related-2';
  via?: string;
  cited?: boolean;
  quartzUrl?: string;
}

interface CitationItem {
  title: string;
  uri?: string;
  textSnippet?: string;
  entryPath?: string;
  entryType?: string;
  quartzUrl?: string;
}

interface WebSourceItem {
  title: string;
  uri: string;
}

interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  mode?: 'file-search' | 'local-preview' | 'index-only';
  model?: string;
  searchDepth?: number;
  readEntryCount?: number;
  usedIndexQueries?: Array<{ query: string; type?: string; hitCount: number }>;
  indexMatches?: IndexEntry[];
  citations?: CitationItem[];
  webSupplement?: string;
  webSources?: WebSourceItem[];
  webSearchQueries?: string[];
  error?: boolean;
}

interface ConversationSummary {
  id: string;
  title: string;
  createdAt: string;
  updatedAt: string;
  messageCount: number;
}

interface StoredConversation extends ConversationSummary {
  messages: ChatMessage[];
}

interface StorageUsageStats {
  count: number;
  maxCount: number;
  totalBytes: number;
  maxBytes: number;
}

const LOCAL_STORAGE_KEY = 'qa_conversations_v1';

const TYPE_OPTIONS = [
  { value: '', label: '全部类型' },
  { value: 'concept', label: '概念 Concept' },
  { value: 'theory', label: '理论 Theory' },
  { value: 'argument', label: '论证 Argument' },
  { value: 'fact', label: '事实 Fact' },
  { value: 'method', label: '方法 Method' },
  { value: 'instrument', label: '工具 Instrument' },
  { value: 'person', label: '人物 Person' },
];

const STARTER_PROMPTS = [
  {
    tag: '概念与论证',
    text: '“再情境化（Recontextualization）”在知识库中有哪些核心界定与代表文献？',
  },
  {
    tag: '方法论批评',
    text: '知识库里对 John Hattie《Visible Learning》元分析方法有哪些主要学术批评？',
  },
  {
    tag: '跨国比较',
    text: '对比新加坡、芬兰与新西兰在课程改革或教育评估方面的关键事实与研究发现。',
  },
];

const MODEL_OPTIONS = [
  { value: 'gemini-3.8-flash', label: 'Gemini 3.8 Flash（快速低耗）' },
  { value: 'gemini-4-neon', label: 'Gemini 4 Neon（最新均衡）' },
  { value: 'gemini-4-hydrogen', label: 'Gemini 4 Hydrogen（深度推理）' },
];

const OUTPUT_MODE_OPTIONS = [
  { value: 'qa', label: '常规研究问答' },
  { value: 'synthesis', label: '文献综合 / 写作底稿' },
  { value: 'report', label: '主题 / 政策报告' },
  { value: 'ppt', label: 'PPT 叙事结构' },
];

const DEPTH_OPTIONS = [
  { value: 5, label: '精简（至少 5 篇相关条目）' },
  { value: 10, label: '标准（至少 10 篇相关条目）' },
  { value: 15, label: '深入（至少 15 篇相关条目）' },
  { value: 20, label: '全面（至少 20 篇相关条目）' },
  { value: 25, label: '穷尽（至少 25 篇相关条目）' },
];

function createConversationId(): string {
  return `conv-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
}

function deriveTitle(messages: ChatMessage[]): string {
  const firstUser = messages.find((m) => m.role === 'user');
  if (!firstUser) return '新研究对话';
  const clean = firstUser.text.replace(/\s+/g, ' ').trim();
  return clean.length > 32 ? `${clean.slice(0, 32)}…` : clean;
}

function readLocalConversations(): Record<string, StoredConversation> {
  try {
    const raw = localStorage.getItem(LOCAL_STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' ? parsed : {};
  } catch {
    return {};
  }
}

function writeLocalConversations(map: Record<string, StoredConversation>) {
  try {
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(map));
  } catch {
    // Ignore storage quota errors
  }
}

function formatShortTime(iso: string): string {
  if (!iso) return '';
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return '';
  const now = new Date();
  const sameDay = d.toDateString() === now.toDateString();
  return sameDay
    ? d.toLocaleTimeString('zh-CN', { hour: '2-digit', minute: '2-digit' })
    : d.toLocaleDateString('zh-CN', { month: 'numeric', day: 'numeric' });
}

function mergeTraceEntries(msg: ChatMessage): Array<{
  key: string;
  title: string;
  type: string;
  path?: string;
  cited: boolean;
  relation?: string;
  via?: string;
  quartzUrl?: string;
}> {
  const byKey = new Map<
    string,
    {
      key: string;
      title: string;
      type: string;
      path?: string;
      cited: boolean;
      relation?: string;
      via?: string;
      quartzUrl?: string;
    }
  >();

  for (const m of msg.indexMatches ?? []) {
    const key = m.path || m.title;
    byKey.set(key, {
      key,
      title: m.title,
      type: m.type || 'concept',
      path: m.path,
      cited: Boolean(m.cited),
      relation: m.relation,
      via: m.via,
      quartzUrl: m.quartzUrl,
    });
  }

  for (const c of msg.citations ?? []) {
    const key = c.entryPath || c.title;
    const existing = byKey.get(key);
    if (existing) {
      existing.cited = true;
      if (!existing.quartzUrl && c.quartzUrl) existing.quartzUrl = c.quartzUrl;
    } else {
      byKey.set(key, {
        key,
        title: c.title,
        type: c.entryType || 'concept',
        path: c.entryPath,
        cited: true,
        quartzUrl: c.quartzUrl,
      });
    }
  }

  return Array.from(byKey.values());
}

export default function App() {
  const [health, setHealth] = useState<HealthInfo | null>(null);
  const [password, setPassword] = useState(() => localStorage.getItem('qa_password') || '');
  const [unlocked, setUnlocked] = useState(false);
  const [authError, setAuthError] = useState('');

  const [sidebarTab, setSidebarTab] = useState<'history' | 'settings'>('history');
  const [persistenceMode, setPersistenceMode] = useState<'firestore' | 'local' | 'checking'>(
    'checking',
  );
  const [storageUsage, setStorageUsage] = useState<StorageUsageStats | null>(null);
  const [conversations, setConversations] = useState<ConversationSummary[]>([]);
  const [activeConvId, setActiveConvId] = useState<string>(() => createConversationId());
  const [activeCreatedAt, setActiveCreatedAt] = useState<string>(() => new Date().toISOString());

  const [typeFilter, setTypeFilter] = useState('');
  const [model, setModel] = useState('gemini-3.8-flash');
  const [outputMode, setOutputMode] = useState('qa');
  const [searchDepth, setSearchDepth] = useState(10);
  const [allowWebSearch, setAllowWebSearch] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const [indexQuery, setIndexQuery] = useState('');
  const [indexResults, setIndexResults] = useState<IndexEntry[]>([]);
  const [indexLoading, setIndexLoading] = useState(false);

  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState('');
  const [sending, setSending] = useState(false);

  const [previewEntry, setPreviewEntry] = useState<
    (IndexEntry & { summary?: string | null; content?: string | null }) | null
  >(null);
  const messagesEndRef = useRef<HTMLDivElement | null>(null);
  const textareaRef = useRef<HTMLTextAreaElement | null>(null);

  useEffect(() => {
    const el = textareaRef.current;
    if (!el) return;
    el.style.height = 'auto';
    el.style.height = `${Math.min(Math.max(el.scrollHeight, 84), 260)}px`;
  }, [input]);

  function authHeaders(): Record<string, string> {
    return password ? { 'x-access-password': password } : {};
  }

  useEffect(() => {
    fetch('/api/health')
      .then((r) => r.json())
      .then((data: HealthInfo) => {
        setHealth(data);
        if (data.defaultModel) setModel(data.defaultModel);
        if (!data.authRequired) {
          localStorage.removeItem('qa_password');
          setPassword('');
          setUnlocked(true);
        } else if (password) {
          verifyStoredPassword(password);
        }
      })
      .catch(() => {
        setHealth(null);
      });
  }, []);

  // Load saved conversations once unlocked (Firestore primary, localStorage fallback)
  useEffect(() => {
    if (!unlocked) return;
    let cancelled = false;

    async function loadHistory() {
      const localMap = readLocalConversations();
      try {
        const res = await fetch('/api/conversations', { headers: authHeaders() });
        if (!res.ok) throw new Error('failed to load conversations');
        const data = (await res.json()) as {
          mode: 'firestore' | 'local';
          conversations: ConversationSummary[];
          usage?: StorageUsageStats;
        };
        if (cancelled) return;

        setPersistenceMode(data.mode);
        if (data.usage) setStorageUsage(data.usage);

        if (data.mode === 'firestore') {
          setConversations(data.conversations);
          if (data.conversations.length > 0) {
            await selectConversation(data.conversations[0].id, 'firestore');
          }
          return;
        }
      } catch {
        if (!cancelled) setPersistenceMode('local');
      }

      const localList = Object.values(localMap)
        .sort((a, b) => (b.updatedAt || '').localeCompare(a.updatedAt || ''))
        .map(({ id, title, createdAt, updatedAt, messageCount }) => ({
          id,
          title,
          createdAt,
          updatedAt,
          messageCount,
        }));
      if (!cancelled) {
        setConversations(localList);
        if (localList.length > 0) {
          const latest = localMap[localList[0].id];
          if (latest) {
            setActiveConvId(latest.id);
            setActiveCreatedAt(latest.createdAt);
            setMessages(latest.messages);
          }
        }
      }
    }

    loadHistory();
    return () => {
      cancelled = true;
    };
  }, [unlocked]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, sending]);

  async function verifyStoredPassword(pw: string) {
    const res = await fetch('/api/auth/verify', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ password: pw }),
    });
    if (res.ok) {
      localStorage.setItem('qa_password', pw);
      setUnlocked(true);
      setAuthError('');
    } else {
      setUnlocked(false);
      setAuthError('访问密码不正确');
    }
  }

  async function handleUnlock(e: FormEvent) {
    e.preventDefault();
    await verifyStoredPassword(password);
  }

  async function persistConversation(
    convId: string,
    createdAt: string,
    nextMessages: ChatMessage[],
  ) {
    const cleanMessages = nextMessages.filter((m) => !m.error);
    if (cleanMessages.length === 0) return;

    const now = new Date().toISOString();
    const record: StoredConversation = {
      id: convId,
      title: deriveTitle(cleanMessages),
      createdAt,
      updatedAt: now,
      messageCount: cleanMessages.length,
      messages: cleanMessages,
    };

    // Always write local backup
    const localMap = readLocalConversations();
    localMap[convId] = record;
    writeLocalConversations(localMap);

    // Update sidebar summary list immediately
    setConversations((prev) => {
      const rest = prev.filter((c) => c.id !== convId);
      const summary: ConversationSummary = {
        id: record.id,
        title: record.title,
        createdAt: record.createdAt,
        updatedAt: record.updatedAt,
        messageCount: record.messageCount,
      };
      return [summary, ...rest];
    });

    // Persist to Firestore when enabled
    try {
      const res = await fetch(`/api/conversations/${encodeURIComponent(convId)}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          ...authHeaders(),
        },
        body: JSON.stringify(record),
      });
      if (res.ok) {
        const data = await res.json();
        if (data.mode === 'firestore') setPersistenceMode('firestore');
        if (data.usage) setStorageUsage(data.usage);
      }
    } catch {
      // Keep local backup silently
    }
  }

  async function selectConversation(convId: string, modeOverride?: 'firestore' | 'local') {
    const mode = modeOverride ?? persistenceMode;
    if (mode === 'firestore') {
      try {
        const res = await fetch(`/api/conversations/${encodeURIComponent(convId)}`, {
          headers: authHeaders(),
        });
        if (res.ok) {
          const conv = (await res.json()) as StoredConversation;
          setActiveConvId(conv.id);
          setActiveCreatedAt(conv.createdAt || new Date().toISOString());
          setMessages(conv.messages || []);
          setSidebarOpen(false);
          return;
        }
      } catch {
        // Fall through to localStorage
      }
    }

    const localMap = readLocalConversations();
    const found = localMap[convId];
    if (found) {
      setActiveConvId(found.id);
      setActiveCreatedAt(found.createdAt);
      setMessages(found.messages);
      setSidebarOpen(false);
    }
  }

  function startNewConversation() {
    setActiveConvId(createConversationId());
    setActiveCreatedAt(new Date().toISOString());
    setMessages([]);
    setSidebarOpen(false);
  }

  async function removeConversation(convId: string) {
    const localMap = readLocalConversations();
    delete localMap[convId];
    writeLocalConversations(localMap);

    setConversations((prev) => prev.filter((c) => c.id !== convId));
    if (convId === activeConvId) {
      startNewConversation();
    }

    try {
      await fetch(`/api/conversations/${encodeURIComponent(convId)}`, {
        method: 'DELETE',
        headers: authHeaders(),
      });
    } catch {
      // Ignore remote delete error
    }
  }

  function exportMarkdown() {
    if (messages.length === 0) return;
    const title = deriveTitle(messages);
    const lines: string[] = [
      `# ${title}`,
      '',
      `> 导出时间：${new Date().toLocaleString('zh-CN')}`,
      '',
    ];

    for (const msg of messages) {
      if (msg.error) continue;
      if (msg.role === 'user') {
        lines.push(`## 研究提问`, '', msg.text, '');
      } else {
        lines.push(`## 知识库回答`, '', msg.text, '');
        if (msg.webSupplement) {
          lines.push(`### 外部联网补充（非知识库来源）`, '', msg.webSupplement, '');
          if (msg.webSources && msg.webSources.length > 0) {
            lines.push(
              ...msg.webSources.map((w) => `- [${w.title}](${w.uri})`),
              '',
            );
          }
        }
        if (msg.citations && msg.citations.length > 0) {
          lines.push(`### 检索命中条目`);
          for (const c of msg.citations) {
            lines.push(`- **${c.title}**${c.entryPath ? ` (\`${c.entryPath}\`)` : ''}`);
          }
          lines.push('');
        }
        lines.push('---', '');
      }
    }

    const blob = new Blob([lines.join('\n')], { type: 'text/markdown;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${title.replace(/[\\/:*?"<>|]/g, '_')}.md`;
    a.click();
    URL.revokeObjectURL(url);
  }

  useEffect(() => {
    if (!unlocked) return;
    const trimmed = indexQuery.trim();
    if (!trimmed && !typeFilter) {
      setIndexResults([]);
      return;
    }
    const timer = setTimeout(async () => {
      setIndexLoading(true);
      try {
        const params = new URLSearchParams({ q: trimmed, limit: '20' });
        if (typeFilter) params.set('type', typeFilter);
        const res = await fetch(`/api/index/search?${params.toString()}`, {
          headers: authHeaders(),
        });
        if (res.ok) {
          const data = await res.json();
          setIndexResults(data.results || []);
        }
      } finally {
        setIndexLoading(false);
      }
    }, 180);
    return () => clearTimeout(timer);
  }, [indexQuery, typeFilter, unlocked]);

  async function openEntryPreview(entryPath: string) {
    const res = await fetch(`/api/entry?path=${encodeURIComponent(entryPath)}`, {
      headers: authHeaders(),
    });
    if (res.ok) {
      const data = await res.json();
      setPreviewEntry(data);
    }
  }

  async function handleWikilinkClick(target: string) {
    const params = new URLSearchParams({ q: target, limit: '5' });
    const res = await fetch(`/api/index/search?${params.toString()}`, {
      headers: authHeaders(),
    });
    if (res.ok) {
      const data = await res.json();
      const first = (data.results || [])[0] as IndexEntry | undefined;
      if (first) {
        await openEntryPreview(first.path);
        return;
      }
    }
    setIndexQuery(target);
    setSidebarTab('settings');
    setSidebarOpen(true);
  }

  async function sendQuestion(questionText: string) {
    const trimmed = questionText.trim();
    if (!trimmed || sending) return;

    const convId = activeConvId;
    const createdAt = activeCreatedAt;

    const userMsg: ChatMessage = {
      id: `${Date.now()}-u`,
      role: 'user',
      text: trimmed,
    };
    const nextHistory = messages
      .filter((m) => !m.error)
      .map((m) => ({ role: m.role, text: m.text }));

    const afterUser = [...messages, userMsg];
    setMessages(afterUser);
    setInput('');
    setSending(true);

    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          ...authHeaders(),
        },
        body: JSON.stringify({
          message: trimmed,
          history: nextHistory,
          typeFilter: typeFilter || undefined,
          model,
          outputMode,
          searchDepth,
          allowWebSearch,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || '请求失败');
      }

      const modelMsg: ChatMessage = {
        id: `${Date.now()}-m`,
        role: 'model',
        text: data.answer,
        mode: data.mode,
        model: data.model,
        searchDepth: data.searchDepth,
        readEntryCount: data.readEntryCount,
        usedIndexQueries: data.usedIndexQueries,
        indexMatches: data.indexMatches,
        citations: data.citations,
        webSupplement: data.webSupplement,
        webSources: data.webSources,
        webSearchQueries: data.webSearchQueries,
      };
      const finalMessages = [...afterUser, modelMsg];
      setMessages(finalMessages);
      await persistConversation(convId, createdAt, finalMessages);
    } catch (err) {
      setMessages((prev) => [
        ...prev,
        {
          id: `${Date.now()}-e`,
          role: 'model',
          text: err instanceof Error ? err.message : '请求失败，请检查后端日志或 API Key 配置。',
          error: true,
        },
      ]);
    } finally {
      setSending(false);
    }
  }

  if (health?.authRequired && !unlocked) {
    return (
      <div className="auth-shell">
        <form className="auth-card" onSubmit={handleUnlock}>
          <div className="auth-badge">学术研究知识库</div>
          <h1>AI 问答与证据检索助手</h1>
          <p>当前独立应用已启用访问密码保护，请输入密码以进入检索界面。</p>
          <input
            type="password"
            placeholder="请输入访问密码"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            autoFocus
          />
          {authError && <div className="error-text">{authError}</div>}
          <button type="submit">验证并进入</button>
        </form>
      </div>
    );
  }

  const currentModeLabel =
    OUTPUT_MODE_OPTIONS.find((m) => m.value === outputMode)?.label ?? '常规研究问答';

  return (
    <div className="layout">
      {sidebarOpen && (
        <div className="sidebar-backdrop" onClick={() => setSidebarOpen(false)} />
      )}

      <aside className={`sidebar ${sidebarOpen ? 'is-open' : ''}`}>
        <div className="brand">
          <div className="brand-top">
            <span className="brand-mark">Wiki</span>
            <div>
              <div className="brand-title">教育研究知识库助手</div>
              <div className="brand-sub">
                {health ? `${health.indexCount.toLocaleString()} 条规范索引` : '正在连接后端…'}
              </div>
            </div>
          </div>

          {health && (
            <div className="status-badges">
              <span className={`badge ${health.storeConfigured ? 'ok' : 'warn'}`}>
                <span className="dot" />
                {health.storeConfigured ? 'File Search 已连接' : '未绑 Store'}
              </span>
              <span
                className={`badge ${persistenceMode === 'firestore' ? 'ok' : 'warn'}`}
                title={
                  persistenceMode === 'firestore'
                    ? '对话已保存至 Google Cloud Firestore（跨设备同步，总容量自动限制在 900 MB 以内）'
                    : '当前保存于浏览器本地存储（开启 Firestore 后自动跨设备同步）'
                }
              >
                <span className="dot" />
                {persistenceMode === 'firestore'
                  ? storageUsage
                    ? `云端同步 · ${(storageUsage.totalBytes / (1024 * 1024)).toFixed(1)}/${Math.round(storageUsage.maxBytes / (1024 * 1024))} MB`
                    : '云端同步'
                  : persistenceMode === 'checking'
                    ? '检查存储…'
                    : '本地存储'}
              </span>
              {!health.apiKeyConfigured && (
                <span className="badge err">未配置 GEMINI_API_KEY</span>
              )}
            </div>
          )}
        </div>

        <div className="sidebar-tabs">
          <button
            type="button"
            className={`tab-btn ${sidebarTab === 'history' ? 'active' : ''}`}
            onClick={() => setSidebarTab('history')}
          >
            历史对话 ({conversations.length})
          </button>
          <button
            type="button"
            className={`tab-btn ${sidebarTab === 'settings' ? 'active' : ''}`}
            onClick={() => setSidebarTab('settings')}
          >
            索引与设置
          </button>
        </div>

        {sidebarTab === 'history' ? (
          <div className="history-pane">
            <button
              type="button"
              className="new-chat-btn"
              onClick={startNewConversation}
              disabled={sending}
            >
              + 新建研究对话
            </button>

            <div className="history-list">
              {conversations.length === 0 ? (
                <div className="muted tip-box">
                  暂无历史对话。提问后会自动保存到这里，方便随时回看或跨设备继续研究。
                </div>
              ) : (
                conversations.map((conv) => (
                  <div
                    key={conv.id}
                    className={`history-item ${conv.id === activeConvId ? 'active' : ''}`}
                  >
                    <button
                      type="button"
                      className="history-select"
                      onClick={() => selectConversation(conv.id)}
                    >
                      <div className="history-title">{conv.title}</div>
                      <div className="history-meta">
                        <span>{conv.messageCount} 条消息</span>
                        <span>{formatShortTime(conv.updatedAt)}</span>
                      </div>
                    </button>
                    <button
                      type="button"
                      className="history-del"
                      title="删除这条对话"
                      onClick={() => removeConversation(conv.id)}
                    >
                      ×
                    </button>
                  </div>
                ))
              )}
            </div>
          </div>
        ) : (
          <>
            <div className="controls-grid">
              <div className="panel-section">
                <label className="field-label">推理模型</label>
                <select value={model} onChange={(e) => setModel(e.target.value)}>
                  {MODEL_OPTIONS.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                      {opt.label}
                    </option>
                  ))}
                </select>
              </div>

              <div className="panel-section">
                <label className="field-label">回答组织模式（Vault Use）</label>
                <select value={outputMode} onChange={(e) => setOutputMode(e.target.value)}>
                  {OUTPUT_MODE_OPTIONS.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                      {opt.label}
                    </option>
                  ))}
                </select>
              </div>

              <div className="panel-section">
                <label className="field-label">检索深度（至少阅读关联条目数）</label>
                <select
                  value={searchDepth}
                  onChange={(e) => setSearchDepth(Number(e.target.value))}
                >
                  {DEPTH_OPTIONS.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                      {opt.label}
                    </option>
                  ))}
                </select>
              </div>

              <div className="panel-section">
                <label className="field-label">限定条目类型</label>
                <select value={typeFilter} onChange={(e) => setTypeFilter(e.target.value)}>
                  {TYPE_OPTIONS.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                      {opt.label}
                      {opt.value && health?.typeCounts[opt.value]
                        ? ` (${health.typeCounts[opt.value]})`
                        : ''}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="panel-section index-box">
              <div className="field-header">
                <label className="field-label">直查 wiki/index.json</label>
                {indexResults.length > 0 && (
                  <span className="count-pill">{indexResults.length} 项</span>
                )}
              </div>
              <input
                type="search"
                placeholder="搜中英文术语、别名或人名…"
                value={indexQuery}
                onChange={(e) => setIndexQuery(e.target.value)}
              />
              <div className="index-list">
                {indexLoading && <div className="muted">正在检索索引…</div>}
                {!indexLoading && !indexQuery.trim() && !typeFilter && (
                  <div className="muted tip-box">
                    输入中文术语（如“再情境化”）、英文缩写或学者姓名，可实时定位条目并预览详情。
                  </div>
                )}
                {!indexLoading &&
                  indexResults.length === 0 &&
                  (indexQuery.trim() || typeFilter) && (
                    <div className="muted">未找到匹配标题或别名</div>
                  )}
                {indexResults.map((item) => (
                  <div key={item.path} className="index-item">
                    <div className="index-item-head">
                      <span className={`type-pill type-${item.type}`}>{item.type}</span>
                      <button
                        type="button"
                        className="link-btn"
                        onClick={() => openEntryPreview(item.path)}
                        title={item.path}
                      >
                        {item.title}
                      </button>
                    </div>
                    {item.aliases.length > 0 && (
                      <div className="alias-line">{item.aliases.slice(0, 3).join(' · ')}</div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </>
        )}
      </aside>

      <main className="main">
        <header className="topbar">
          <div className="topbar-left">
            <button
              type="button"
              className="menu-btn"
              onClick={() => setSidebarOpen(true)}
              aria-label="打开历史与设置侧栏"
            >
              ☰ 对话与设置
            </button>
            <div className="topbar-chips">
              <span className="topbar-chip">模式：{currentModeLabel}</span>
              <span className="topbar-chip">深度：至少 {searchDepth} 篇</span>
              {typeFilter && <span className="topbar-chip accent">类型：{typeFilter}</span>}
              {allowWebSearch && <span className="topbar-chip web">已启用联网补充</span>}
            </div>
          </div>
          <div className="topbar-right">
            {health?.quartzBaseUrl && (
              <a
                href={health.quartzBaseUrl}
                target="_blank"
                rel="noreferrer"
                className="ghost-link"
              >
                知识库主页 ↗
              </a>
            )}
            {messages.length > 0 && (
              <>
                <button type="button" className="ghost-btn" onClick={exportMarkdown}>
                  导出 Markdown
                </button>
                <button
                  type="button"
                  className="ghost-btn"
                  onClick={startNewConversation}
                  disabled={sending}
                >
                  + 新对话
                </button>
              </>
            )}
          </div>
        </header>

        <div className="messages">
          {messages.length === 0 ? (
            <div className="empty-state">
              <div className="empty-eyebrow">Vault Use 规范驱动 · 证据可溯源</div>
              <h2>教育研究维基知识库问答台</h2>
              <p>
                系统默认严格限定在你的 <strong>{health?.indexCount.toLocaleString() ?? '5,600+'}</strong>{' '}
                条知识条目内检索作答，自动调用 <code>wiki/index.json</code> 解析双语术语，并遵循《Vault
                Use》的段落论证与 APA 引用规范。对话记录自动保存，可随时回看或导出为 Markdown。
              </p>
              <div className="starters">
                {STARTER_PROMPTS.map((q) => (
                  <button
                    key={q.text}
                    type="button"
                    className="starter-btn"
                    onClick={() => sendQuestion(q.text)}
                  >
                    <span className="starter-tag">{q.tag}</span>
                    <span className="starter-text">{q.text}</span>
                  </button>
                ))}
              </div>
            </div>
          ) : (
            messages.map((msg) => (
              <article key={msg.id} className={`msg ${msg.role} ${msg.error ? 'is-error' : ''}`}>
                <div className="msg-role">
                  <span className="msg-author">
                    {msg.role === 'user' ? '研究提问' : '知识库综合回答'}
                  </span>
                  <div className="msg-tags">
                    {msg.model && <span className="mode-tag">{msg.model}</span>}
                    {msg.mode && (
                      <span className="mode-tag">
                        {msg.mode === 'file-search'
                          ? 'File Search'
                          : msg.mode === 'local-preview'
                            ? '本地预览'
                            : '仅索引'}
                      </span>
                    )}
                  </div>
                </div>

                <div className="msg-body">
                  {msg.role === 'user' || msg.error ? (
                    <div className="plain-text">{msg.text}</div>
                  ) : (
                    <MarkdownView text={msg.text} onWikilinkClick={handleWikilinkClick} />
                  )}
                </div>

                {msg.webSupplement && (
                  <section className="web-supplement-box">
                    <div className="web-supplement-header">
                      <span className="web-badge">外部联网补充 · 非知识库来源</span>
                      {msg.webSearchQueries && msg.webSearchQueries.length > 0 && (
                        <span className="web-queries">
                          搜索词：{msg.webSearchQueries.join(' / ')}
                        </span>
                      )}
                    </div>
                    <div className="web-supplement-body">
                      <MarkdownView text={msg.webSupplement} />
                    </div>
                    {msg.webSources && msg.webSources.length > 0 && (
                      <div className="web-sources-list">
                        {msg.webSources.map((ws, idx) => (
                          <a
                            key={idx}
                            href={ws.uri}
                            target="_blank"
                            rel="noreferrer"
                            className="web-source-chip"
                          >
                            {ws.title} ↗
                          </a>
                        ))}
                      </div>
                    )}
                  </section>
                )}

                {(() => {
                  const traceEntries = mergeTraceEntries(msg);
                  const readCount =
                    msg.readEntryCount ?? traceEntries.filter((t) => t.cited).length;
                  const hasQueries = Boolean(msg.usedIndexQueries && msg.usedIndexQueries.length > 0);
                  if (!hasQueries && traceEntries.length === 0) return null;

                  return (
                    <details className="meta-details">
                      <summary>
                        索引命中与关联检索条目（深读 {readCount} 篇 · 候选 {traceEntries.length} 篇）
                      </summary>

                      {msg.usedIndexQueries && msg.usedIndexQueries.length > 0 && (
                        <div className="trace-section">
                          <div className="trace-title">
                            索引检索（wiki/index.json · {msg.usedIndexQueries.length} 次查询）
                          </div>
                          <ul className="meta-list">
                            {msg.usedIndexQueries.map((q, idx) => (
                              <li key={idx}>
                                <code>{q.query}</code>
                                {q.type ? ` [${q.type}]` : ''} → {q.hitCount} 条
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}

                      {traceEntries.length > 0 && (
                        <div className="trace-section">
                          <div className="trace-title">
                            索引命中与关联深读条目（带 ✓ 为本次正文召回深读）
                          </div>
                          <div className="chip-row">
                            {traceEntries.map((item) => {
                              const tipParts = [item.path || item.title];
                              if (item.relation === 'seed') tipParts.push('核心种子');
                              else if (item.via) tipParts.push(`关联自 ${item.via}`);
                              if (item.cited) tipParts.push('已全文召回');
                              return (
                                <button
                                  key={item.key}
                                  type="button"
                                  className={`ref-chip ${item.cited ? 'cited' : ''}`}
                                  onClick={() => {
                                    if (item.path) openEntryPreview(item.path);
                                    else openWikilinkTarget(item.title);
                                  }}
                                  title={tipParts.join(' · ')}
                                >
                                  <span className={`type-pill type-${item.type}`}>{item.type}</span>
                                  <span className="ref-chip-text">{item.title}</span>
                                  {item.cited && <span className="cited-dot" aria-label="已深读">✓</span>}
                                </button>
                              );
                            })}
                          </div>
                        </div>
                      )}
                    </details>
                  );
                })()}
              </article>
            ))
          )}
          {sending && (
            <div className="msg model loading">
              <span className="spinner" />
              <span>
                正在检索索引并展开至少 {searchDepth} 篇关联条目进行深读
                {allowWebSearch ? '，随后补充外部联网搜索…' : '…'}
              </span>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        <form
          className="composer-wrap"
          onSubmit={(e) => {
            e.preventDefault();
            sendQuestion(input);
          }}
        >
          <div className="composer-toolbar">
            <div className="toolbar-left">
              <label className="depth-control">
                <span>检索深度</span>
                <select
                  value={searchDepth}
                  onChange={(e) => setSearchDepth(Number(e.target.value))}
                  aria-label="检索深度"
                >
                  {DEPTH_OPTIONS.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                      {opt.label}
                    </option>
                  ))}
                </select>
              </label>

              <label className={`web-toggle ${allowWebSearch ? 'active' : ''}`}>
                <input
                  type="checkbox"
                  checked={allowWebSearch}
                  onChange={(e) => setAllowWebSearch(e.target.checked)}
                />
                <span className="toggle-track">
                  <span className="toggle-thumb" />
                </span>
                <span>允许联网补充（Google Search）</span>
              </label>
            </div>
            <span className="composer-hint">
              {allowWebSearch
                ? '已开启联网：外部网页结果将单独标注，不混入库内引用'
                : '仅依据自有知识库深读作答'}
            </span>
          </div>

          <div className="composer">
            <textarea
              ref={textareaRef}
              rows={3}
              placeholder="输入研究问题（支持中英文术语，可贴入多段文本或研究提纲；Enter 发送，Shift+Enter 换行）…"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && !e.shiftKey) {
                  e.preventDefault();
                  sendQuestion(input);
                }
              }}
            />
            <button type="submit" disabled={sending || !input.trim()}>
              {sending ? '检索中…' : '发送提问'}
            </button>
          </div>
        </form>
      </main>

      {previewEntry && (
        <div className="modal-backdrop" onClick={() => setPreviewEntry(null)}>
          <div className="modal-card" onClick={(e) => e.stopPropagation()}>
            <div className="modal-head">
              <div>
                <span className={`type-pill type-${previewEntry.type}`}>{previewEntry.type}</span>
                <h3>{previewEntry.title}</h3>
                <div className="path-line">{previewEntry.path}</div>
              </div>
              <div className="modal-actions">
                {previewEntry.quartzUrl && (
                  <a
                    href={previewEntry.quartzUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="quartz-link"
                  >
                    在 Quartz 打开 ↗
                  </a>
                )}
                <button type="button" onClick={() => setPreviewEntry(null)}>
                  关闭
                </button>
              </div>
            </div>
            {previewEntry.aliases?.length > 0 && (
              <div className="alias-box">别名：{previewEntry.aliases.join(' · ')}</div>
            )}
            {previewEntry.summary && (
              <div className="summary-box">摘要：{previewEntry.summary}</div>
            )}
            <pre className="entry-content">
              {previewEntry.content ??
                '当前为云端容器模式（未挂载本地 wiki/ 原文件目录），请点击右上角“在 Quartz 打开 ↗”或直接让 AI 结合 File Search 检索解读该条目。'}
            </pre>
            <div className="modal-foot">
              <button
                type="button"
                onClick={() => {
                  const title = previewEntry.title;
                  setPreviewEntry(null);
                  sendQuestion(`请系统梳理知识库条目《${title}》的核心内容、相关文献论证与主要争议。`);
                }}
              >
                让 AI 解读该条目
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
