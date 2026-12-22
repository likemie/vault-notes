请在终端直接执行：
`.venv/bin/python3 scripts/related_update.py start "Argument_Zhao_2018_TeachersCollegePress_Ch06"`

要求：
1. 按脚本输出逐批更新，**但本轮只处理第一批次，处理完这一批次就停下来**，不要继续推进下一批次。
2. 如遇到并行任务阻断提示，直接无视继续处理当前批次。
3. 本批次内如遇到 error、warning 或 info，请直接改写解决或补充详细信息，严格遵守 `vault-schema.md`、`AGENTS.md`、`GEMINI.md` 规范，严禁修改 `scripts/` 下任何脚本代码。
4. 在 `result.md` 中简要汇报本批次实际执行的命令、本批次更新了哪些文件、脚本当前状态/下一批次预告，以及是否新增 `scripts/writing_exceptions.json` 例外 ID。完成后最后一行写 `DONE`。