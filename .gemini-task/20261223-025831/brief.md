重读一下论文（raw/Zhao_2018_TeachersCollegePress/Ch07_EducationWars.txt 及对应的 books/Zhao_2018_TeachersCollegePress/Ch07_EducationWars.pdf），补充更多细节。论证要详细拆解， Case详细一点，丰富细节。 注意按照 相应的template有逻辑地组织内容。 阅读callouts.md ，选择合适的callout(优化阅读体验)和使用分割线。  Figure可提取原图，table、box复刻，放到合适的位置。优化summary

具体执行要求：
- 严格遵守 AGENTS.md、GEMINI.md、vault-schema.md、相应 template 以及 callouts.md 的规范（禁止修改 scripts/ 下任何脚本代码）。
- 对原章文本与 PDF 做核查：如有 Figure 可提取原图放入合适位置；如有 Table、Box 请完整复刻放入合适位置；若确无 Figure/Table/Box，请在交付报告中如实说明。
- 详细拆解第 7 章论证脉络，把 Case（阅读战争、数学战争、直接教学/WWC/NRP/NMAP/NCTM 等案例与具体历史细节、数据、引文）写得更翔实丰富。
- 优化 Argument 条目的 `summary` 与正文结构（合理使用 callout 与分割线提升可读性），同时按需丰富本轮相关条目。
- 完成后运行正常的增量 `vault_index.py` → `vault_lint.py` 工作流，确保 0 error、0 未解决的写作审查 warning（包括 ACADEMIC_BUZZWORD、ACADEMIC_NEGATIVE_CONTRAST、ACADEMIC_SELF_REFERENCE 等）。
- 将完整补充与改写摘要、新增例外（如有）以及最终校验输出写入 result.md，并在最后一行写 DONE。