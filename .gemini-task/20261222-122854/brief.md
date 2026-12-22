# 追问任务：新建 3 个 wiki 条目并建立双链验证

用户指令：
> 新建Reactivity of Public Measures；Temporalization of Rankings；Julian Hamann

## 执行要求
1. **严格按对应模板与规范新建以下 3 个条目**（先读 `vault-schema.md`、`wiki/templates/TEMPLATE-SPEC.md`、`wiki/templates/CALLOUTS.md`、`wiki/templates/template-concept.md`、`wiki/templates/template-person.md`，不抄模板注释或占位说明）：
   - **Concept**：`Reactivity of Public Measures`（放置于最匹配的域目录，如 `wiki/concepts/sociology-of-education/` 或 `wiki/concepts/higher-education/`，请先核查现有同类概念目录）
   - **Concept**：`Temporalization of Rankings`（放置于 `wiki/concepts/higher-education/` 或最匹配的域目录）
   - **Person**：`Julian Hamann`（德国学者，核查 `wiki/persons/` 子目录命名，应为 `wiki/persons/germany/Julian Hamann.md`）
2. **证据忠实于原文**：所有信息、代表作、页码与引文严格基于 `sources/Hamann_2023_HE.pdf` 及库内已有相关条目/Argument（如需引用库内既有研究先查 `wiki/index.json` 核实，不编造事实或文献信息）。
3. **杜绝孤立条目（双向关联）**：
   - 在 `wiki/arguments/journal-articles/Higher Education/Argument_Hamann_2023_HE.md` 正文相应位置自然提及并添加 `[[Reactivity of Public Measures]]`、`[[Temporalization of Rankings]]` 的 wikilink；
   - 在 `Argument_Hamann_2023_HE.md` 的 YAML `authors` 中按规范将 `"Hamann, J."` 改为 `"[[Julian Hamann|Hamann, J.]]"`（如有疑问请先核查 `TEMPLATE-SPEC.md` 与 `vault_lint.py` 规则），并视情况在正文/局限或相关条目中合理链接 `[[Julian Hamann]]`。
   - 同步在新建条目内部建立与 `[[Global Universities Rankings]]`、`[[Discursive Resilience]]`、`[[Commensuration]]`、`[[Wendy Espeland]]` 等既有条目的实质性关联（符合 `entry-map` 与 `evidence-grid-a` 规则）。
4. **写作规范**：
   - 遵循 `AGENTS.md`、`GEMINI.md` 与 `lieflat-less-ai-tone`：直白简短的判断句标题、无自我说明性文字（论文、本文、原文、作者指出等）、无 `——` 破折号、减少多余引号、缩写首次出现写 `中文名（英文全称，缩写）`、外文学者姓名不汉化、APA 7 格式。
   - **严禁修改 `scripts/` 下的任何脚本代码**。
5. **验证与交付**：
   - 完成后运行正常的增量 `.venv/bin/python3 scripts/vault_index.py` → `.venv/bin/python3 scripts/vault_lint.py`（及定向 `--path` 复核新建 3 文件与 `Argument_Hamann_2023_HE.md`），确保退出码均为 `0` 且无未解决的 ERROR / WARN / INFO。
   - 将新建/更新文件路径清单、每个新条目的结构与核心内容摘要、双链落点、索引与 lint 运行结果及写作审查结果（是否新增例外）写入任务目录 `result.md`，最后一行写 `DONE`。