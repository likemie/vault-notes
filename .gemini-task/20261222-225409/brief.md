读取 `vault-schema.md`（以及项目根目录的 `AGENTS.md` 和 `GEMINI.md` 规范），然后处理 `raw/Ch06_SchoolVouchers.txt` 里的文本，先辨别文本类型，直接处理不要询问。

要求：
1. 严格遵循 `vault-schema.md`、`AGENTS.md` 和 `GEMINI.md` 的全部规则与工作流（包括命名、语言、来源记录、去 AI 味写作规则、wiki 链接等）。
2. 先读取 `vault-schema.md` 与 `raw/Ch06_SchoolVouchers.txt`，辨别文本类型（如果是书章/论文/报告等，按对应 schema 处理）。注意不要询问用户，直接完成全流程处理。
3. 严禁修改 `scripts/` 下的任何脚本代码。
4. 编辑完成后运行正常的增量 `vault_index.py` → `vault_lint.py` 检查流程，并确保阻塞性写作检查（如 `ACADEMIC_BUZZWORD`、`ACADEMIC_NEGATIVE_CONTRAST`、`ACADEMIC_SELF_REFERENCE`）全部通过（无未处理报错）。
5. 如涉及新增或改写条目，按规范处理；若新增 `scripts/writing_exceptions.json` 例外，仅能添加经过核实的 lint ID。
6. 在 `result.md` 中汇报：辨别出的文本类型、创建/修改了哪些文件、运行了哪些脚本与 lint 结果、改写情况及是否新增例外 ID（若无请明确说明）。完成后最后一行写 `DONE`。