# 追问任务：运行标准脚本工作流

请按仓库规范运行标准维护脚本（即 `.venv/bin/python3 scripts/vault_index.py --standard-workflow` 及必要的 `vault_lint.py` 校验，若有其余 `GEMINI.md` / `vault-schema.md` 规定的标准流程步骤一并核实执行；严禁修改 `scripts/` 下任何脚本代码）。

# 验收标准
- 若运行过程中发现与本任务相关文件（`Argument_Marginson_2007_JSIE.md`、`CHE University Ranking.md`、更新过的 7 个相关条目、`Marginson_2007_JSIE.md`、`citation/external_identities.json` 等）的 error 或 warning（特别是 `ACADEMIC_BUZZWORD`、`ACADEMIC_NEGATIVE_CONTRAST`、`ACADEMIC_SELF_REFERENCE`），请直接修复并复跑至通过；如存在与其他并发/无关条目的基线告警，请原样如实报告，不要越权改无关文件或弱化检查。
- 在 `result.md` 中清晰列出实际执行的命令、退出码、各子阶段输出摘要、最终 `vault_lint.py` 汇总、是否改动任何文件及是否新增例外（若新增列出条目路径与 review ID）。
- 全部完成后最后一行写 `DONE`。