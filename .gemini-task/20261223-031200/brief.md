请合并执行以下四项要求：

【要求一】去掉自我说明性文字，比如复刻、原文、论文 / 本文 等等；检查并修改所有不通顺、不符合中文表达习惯的地方，并修改优化。注意使用 APA 格式，论证页尽可能复刻原文里的引用，并要登记到 JSON。

【要求二】减少使用不必要的引号。关于缩写，首次出现必须要写 中文（英文全称，缩写），后面才能用缩写，因为读者可能不知道某个缩写的意思。术语或难懂的表述才进行英文注释，否则不需要。

【要求三】大段裸文本应该用 callout 包裹起来；如缺乏合适的 callout 可自行设计。阅读 callouts.md，优化一下各部分的 callout 设计，根据关键词，匹配最适合的 callout。

【要求四】运行标准脚本（标准维护工作流）。

任务背景（续接前序已完成工作）：
- 工作目录：/Users/shaoyangwu/Documents/MyNotes
- 前序任务已处理 `raw/Zhao_2018_TeachersCollegePress/Ch07_EducationWars.txt`（Yong Zhao, 2018, *What Works May Hurt: Side Effects in Education*, Chapter 7, pp. 142–160），新建/更新了：
  - 主论证页：`wiki/arguments/books/Zhao_2018_TeachersCollegePress/Argument_Zhao_2018_TeachersCollegePress_Ch07.md`
  - 关联新建条目：`wiki/concepts/instruction-pedagogy/Math Wars.md`、`wiki/concepts/educational-policy-reform/Educational Pendulum Swings.md`、`wiki/facts/us/National Mathematics Advisory Panel.md`、`wiki/facts/us/National Council of Teachers of Mathematics.md`
  - 关联更新条目：`wiki/arguments/books/Zhao_2018_TeachersCollegePress/Argument_Zhao_2018_TeachersCollegePress.md`、`wiki/concepts/educational-policy-reform/Side Effects.md`、`wiki/concepts/instruction-pedagogy/Reading Wars.md`、`wiki/concepts/educational-policy-reform/Implementation Fidelity.md`、`wiki/facts/us/What Works Clearinghouse.md`、`wiki/facts/us/National Reading Panel.md`、`wiki/facts/us/National Institute for Direct Instruction.md`

具体执行细则：
1. 先阅读 `callouts.md`（及 `AGENTS.md`、`GEMINI.md`、`vault-schema.md`）。
2. 全面排查主论证页及上述本轮新建/更新条目：
   - 去掉所有自我说明性文字（例如“复刻”“原文”“论文”“本文”“本章指出”“作者认为”“原书”等元叙述/标签），改为直接陈述客观论断与学术内容。
   - 逐段通读并修改所有不通顺、生硬或不符合中文表达习惯的句子（遵循 `lieflat-less-ai-tone` 规则）。
   - 大幅减少不必要的引号（常规词语、普通短语、非特指/非直接引用内容去掉引号）。
   - 逐个核查所有缩写（如 NMAP、NCTM、NRP、WWC、NIFDI、NCLB、NDEA、AMS、MAA、DI、RCT 等）：每个条目内首次出现必须使用“中文名（英文全称，缩写）”格式，确认无未界定直接抛出的缩写。
   - 清理多余英文注释：仅在专业术语或难懂表述首次出现时保留英文注释，常见易懂词删除冗余括号英文。
   - 优化 Callout 设计：排查所有大段裸文本，依据 `callouts.md` 与内容关键词匹配最合适的 callout 进行包裹；若确无合适类型可按规范自行设计。
   - 严格使用 APA 格式（APA 引用中的学者姓名保持英文原样，严禁汉化翻译）。
3. 在主论证页 `Argument_Zhao_2018_TeachersCollegePress_Ch07.md` 中尽可能完整保留/补充第 7 章（`raw/Zhao_2018_TeachersCollegePress/Ch07_EducationWars.txt` 及 `books/Zhao_2018_TeachersCollegePress/` 参考文献）中的引用，并通过正常脚本工作流（`vault_index.py` / `citation_index.py`，**严禁修改 `scripts/` 下任何脚本代码**）规范登记到相应的 JSON（如 `citation/external_identities.json`、`citation/citation_external.json` 等；若前序 lint 提示 `Kevin Knudson, 2015`、`WWC, 2014`、`Pearson, 1989` 缺少 DOI/ISBN/篇名，请从书目参考文献中补全登记）。
4. 运行标准脚本工作流（按 `GEMINI.md` / `vault-schema.md` 规定的标准维护流程，如 `wiki_linker.py sync`、`wiki_relations.py sync`、`vault_index.py --standard-workflow` → `vault_lint.py`），确保 0 error、0 未解决的写作审查 warning（包括 ACADEMIC_BUZZWORD、ACADEMIC_NEGATIVE_CONTRAST、ACADEMIC_SELF_REFERENCE）。
5. 将完整修改摘要（元叙述清理、中文通顺度、引号精简、缩写首现补全、冗余英文注释清理、callout 设计优化、APA 引用与 JSON 登记情况）、新增 `scripts/writing_exceptions.json` 例外（如有）以及最终标准脚本与校验输出写入 result.md，并在最后一行写 DONE。