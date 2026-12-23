减少使用不必要的引号。 关于缩写，首次出现 必须 要写 中文（英文全称，缩写），后面才能用缩写，因为读者可能不知道某个缩写的意思。 术语或难懂的表述才进行英文注释，否则不需要

具体执行要求：
- 重点检查并修改 `wiki/arguments/books/Zhao_2018_TeachersCollegePress/Argument_Zhao_2018_TeachersCollegePress_Ch07.md` 以及本轮创建/更新的关联条目（`Math Wars.md`、`Educational Pendulum Swings.md`、`National Mathematics Advisory Panel.md`、`National Council of Teachers of Mathematics.md` 等）：
  1. **减少不必要的引号**：去掉普通强调词、常规概念词或非引语处的多余中英文引号（仅保留真实引文、特定讽刺标签/专有引述等必要引号）。
  2. **缩写首次界定规范**：逐一检查正文与表格/callout 中的每一个缩写（如 NMAP、NCTM、NRP、WWC、DI、NIFDI、NCLB、NDEA、SFA、AMS、MAA、PISA、NAEP 等），确保每个缩写在**首次出现**时严格采用 `中文名（英文全称，缩写）` 格式（例如：`国家数学顾问委员会（National Mathematics Advisory Panel, NMAP）`），后续再次出现方可单独使用缩写。
  3. **精简英文注释**：只对专业术语或中文难以直接传达的表达保留英文注释；普通日常词汇、直白概念或已在文中意译清楚的表达去掉冗余英文括注（APA 引文中的学者姓名与文献信息仍按 APA 7th 规范保持英文原样）。
- 严格遵守 AGENTS.md、GEMINI.md、vault-schema.md，**绝对禁止修改 scripts/ 下的任何脚本代码**。
- 完成后运行正常的增量 `vault_index.py` → `vault_lint.py` 工作流，确保 0 error、0 warning、0 info。
- 将具体修改明细（删除多余引号统计/示例、补全首次界定的缩写清单、清理冗余英文注释清单）、新增例外（如有）及最终校验结果写入 result.md，并在最后一行写 DONE。