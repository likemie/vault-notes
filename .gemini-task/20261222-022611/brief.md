# 任务：运行仓库标准维护脚本并验证

用户指令：
> 运行标准脚本

## 执行要求
1. 查阅 `vault-schema.md` 或 `GEMINI.md` 确认标准脚本工作流（通常为 `.venv/bin/python3 scripts/vault_index.py --standard-workflow` 与 `.venv/bin/python3 scripts/vault_lint.py`）。
2. **严禁修改 `scripts/` 下的任何脚本代码**，只调用运行。
3. 依次运行标准脚本，记录每一步的完整命令、退出码与关键输出摘要（包含处理的条目数、自动补链/关系同步情况、lint 的 error/warning/info 计数）。
4. 若 `vault_lint.py` 发现阻塞性错误或警告，请如实报告具体文件与项（本次任务只执行标准脚本并汇报结果，除非是脚本本身正常生成的索引/同步文件改动）。
5. 将结果写入任务目录的 `result.md`，最后一行写 `DONE`。