# 追问任务：修正 `Argument_Marginson_2007_JSIE.md` 中的 2 处源论证内链错位

请排查并修正 `wiki/arguments/journal-articles/Journal of Studies in International Education/Argument_Marginson_2007_JSIE.md` 中此前发现的 **2 处内链错位**（以及全篇是否还有相同目标的同类误链）：

1. **`CHE` 误链**：将指向 `[[Correlated and Hierarchical Effects Model|CHE]]`（相关与层级效应模型）的错位链接，修正为正确的 `[[CHE University Ranking|CHE]]`（或结合语境适当处理）。
2. **`ISI` 误链**：将指向 `[[Import Substitution Industrialisation|ISI]]`（进口替代工业化）的错位链接，修正为正确的 `[[Web of Science|ISI]]` 或取消错误 wikilink（并核查 `scripts/link_exceptions.json` / `wiki_linker.py` 确保运行 `vault_index.py` 同步后不会被重新误链）。

# 验收标准
- 严禁修改 `scripts/` 下任何脚本代码（如需登记链接排除项，仅通过 `scripts/wiki_linker.py exclude` 等 sanctioned 命令操作）。
- 修正后运行 `.venv/bin/python3 scripts/vault_index.py --standard-workflow`（或 `vault_index.py` + `wiki_linker.py sync` + `vault_lint.py`），确认上述 2 处误链不会被自动补链还原，且 `Argument_Marginson_2007_JSIE.md` 的 `--all-warnings --writing` 为 0 error、0 warning、0 info（如有此前 `Argument_Ding_Gu_2026_EDR.md` 的 `ACADEMIC_REVIEW_STALE` 基线残留，原样报告即可，不要擅自改动无关文件或 `writing_exceptions.json`）。
- 在 `result.md` 中清晰列出修改前后的具体行号与链接文本、同步与校验实测结果、是否新增例外，最后一行写 `DONE`。