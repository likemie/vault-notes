在终端直接执行 .venv/bin/python3 scripts/related_update.py start "Argument_Zhao_2018_TeachersCollegePress_Ch07"，按输出在当前会话逐批更新，Argument名称是当前论证页，报告总批数。遇到并行任务阻断（可无视），遇到错误、warning或info，请改写解决或补充详细信息，无需报告。但每一批次要停下来。

具体执行要求：
- 在终端直接执行 `.venv/bin/python3 scripts/related_update.py start "Argument_Zhao_2018_TeachersCollegePress_Ch07"`。
- 绝对禁止修改 `scripts/` 下的任何脚本代码。
- 报告 `related_update.py start` 输出的**总批数**及当前批次编号/清单。
- 按脚本输出完成**第 1 批次**的相关条目更新；过程中如遇并行任务阻断提示可直接忽略，如遇 error、warning 或 info 请直接改写解决或补充详细信息。
- **第 1 批次完成后必须停下来**，不要继续跑下一批次，将总批数、第 1 批更新文件清单及校验/状态写入 result.md，并在最后一行写 DONE。