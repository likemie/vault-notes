去掉自我说明性文字，比如复刻、原文、 论文 / 本文 等等； 检查并修改所有不通顺、不符合中文表达习惯的地方，并修改优化。注意使用apa格式，论证页尽可能复刻原文里的引用，并要登记到json

任务背景（续接前序已完成工作）：
- 工作目录：/Users/shaoyangwu/Documents/MyNotes
- 前序任务已处理 `raw/Zhao_2018_TeachersCollegePress/Ch07_EducationWars.txt`（Yong Zhao, 2018, *What Works May Hurt: Side Effects in Education*, Chapter 7, pp. 142–160），新建/更新了：
  - 主论证页：`wiki/arguments/books/Zhao_2018_TeachersCollegePress/Argument_Zhao_2018_TeachersCollegePress_Ch07.md`
  - 关联新建条目：`wiki/concepts/instruction-pedagogy/Math Wars.md`、`wiki/concepts/educational-policy-reform/Educational Pendulum Swings.md`、`wiki/facts/us/National Mathematics Advisory Panel.md`、`wiki/facts/us/National Council of Teachers of Mathematics.md`
  - 关联更新条目：`wiki/arguments/books/Zhao_2018_TeachersCollegePress/Argument_Zhao_2018_TeachersCollegePress.md`、`wiki/concepts/educational-policy-reform/Side Effects.md`、`wiki/concepts/instruction-pedagogy/Reading Wars.md`、`wiki/concepts/educational-policy-reform/Implementation Fidelity.md`、`wiki/facts/us/What Works Clearinghouse.md`、`wiki/facts/us/National Reading Panel.md`、`wiki/facts/us/National Institute for Direct Instruction.md`

具体执行要求：
1. 全面排查主论证页及上述本轮新建/更新条目：
   - 去掉所有自我说明性文字（例如“复刻”“原文”“论文”“本文”“本章指出”“作者认为”“原书”等元叙述/标签），改为直接陈述客观论断与学术内容。
   - 逐段通读并修改所有不通顺、生硬或不符合中文表达习惯的句子（严格遵守 AGENTS.md、GEMINI.md、vault-schema.md 和 `lieflat-less-ai-tone` 规则）。
   - 严格使用 APA 格式（APA 引用中的学者姓名保持英文原样，严禁汉化翻译）。
2. 在论证页 `Argument_Zhao_2018_TeachersCollegePress_Ch07.md` 中尽可能完整保留/补充第 7 章原书（`raw/Zhao_2018_TeachersCollegePress/Ch07_EducationWars.txt` 及 `books/Zhao_2018_TeachersCollegePress/` 下的参考文献）中的引用，并确保所有库外引用通过正常脚本工作流（`vault_index.py` / `citation_index.py`，**严禁修改 `scripts/` 下任何脚本代码**）规范登记到相应的 JSON（如 `citation/external_identities.json`、`citation/citation_external.json` 等；若前序 lint 提示 `Kevin Knudson, 2015`、`WWC, 2014`、`Pearson, 1989` 缺少 DOI/ISBN/篇名，请从书目参考文献中补全登记）。
3. 完成后运行正常的增量 `vault_index.py` → `vault_lint.py` 工作流，确保 0 error、0 未解决的写作审查 warning（包括 ACADEMIC_BUZZWORD、ACADEMIC_NEGATIVE_CONTRAST、ACADEMIC_SELF_REFERENCE）。
4. 将修改摘要、APA 引用补充与 JSON 登记情况、新增 `scripts/writing_exceptions.json` 例外（如有）以及最终校验输出写入 result.md，并在最后一行写 DONE。