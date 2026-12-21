# 任务目标
读取 `vault-schema.md`，然后处理 `raw/` 里的文本 `marginson2007.pdf`。先辨别文本类型，直接处理，不要询问。

# 工作背景与约束
- 项目目录：`/Users/shaoyangwu/Documents/MyNotes`（教育研究学术 wiki vault）。
- 开始前请先读取 `vault-schema.md`（以及项目内 `AGENTS.md`、`GEMINI.md` 中规定的启动与写作规范），按需查阅 `wiki/index.json` 与对应模板，完成 `raw/marginson2007.pdf` 的文本类型辨别与完整入库处理。
- 严格禁止修改 `scripts/` 下的任何脚本代码；脚本只能调用运行。
- 严格遵守仓库中的命名、双语格式、引用卡片、去 AI 味（`lieflat-less-ai-tone`）以及强制写作审查规则。
- 直接自主完成全部规划、辨别、分析、写入、关联同步与检查，不要停下来询问用户。

# 验收标准
1. 已辨别 `raw/marginson2007.pdf` 的文本类型并按 `vault-schema.md` 对应流程完成处理（包括 source record、相关知识条目/论证页等应有产出）。
2. 已按规范运行常规增量 `vault_index.py` → `vault_lint.py` 工作流，命令成功通过且无未解决的阻塞项（如 `ACADEMIC_BUZZWORD`、`ACADEMIC_NEGATIVE_CONTRAST`、`ACADEMIC_SELF_REFERENCE`）。
3. 交付的 `result.md` 中需清晰说明：
   - 辨别出的文本类型及判断依据
   - 新建/修改的文件清单（使用相对或绝对路径）
   - 索引与 `vault_lint.py` 实测结果
   - 写作审查中改写了哪些内容、是否新增例外（若新增，列出条目路径与 review ID；若未新增，明确说明）
   - 全部完成后最后一行写 `DONE`