请按 `GEMINI.md` / `vault-schema.md` 规范运行标准工作流脚本（如 `.venv/bin/python3 scripts/vault_index.py --standard-workflow` 以及必要的 `vault_lint.py` 检查；注意严禁修改 `scripts/` 下任何脚本代码）。

如果脚本运行中发现任何错误、警告或待修复的写作审查项，请在遵守既有规则的前提下直接修复并复跑，直到全部通过。

请在 `result.md` 中完整汇报：实际执行的标准脚本命令及各步骤输出、是否做了修复改写、最终 Lint 结果以及是否新增 `scripts/writing_exceptions.json` 例外 ID。完成后最后一行写 `DONE`。