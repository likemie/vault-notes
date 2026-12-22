读取 vault-schema.md ，然后处理 raw/ 里的文本，先辨别文本类型，直接处理不要询问。文本是Ch07_EducationWars.txt

具体要求与背景：
- 工作目录：/Users/shaoyangwu/Documents/MyNotes
- 严格遵循工作区内的 AGENTS.md、GEMINI.md 和 vault-schema.md（以及辨别出的文本类型所对应的规则/模板）。
- 先读取 raw/Ch07_EducationWars.txt 并辨别文本类型，直接按规范完成全部处理、入库、索引与校验工作，不要中途询问。
- 绝对禁止修改 scripts/ 下的任何脚本代码。
- 完成后运行正常的增量 vault_index.py → vault_lint.py 工作流并确保通过（无未解决的 ACADEMIC_BUZZWORD、ACADEMIC_NEGATIVE_CONTRAST、ACADEMIC_SELF_REFERENCE 或其他报错）。
- 将完整处理摘要（文本类型判断、新建/修改的文件清单、提取的知识对象、新审批的 writing_exceptions.json 例外如有、以及 vault_index.py 和 vault_lint.py 的实测结果）写入交付结果 result.md，并在最后一行写 DONE。