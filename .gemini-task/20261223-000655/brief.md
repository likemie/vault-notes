请针对 `wiki/arguments/books/Zhao_2018_TeachersCollegePress/Argument_Zhao_2018_TeachersCollegePress_Ch06.md` 继续完成以下优化：

1. 阅读库内的 `callouts.md`（或 `CALLOUTS.md`）规范文件，全面检查当前论证页的每一部分。
2. 将大段裸文本（未包裹在 callout 中的长段落或独立大段说明/论证文字）用最合适的 callout 包裹起来；根据各段内容的核心关键词与语义功能，匹配 `callouts.md` 中最适合的 callout 类型。
3. 如现有 callout 确实缺乏合适类型，可按库内规范自行设计合理的 callout（注意避免破坏现有校验与主题渲染）。
4. 同时整体优化各部分的 callout 视觉层次与阅读体验，保持相邻同级 callout 之间有空行分隔，保留合理的一级分割线（`---`）。
5. 保持既有全部事实、细节、APA 7 引用、`citation/` 登记、Figure 6.1 原图嵌入、18 项研究明细表、标题风格、意译、缩写规范与去冗余引号结果不变。严禁修改 `scripts/` 下任何脚本代码。
6. 完成后运行 `.venv/bin/python3 scripts/vault_index.py && .venv/bin/python3 scripts/vault_lint.py`，确保退出码 `0`、`ERROR`/`WARN` 及全部阻塞性写作审查项清零（如新增例外 ID，仅限经核实）。
7. 在 `result.md` 中详细汇报：包裹了哪些原本的裸文本、调整/优化了哪些 callout（含关键词匹配理由，如有新设计的 callout 请说明）、Lint 结果以及是否新增例外 ID。完成后最后一行写 `DONE`。