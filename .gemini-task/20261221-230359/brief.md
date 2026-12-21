# 追问任务：深化 Marginson & van der Wende (2007) 论证页内容

请按照以下要求继续完善本任务产物（主要为 `wiki/arguments/journal-articles/Journal of Studies in International Education/Argument_Marginson_2007_JSIE.md`，原 PDF 已归档为 `sources/Marginson_2007_JSIE.pdf`，如有必要也可同步微调相关条目）：

1. 重读 `sources/Marginson_2007_JSIE.pdf` 全文，补充更多实质性细节。
2. 论证要详细拆解，Case 写得更详细、丰富细节。
3. 严格按照相应的 template 有逻辑地组织内容。
4. 阅读 `callouts.md`，选择合适的 callout（优化阅读体验）并合理使用分割线（`---`）。
5. 核查论文中的 Figure / Table / Box：Figure 可提取原图嵌入（若原论文确无 Figure 请在结果中明确说明），Table、Box 完整复刻并放到合适的位置。
6. 优化 `summary`（YAML frontmatter 中的摘要）。

# 约束与验收标准
- 严格遵守 `AGENTS.md`、`GEMINI.md`、`vault-schema.md` 与 `lieflat-less-ai-tone` 写作规则；禁止修改 `scripts/` 下任何脚本代码。
- 完成后运行常规增量 `.venv/bin/python3 scripts/vault_index.py && .venv/bin/python3 scripts/vault_lint.py` 工作流，确保 0 error、0 warning 且无未解决的写作审查阻塞项（`ACADEMIC_BUZZWORD`、`ACADEMIC_NEGATIVE_CONTRAST`、`ACADEMIC_SELF_REFERENCE`）。
- 在 `result.md` 中清晰说明：补充与拆解了哪些细节与 Case、参照哪份模板与 `callouts.md` 做了哪些结构/callout/分割线优化、Figure/Table/Box 复刻与位置安排、`summary` 优化要点、索引与 `vault_lint.py` 实测结果、写作审查改写及是否新增例外（若新增列出条目路径与 review ID）。
- 全部完成后最后一行写 `DONE`。