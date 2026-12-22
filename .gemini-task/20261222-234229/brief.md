请在上一轮完成的 Zhao (2018) 第 6 章（`wiki/arguments/books/Zhao_2018_TeachersCollegePress/Argument_Zhao_2018_TeachersCollegePress_Ch06.md`）基础上，按以下要求做深度重写与扩充：

1. 重读原始材料（`raw/Zhao_2018_TeachersCollegePress/Ch06_SchoolVouchers.txt`，并检查 `raw/Zhao_2018_TeachersCollegePress/` 下是否有原书 PDF 或图片资源），补充更多具体细节、数据、人名、年份、研究设计与实证发现。
2. 论证要详细拆解，Case（案例与实证研究，如瑞典教师研究、五项 ATI 课堂/辅助技术交互研究、Forster 2016 及多城市教育券追踪数据等）要写得更详细一点，丰富细节。
3. 注意按照相应的 template（专著单章模板，参考 `templates/` 与 `schema/schema-monograph.md`）有逻辑地组织内容。
4. 阅读 `callouts.md`（或库内 callouts 规范文档），选择合适的 callout（优化阅读体验）并合理使用分割线。
5. Figure 可提取原图（如果 `raw/` 中存在 PDF 或对应原图资源，请尝试提取并按规范放入附件目录正确嵌入；若无 PDF/原图来源，请如实说明保留规范占位），table、box 按原稿复刻，放到合适的位置。
6. 优化 YAML `summary`（使其更准确、精炼、覆盖核心论点与关键证据）。
7. 严格遵守 `vault-schema.md`、`AGENTS.md` 和 `GEMINI.md` 的全部规则与去 AI 味写作要求，严禁修改 `scripts/` 下任何脚本代码。
8. 修改完成后运行正常的增量 `.venv/bin/python3 scripts/vault_index.py && .venv/bin/python3 scripts/vault_lint.py` 检查流程，确保 `ERROR`、`WARN` 及全部阻塞性写作审查项清零（如新增 `scripts/writing_exceptions.json` 例外，仅允许经核实的 ID）。
9. 在 `result.md` 中详细汇报本轮扩充了哪些内容、采用了哪些 template 与 callout/分割线设计、Figure/Table/Box 的处理情况（是否成功提取原图）、summary 改写对比、lint 结果、写作改写及是否新增例外 ID。完成后最后一行写 `DONE`。