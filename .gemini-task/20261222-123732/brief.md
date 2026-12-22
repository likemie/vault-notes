# 追问任务：新建 3 个 wiki 条目并建立双链验证

用户指令：
> 新建 Leopold Ringel；Phil Baty；Elsevier

## 执行要求
1. **严格按对应模板与规范新建以下 3 个条目**（对照 `vault-schema.md`、`wiki/templates/TEMPLATE-SPEC.md`、`wiki/templates/CALLOUTS.md`、`wiki/templates/template-person.md`、`wiki/templates/template-fact-organization.md`，不抄模板注释或占位说明）：
   - **Person**：`Leopold Ringel`（德国学者，先查 `wiki/persons/` 子目录，应为 `wiki/persons/germany/Leopold Ringel.md`）
   - **Person**：`Phil Baty`（英国《泰晤士高等教育》首席知识官，先查 `wiki/persons/` 子目录，应为 `wiki/persons/uk/Phil Baty.md`）
   - **Fact (organization)**：`Elsevier`（爱思唯尔，荷兰出版与数据分析巨头，先查 `wiki/facts/` 子目录命名，如 `wiki/facts/netherlands/Elsevier.md` 或 `wiki/facts/global/Elsevier.md`，与库内 `Scopus` 核对保持一致并避免重复）
2. **证据忠实与准确**：
   - 紧扣 `sources/Hamann_2023_HE.pdf` 中关于三者的全部信息与引文（如 Ringel 的排名组织社会学与历史社会学谱系；Baty 的 2009 独立发榜咨询、2010《排名忏悔》、2013 对话宣言、2018 DataPoints 与 2016 MENAUS 峰会 Twitter 互动；Elsevier 为 THE 提供底层数据及排名指南免责声明与“排名不会消失”表述），并结合库内已有相关条目（如 `[[Scopus]]`、`[[Times Higher Education World University Rankings]]`、`[[Discursive Resilience]]`、`[[Julian Hamann]]` 等）建立准确关联。
   - **严禁编造事实、日期、头衔或数据**；外部公开背景仅在确切核实时写入，不确定处留白或写实，不强凑传记细节。
3. **杜绝孤立条目（双向关联）**：
   - 在 `wiki/arguments/journal-articles/Higher Education/Argument_Hamann_2023_HE.md` 的 YAML `authors` 中按规范将 `"Ringel, L."` 更新为 `"[[Leopold Ringel|Ringel, L.]]"`；
   - 在 `Argument_Hamann_2023_HE.md` 正文自然提及并添加 `[[Leopold Ringel]]`、`[[Phil Baty]]`、`[[Elsevier]]` 的双链（无孤立条目）。
   - 同时检查 `wiki/facts/uk/Times Higher Education World University Rankings.md` 与 `wiki/persons/germany/Julian Hamann.md` 若适合互链可顺带补链（如合作者关系等，保持最小改动）。
4. **写作规范**：
   - 遵循 `AGENTS.md`、`GEMINI.md` 与 `lieflat-less-ai-tone`：直白简短的判断句标题、无自我说明性文字（论文、本文、原文、作者指出等）、无 `——` 破折号、减少多余引号、缩写首次出现写 `中文名（英文全称，缩写）`、外文学者姓名不汉化、APA 7 格式。
   - **严禁修改 `scripts/` 下的任何脚本代码**。
5. **验证与交付**：
   - 完成后运行正常的增量 `.venv/bin/python3 scripts/vault_index.py` → `.venv/bin/python3 scripts/vault_lint.py`（及定向 `--path` 复核本次新增与改动文件），确保退出码均为 `0` 且无未解决的 ERROR / WARN / INFO。
   - 将新建/更新文件路径清单、每个新条目的结构与核心内容摘要、双链落点、索引与 lint 运行结果及写作审查结果（是否新增例外）写入任务目录 `result.md`，最后一行写 `DONE`。