# 追问任务：新建 3 个核心候选条目并同步挂接与校验

请根据上一轮评估报告，正式新建以下 **3 个核心候选条目**，严格遵循各自对应模板与仓库规范（`AGENTS.md`、`GEMINI.md`、`vault-schema.md`、`wiki/templates/CALLOUTS.md`、`lieflat-less-ai-tone`）：

1. **`Berlin Principles on Ranking of Higher Education Institutions`**
   - 类型 / subtype：`fact` / `policy`（`region: global`）
   - 模板：`wiki/templates/template-fact-policy.md`
   - 材料依据：`sources/Marginson_2007_JSIE.pdf`（p. 322，及 `UNESCO/IHEP, 2006`）与库内 `Argument_Jöns_Hoyler_2013_Geoforum.md` 中关于《柏林原则》的论述（严禁凭空编造未核实的细则条文）。

2. **`Vertical and Horizontal Differentiation in Higher Education`**
   - 类型：`concept`（分类目录：`higher-education`）
   - 模板：`wiki/templates/template-concept.md`
   - 材料依据：`sources/Marginson_2007_JSIE.pdf`（pp. 306, 309, 314, 320, 324–326）；在概念界定中明确与社会学视角 `[[Horizontal Stratification in Higher Education]]` 的区分。

3. **`European Typology of Higher Education Institutions`**
   - 类型 / subtype：`fact` / `program`（`region: eu`）
   - 模板：`wiki/templates/template-fact-program.md`
   - 材料依据：`sources/Marginson_2007_JSIE.pdf`（pp. 324–325，含 `European Commission, 2003`、`van Vught et al., 2005`、`Sapp & McCormick, 2006`）及库内 `Argument_Marginson_2014_EJE.md`、`Argument_Ryttberg_Geschwind_2021_TEM.md` 中相关论述。

# 联动与验收要求
1. 按 `GEMINI.md` 规范，确保这 3 个新条目均在 `Argument_Marginson_2007_JSIE.md` 正文中被提及并 wikilink，避免孤儿条目；顺带核查并同步在相关现有条目（如 `International Rankings Expert Group.md`、`Carnegie Classification of Institutions of Higher Education.md`、`U-Multirank.md`、`Global Universities Rankings.md`）中补链（如合适）。
2. 禁止修改 `scripts/` 下任何脚本代码。
3. 完成后运行常规增量 `.venv/bin/python3 scripts/vault_index.py --standard-workflow`（或 `vault_index.py` + `vault_lint.py`），并确保新创建 3 个条目与 `Argument_Marginson_2007_JSIE.md` 的 `--all-warnings --writing` 检查均为 0 error、0 warning（若有 `ACADEMIC_BUZZWORD`、`ACADEMIC_NEGATIVE_CONTRAST`、`ACADEMIC_SELF_REFERENCE` 等，直接改写解决）。
4. 在 `result.md` 中清晰列出：
   - 3 个新建条目的路径、类型、核心内容与材料来源
   - `Argument_Marginson_2007_JSIE.md` 及其他相关条目的挂接/补链清单
   - 索引与 `vault_lint.py` 实测结果
   - 写作审查改写及是否新增例外（若新增列出条目路径与 review ID）
   - 全部完成后最后一行写 `DONE`。