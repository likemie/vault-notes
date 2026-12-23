去掉自我说明性文字，比如复刻、原文、 论文 / 本文 等等； 检查并修改所有不通顺、不符合中文表达习惯的地方，并修改优化。注意使用apa格式，论证页尽可能复刻原文里的引用，并要登记到json

具体执行要求：
- 重点检查并修改 `wiki/arguments/books/Zhao_2018_TeachersCollegePress/Argument_Zhao_2018_TeachersCollegePress_Ch07.md` 以及本轮创建/更新的关联条目（`Math Wars.md`、`Educational Pendulum Swings.md`、`National Mathematics Advisory Panel.md`、`National Council of Teachers of Mathematics.md` 等）：
  1. 彻底清除自我说明性文字与元叙述（如「复刻」「原文」「论文」「本文」「本章」「该文」「作者指出」等）；直接陈述客观论断与证据。
  2. 逐句通读排查并修改所有不通顺、生硬、翻译腔或不符合中文表达习惯的地方，确保语言自然流畅、严谨质朴。
  3. 严格统一使用 APA 格式引用（学者姓名保持英文原样，严禁汉化翻译）。
  4. 核对 `raw/Zhao_2018_TeachersCollegePress/Ch07_EducationWars.txt` 及全书参考文献（如有），在论证页中尽可能完整保留/补全原书第 7 章的引用，并将外部引用规范登记到 `citation/external_identities.json`（及按 `vault-schema.md` / `citation_index.py` 规范运行同步脚本更新 json）。
- 严格遵守 AGENTS.md、GEMINI.md、vault-schema.md，**绝对禁止修改 scripts/ 下的任何脚本代码**。
- 完成后运行正常的增量 `vault_index.py` → `vault_lint.py` 工作流，确保 0 error、0 未解决的写作审查 warning（并确认外部引用登记情况）。
- 将改写摘要、APA 引用核对与 JSON 登记清单、新增例外（如有）及最终校验输出写入 result.md，并在最后一行写 DONE。