# 追问任务：排查大段裸文本并依据 `CALLOUTS.md` 优化 callout 设计

用户补充指令：
> 大段裸文本应该用callout包裹起来；如缺乏合适的callout可自行设计。阅读callouts.md，优化一下各部份的callout设计，根据关键词，匹配最适合的callout。

## 执行要求
1. **重新阅读 `CALLOUTS.md`**（以及必要的样式/规范文件），梳理所有既有 callout 类型及其语义/关键词适用场景。
2. **重点检查 `wiki/arguments/journal-articles/Higher Education/Argument_Hamann_2023_HE.md`**（同时检查 `wiki/concepts/higher-education/Discursive Resilience.md`）：
   - 排查所有暴露在 callout 外部的**大段裸文本**，用语义最贴合的既有 callout 包裹起来；若现有 callout 确实无法准确表达该段功能，可自行设计合理、克制的自定义 callout（保持与仓库 CSS/模板命名风格一致，不修改 `scripts/` 下的任何代码；如需登记或说明请遵循仓库约定，若涉及 CSS 请先查看现有样式结构并谨慎按需补充）。
   - 逐段核对已有各部分的 callout 选型，根据内容关键词与功能（如张力、线索、阶段、原声、特征、案例、对照、机制说明、推理链、局限、定义等）优化匹配最合适的 callout，进一步提升视觉层次与阅读体验。
   - 保持既有规则不变：直白简短的判断句标题、减少多余引号、不加无用破折号、缩写首次完整定义、APA 7 格式、无自我说明性文字。
3. **验证与交付**：
   - 严禁修改 `scripts/` 下的任何脚本代码。
   - 完成后运行增量 `.venv/bin/python3 scripts/vault_index.py` → `.venv/bin/python3 scripts/vault_lint.py`（及定向 `--path` 复核），确保退出码均为 `0` 且无未解决的 ERROR / WARN。
   - 更新任务目录的 `result.md`，列出包裹了哪些裸文本、优化/调整了哪些 callout（含是否新增自定义 callout 及理由）、脚本运行与写作审查结果（是否新增例外），最后一行写 `DONE`。