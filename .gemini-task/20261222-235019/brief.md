请针对刚刚扩写完成的 `wiki/arguments/books/Zhao_2018_TeachersCollegePress/Argument_Zhao_2018_TeachersCollegePress_Ch06.md` 继续按以下要求逐项检查并修改：

1. **步骤标题（及子标题）**：直接亮明核心判断与观点；每个步骤下的内容，要围绕核心主张提供支撑、证据或论证过程。
2. **翻译要求**：所有翻译成中文的引文、术语解释与表述一定是意译，把意思最贴切地表达出来，消除直译腔和生硬欧化语序。
3. **标题风格**：标题不要用复合长句，使用直白的语言，不要用抽象的空洞词汇（如检查 `[!claim|step]`、`[!sub-claim]`、callout 标题、Markdown 标题以及必要处的 `[!citation-card]` 标题）。
4. 保持上一轮已完成的所有实质细节、原图嵌入、18 项研究明细表、callout 结构与分割线不变，仅做必要的标题、结构衔接与译文润色修改。
5. 严格遵守 `vault-schema.md`、`AGENTS.md`、`GEMINI.md` 规范，严禁修改 `scripts/` 下任何脚本代码。
6. 修改完成后运行 `.venv/bin/python3 scripts/vault_index.py && .venv/bin/python3 scripts/vault_lint.py`，确保退出码 `0`、`ERROR`/`WARN` 及全部阻塞性写作审查项清零（如新增例外 ID，必须经核实）。
7. 在 `result.md` 中列出：修改前后的步骤标题与子标题对照、核心意译润色处、Lint 结果以及是否新增例外 ID。完成后最后一行写 `DONE`。