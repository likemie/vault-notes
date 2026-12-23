运行标准脚本

具体执行要求：
- 按照 `vault-schema.md` / `GEMINI.md` 规范，运行标准维护工作流脚本（如 `.venv/bin/python3 scripts/vault_index.py --standard-workflow` 及后续 `.venv/bin/python3 scripts/vault_lint.py`；如标准流程还有其他约定步骤请一并按规范执行）。
- **绝对禁止修改 scripts/ 下的任何脚本代码**。
- 如标准脚本运行中发现任何报错或未解决的写作审查 warning，按规则处理并重跑至通过。
- 将运行的完整命令与实际关键输出结果（以及是否有新增 `writing_exceptions.json` 例外）写入 result.md，并在最后一行写 DONE。