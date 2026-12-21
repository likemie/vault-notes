# 追问任务：精简引号、补全首次缩写定义、克制英文注释

用户补充指令：
> 减少使用不必要的引号。 关于缩写，首次出现 必须 要写 中文（英文全称，缩写），后面才能用缩写，因为读者可能不知道某个缩写的意思。 术语或难懂的表述才进行英文注释，否则不需要

## 执行要求
重点检查 `wiki/arguments/journal-articles/Higher Education/Argument_Hamann_2023_HE.md`、`wiki/concepts/higher-education/Discursive Resilience.md`，以及本轮更新过的其他条目（`Global Universities Rankings.md`、`Commensuration.md`、`International Rankings Expert Group.md` 中本轮新增的段落）：
1. **减少不必要的引号**：
   - 去除对普通概念词、常规动作、强调词滥用的中文引号（“”）或英文引号（""）。仅保留直接引语、特定讽刺/反语或确需标示的专有表达（如原话引述）。
2. **缩写首次出现必须完整定义**：
   - 逐一检查正文及 YAML/callout 中出现的所有机构/组织/排名/术语缩写（例如 `THE`、`QS`、`ARWU`、`USNWR`、`IREG`、`EUA`、`HEPI`、`CWTS`、`AIR`、`MENAUS`、`UNESCO` 等，以及任何其他缩写）。
   - 凡首次出现处，必须严格采用 **`中文名（英文全称，缩写）`** 格式（例如：`泰晤士高等教育世界大学排名（Times Higher Education, THE）`），后面再次出现方可单独使用缩写；注意保持英文学者姓名不汉化、APA 引用格式不变。
   - 若某缩写仅在后文出现而在前文已被提前单独使用，必须调整到**真正首次出现的位置**给出完整定义。
3. **精简英文注释**：
   - 仅保留核心学术术语、难懂的专有表述或容易译偏的关键概念的英文括号注释；删除普通英文单词或意思一目了然的常规中文表述后面的多余英文注释（不影响直接引语卡片中的英文原文与 APA 引用）。
4. **写作规范与验证**：
   - 严禁修改 `scripts/` 下的任何脚本代码。
   - 遵循 `AGENTS.md`、`GEMINI.md` 与 `lieflat-less-ai-tone` 规则。
   - 完成后运行正常的增量 `.venv/bin/python3 scripts/vault_index.py` → `.venv/bin/python3 scripts/vault_lint.py`（及定向 `--path` 复核），确保退出码均为 `0` 且无未解决的 ERROR / WARN。
   - 更新任务目录的 `result.md`，列出引号精简情况、全部首次出现缩写的定义核查表、删除的多余英文注释示例、脚本校验与写作审查结果（是否新增例外），最后一行写 `DONE`。