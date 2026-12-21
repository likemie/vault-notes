# 追问任务：补充新建 3 个边缘候选条目并联动挂接与校验

请根据此前评估报告，继续补充新建以下 **3 个边缘候选条目**，严格遵循各自对应模板与仓库规范（`AGENTS.md`、`GEMINI.md`、`vault-schema.md`、`wiki/templates/CALLOUTS.md`、`lieflat-less-ai-tone`）。注意严守信息守恒：仅使用源文献与库内已有 Argument 真实支持的事实，不凭空编造未核实的履历或数据。

1. **`Knowledge as a Global Public Good`**（或按库内惯例确定最规范英文标题，如 `Global Public Good`）
   - 类型：`concept`（按语义归入合适目录，如 `higher-education` 或 `political-economy-geopolitics`）
   - 模板：`wiki/templates/template-concept.md`
   - 材料依据：结合 `sources/Marginson_2007_JSIE.pdf`（pp. 314–316, 329；引述 Stiglitz, 1999）与库内已有提及该概念的多篇 `Argument_*.md`（如 `Argument_Zhu_Yang_2025_HE.md`、`Argument_Keddie_2020_JEAH.md`、`Argument_Kratsios_2026_OSTP.md` 等）综合建档。

2. **`Marijk van der Wende`**
   - 类型：`person`（`region: netherlands`）
   - 模板：`wiki/templates/template-person.md`
   - 材料依据：`sources/Marginson_2007_JSIE.pdf`（pp. 306, 322–323, 328–329）与库内 `Argument_Boyadjieva_2022_Springer.md` 等真实记录；未核实的出生年份等字段按模板与 lint 规范妥善处理（如实标注或按 `vault-schema.md` 规范填写，勿编造）。

3. **`Highly Cited Researchers`**（HiCi，可在 aliases 中记录 `HiCi` / `高被引科学家`）
   - 类型 / subtype：`fact` / `program`（`region: global`）
   - 模板：`wiki/templates/template-fact-program.md`
   - 材料依据：`sources/Marginson_2007_JSIE.pdf`（pp. 311, 324）及库内其他提及 ISI/HiCi 的 `Argument_*.md`；在概念/项目边界中明确与 `[[Web of Science]]` 及 `[[Academic Ranking of World Universities]]` 的分工关系。

# 联动与验收要求
1. 按 `GEMINI.md` 规范，确保这 3 个新条目均在 `Argument_Marginson_2007_JSIE.md` 正文中被提及并 wikilink，避免孤儿条目；顺带在相关现有条目（如 `Web of Science.md`、`Academic Ranking of World Universities.md`、`Simon Marginson.md` 等）中酌情补链。
2. 禁止修改 `scripts/` 下任何脚本代码。
3. 完成后运行 `.venv/bin/python3 scripts/vault_index.py --standard-workflow`，并确保新创建的 3 个条目及 `Argument_Marginson_2007_JSIE.md` 等受影响文件的 `--all-warnings --writing` 校验均为 0 error、0 warning（如遇 `ACADEMIC_BUZZWORD`、`ACADEMIC_NEGATIVE_CONTRAST`、`ACADEMIC_SELF_REFERENCE`、`PERSON_BORN_MISSING` 等，直接按规范解决）。
4. 在 `result.md` 中清晰列出：
   - 3 个新建条目的路径、类型、核心内容与材料来源（及 `Marijk van der Wende` 出生年份等敏感字段的处理方式）
   - `Argument_Marginson_2007_JSIE.md` 及其他相关条目的挂接/补链清单
   - 索引与 `vault_lint.py` 实测结果
   - 写作审查改写及是否新增例外（若新增列出条目路径与 review ID）
   - 全部完成后最后一行写 `DONE`。