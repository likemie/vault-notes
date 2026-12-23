大段裸文本应该用callout包裹起来；如缺乏合适的callout可自行设计。阅读callouts.md，优化一下各部份的callout设计，根据关键词，匹配最适合的callout。

具体执行要求：
- 先阅读 `callouts.md`，对照其中已定义的各类 callout 语义与使用规范。
- 检查 `wiki/arguments/books/Zhao_2018_TeachersCollegePress/Argument_Zhao_2018_TeachersCollegePress_Ch07.md` 及本轮创建/更新的关联条目（`Math Wars.md`、`Educational Pendulum Swings.md`、`National Mathematics Advisory Panel.md`、`National Council of Teachers of Mathematics.md` 等）：
  1. 将所有大段裸文本用最契合内容的 callout 包裹起来；如 `callouts.md` 中确实缺乏合适的 callout 类型，可自行设计合理、语义清晰的 callout。
  2. 根据各部分内容的关键词和逻辑功能，逐一优化现有 callout 的匹配度（提升阅读层次与视觉清晰度）。
  3. 保持此前已完成的全部规范成果（无自指元叙述、直白短句标题、意译、精简不必要引号、缩写首次界定 `中文名（英文全称，缩写）`、精简冗余英文注释、APA 7th 格式）。
- 严格遵守 AGENTS.md、GEMINI.md、vault-schema.md，**绝对禁止修改 scripts/ 下的任何脚本代码**。
- 完成后运行正常的增量 `vault_index.py` → `vault_lint.py` 工作流，确保 0 error、0 warning、0 info。
- 将各文件 callout 优化与调整清单、新增例外（如有）及最终校验结果写入 result.md，并在最后一行写 DONE。