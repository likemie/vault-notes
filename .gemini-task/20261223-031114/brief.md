去掉自我说明性文字，比如复刻、原文、 论文 / 本文 等等； 检查并修改所有不通顺、不符合中文表达习惯的地方，并修改优化。注意使用apa格式，论证页尽可能复刻原文里的引用，并要登记到json

具体执行要求：
- 全面排查 `wiki/arguments/books/Zhao_2018_TeachersCollegePress/Argument_Zhao_2018_TeachersCollegePress_Ch07.md` 及本轮相关新建/修改条目：
  1. 去掉所有自我说明性文字（例如“复刻”“原文”“论文”“本文”“本章指出”“作者认为”等元叙述/标签），改为直接陈述客观论断与学术内容。
  2. 逐段通读并修改所有不通顺、生硬或不符合中文表达习惯的句子（遵循 AGENTS.md、GEMINI.md 和 `lieflat-less-ai-tone` 规则）。
  3. 严格使用 APA 格式；在论证页尽可能完整保留/补充原书第 7 章（`raw/Zhao_2018_TeachersCollegePress/Ch07_EducationWars.txt` 及对应书目参考文献）中的引用，确保所有库外引用通过正常脚本工作流（`vault_index.py` / `citation_index.py`，严禁修改 `scripts/` 代码）规范登记到相应的 JSON（如 `citation/external_identities.json`、`citation/citation_external.json` 等）。
- 完成后运行正常的增量 `vault_index.py` → `vault_lint.py` 工作流，确保 0 error、0 未解决的写作审查 warning（如有需新增 `scripts/writing_exceptions.json` 例外，请先逐条核实再记录，能改写消除的优先改写消除）。
- 将修改摘要、APA 引用补充与 JSON 登记情况、新增例外（如有）以及最终校验输出写入 result.md，并在最后一行写 DONE。