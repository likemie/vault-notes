# 追问任务：优化步骤标题、子标题与中文表达

请继续优化 `wiki/arguments/journal-articles/Journal of Studies in International Education/Argument_Marginson_2007_JSIE.md`，严格按以下要求逐项检查和修改：

1. **步骤标题（及子标题）**：直接亮明核心判断与观点；每个步骤下的内容要围绕该核心主张提供支撑、证据或论证过程。
2. **意译中文**：文中翻译成中文的表述（含标题、引文、要点等）必须是意译，把意思最贴切、自然地表达出来，避免生硬直译与翻译腔。
3. **标题精炼直白**：步骤标题及子标题不要用复合长句，使用直白的语言，不要用抽象、空洞的词汇。

# 约束与验收标准
- 严格遵守 `AGENTS.md`、`GEMINI.md`、`vault-schema.md` 与 `lieflat-less-ai-tone` 写作规则；禁止修改 `scripts/` 下任何脚本代码。
- 完成后运行常规增量 `.venv/bin/python3 scripts/vault_index.py && .venv/bin/python3 scripts/vault_lint.py` 工作流，确保 0 error、0 warning 且无未解决的写作审查阻塞项。
- 在 `result.md` 中列出改写前后的步骤标题与子标题对照、关键意译优化说明、索引与 `vault_lint.py` 实测结果、写作审查改写及是否新增例外（若新增列出条目路径与 review ID）。
- 全部完成后最后一行写 `DONE`。