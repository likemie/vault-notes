请针对 `wiki/arguments/books/Zhao_2018_TeachersCollegePress/Argument_Zhao_2018_TeachersCollegePress_Ch06.md`（以及本轮相关的引用记录）继续完成以下任务：

1. **去掉自我说明性文字**：全面排查正文、callout 标题/正文、表头/表注、`[!figure]-`、`[!citation-card]` 等位置，删改“复刻”、“原文”、“论文”、“本文”、“本章”、“该章”、“作者”、“原书”、“上述”、“如下所示”等自我说明性或元叙述表达，改为直接客观陈述或直接指代具体书名/学者名。
2. **全面润色中文表达**：逐段通读检查，修改所有不通顺、生硬欧化、译腔重或不符合中文表达习惯的句子，保持信息守恒、不删减事实数据与合理限定词。
3. **统一 APA 格式与尽可能保留原稿引用**：对照 `raw/Zhao_2018_TeachersCollegePress/Ch06_SchoolVouchers.txt`（及原书参考文献表，如有），检查论证页内所有引文是否规范使用 APA 格式（英文学者姓氏保持英文原样，括号内 `&`、叙事内 `and`，页码标注准确），尽可能把原稿中实质涉及的引用都完整保留/补全到论证页及来源区。
4. **登记外部引用到 JSON**：检查库内引用登记机制（参考 `vault-schema.md` 及 `scripts/citation_index.py`、`citation/`、`eef_sync.py` `register-external` 等已有规范，注意严禁修改 `scripts/` 脚本代码），将本论证页涉及且尚未登记的外部引用按库内既有 JSON 规范完整登记（运行 `scripts/vault_index.py` 等正常命令同步生成 `citation/` 下索引 JSON，如仍有未解析或需手动登记的外部引用，按库内规范登记）。
5. 严格遵守 `vault-schema.md`、`AGENTS.md`、`GEMINI.md` 规范，严禁修改 `scripts/` 下任何脚本代码。
6. 完成后运行 `.venv/bin/python3 scripts/vault_index.py && .venv/bin/python3 scripts/vault_lint.py`，确保退出码 `0`、`ERROR`/`WARN` 及全部阻塞性写作审查项清零（如新增例外 ID，仅限经核实）。
7. 在 `result.md` 中详细汇报：删除/改写了哪些自我说明性文字、关键中文表达优化处、APA 引用补全情况、引用 JSON 登记情况（新增了哪些记录、最终 `citation/` 索引状态）、Lint 结果以及是否新增例外 ID。完成后最后一行写 `DONE`。