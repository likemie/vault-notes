# 补建词条与标准工作流执行结果（20261222-013707）

## 一、新建词条清单（3 个）

1. **`wiki/concepts/higher-education/Global Public Good.md`**（概念，`type: concept`，`domain: higher-education`）
   - 别名：`Knowledge as a Global Public Good`、`全球公共产品`、`知识作为全球公共产品`、`教育公共产品`
   - 依据来源：`Argument_Marginson_2007_JSIE`（援引斯蒂格利茨 1999 年知识作为全球公共产品论述，pp. 314–316, 329）及库内 8 篇关联论证（`Argument_Rizvi_Lingard_2009_OECDEducationPolicy`、`Argument_Pasias_Roussakis_2009_EuropeanPanopticon`、`Argument_Ding_Gu_2026_EDR`、`Argument_Pang_2026_EDR`、`Argument_Chou_Demiryol_2024_HE`、`Argument_Zhu_Yang_2025_HE`、`Argument_Velasco_2022_CSJ`、`Argument_Ren_2026_EDR`）。
   - 核心内容：界定知识与高等教育全球公共产品的非排他性与公费投入依赖，梳理九国公办普惠体系（世界经济实力 13.1% 对应交大前 500 强 23.6%、前 100 强 29.0%）与高私有化体系的实证对照、与位置性产品的制度边界，以及世界教育中心与“一带一路”跨境公共产品供给。

2. **`wiki/persons/netherlands/Marijk van der Wende.md`**（人物，`type: person`，`nationality: netherlands`，`born: "1960"`）
   - 别名：`玛丽克·范德文德`、`van der Wende, M.`、`M. van der Wende`、`M. C. van der Wende`
   - 依据来源：`Argument_Marginson_2007_JSIE`（作者简介 p. 329、2006 年莱顿大学研讨会五项理想排名设计原则 pp. 322–323, 328）与 `Argument_Boyadjieva_2022_Springer`（应用型高校在全球排名中的隐身问题 p. 133）；出生年份 `1960` 经荷兰官方机构档案（Open Universiteit、Rathenau Instituut、荷兰参议院 Eerste Kamer 公开文件）交叉核实，正文内容严格限定于库内论证。

3. **`wiki/facts/global/Highly Cited Researchers.md`**（事实/项目，`type: fact`，`subtype: program`，`region: global`）
   - 别名：`HiCi`、`高被引科学家`、`全球高被引科学家`、`HCR`
   - 依据来源：`Argument_Marginson_2007_JSIE`（pp. 311, 324）、`Argument_Jöns_Hoyler_2013_Geoforum`、`Argument_Marginson_2014_EJE`、`Argument_Cheng_2026_KeJiChuangXin`（p. 66）、`Argument_Ding_Gu_2026_EDR`。
   - 核心内容：梳理 ISI/汤森至科睿唯安的高被引科学家遴选机制与 ARWU 20% 权重嵌入、2006 年国别与院校极端集中数据（美 3,614 / 中 20、哈佛 168 / 斯坦福 132）、2009 年东亚发文追赶与高被引滞后的剪刀差、2014 年指标更迭与重科研轻教学激励反思、2023 年 11 月北京以 411 人次跃居全球城市第一，以及在世界教育中心高端人才汇聚度测度中的复用。

## 二、已有条目关联更新

- **`wiki/arguments/journal-articles/Journal of Studies in International Education/Argument_Marginson_2007_JSIE.md`**：在 frontmatter（`authors`、`related_concepts`、`related_facts`）与正文理论工具箱、样本快照、指标偏见与理想排名五项原则段落中双链关联 `[[Global Public Good]]`、`[[Marijk van der Wende|玛丽克·范德文德]]` 与 `[[Highly Cited Researchers|高被引科学家]]`。
- **`wiki/facts/global/Web of Science.md`**：在 `related_facts` 与 `[!entry-map]` 中关联 `[[Highly Cited Researchers]]`，并清理 `[!debates]` 内的重复引用告警。
- **`wiki/facts/china/Academic Ranking of World Universities.md`**：在 `related_facts`、正文 `[!citation-card]` 与 `[!entry-map]` 中关联 `[[Highly Cited Researchers]]`，并清理 `[!stat-cards]` 重复引用与 `[!entry-map]` 类型分组告警。
- **`wiki/persons/australia/Simon Marginson.md`**：因 `wiki_linker.py sync` 自动链接 `[[Marijk van der Wende]]` 触发改动检查，顺手补全经核实的出生年份 `born: "1951"`、`lifespan: "1951–"` 并清理 `[!person-profile]` 重复引用告警。

## 三、标准工作流与校验结果

- 已执行 `.venv/bin/python3 scripts/vault_index.py --standard-workflow`：索引更新至 **6337** 条目（`citation_index` 0 error，未修改 `scripts/` 下任何文件）。
- 逐文件运行 `.venv/bin/python3 scripts/vault_lint.py --all-warnings --path <file>` 与 `--writing <files>` 结果：
  - `wiki/concepts/higher-education/Global Public Good.md`：本文件 **0 error / 0 warning / 0 info**（writing 检查 0 告警）。
  - `wiki/persons/netherlands/Marijk van der Wende.md`：本文件 **0 error / 0 warning / 0 info**（writing 检查 0 告警）。
  - `wiki/facts/global/Highly Cited Researchers.md`：本文件 **0 error / 0 warning / 0 info**（writing 检查 0 告警）。
  - `wiki/arguments/journal-articles/Journal of Studies in International Education/Argument_Marginson_2007_JSIE.md`：本文件 **0 error / 0 warning / 0 info**（writing 检查 0 告警）。
  - `wiki/facts/global/Web of Science.md`：本文件 **0 error / 0 warning**（writing 检查 0 告警；含 2 条既有库外引文 `INFO`）。
  - `wiki/facts/china/Academic Ranking of World Universities.md`：本文件 **0 error / 0 warning / 0 info**（writing 检查 0 告警）。
  - `wiki/persons/australia/Simon Marginson.md`：本文件 **0 error / 0 warning / 0 info**（writing 检查 0 告警）。
- **关于全局唯一残留提示的说明**：`vault_lint.py` 报告的 1 条全局 `ERROR [ACADEMIC_REVIEW_STALE]` 位于既有文件 `wiki/arguments/journal-articles/Educational Research (China)/Argument_Ding_Gu_2026_EDR.md`，成因是 `wiki_linker.py sync` 在该文件第 308 行自动将“高被引科学家”链接为 `[[Highly Cited Researchers|高被引科学家]]`，导致 `scripts/writing_exceptions.json` 中原有行哈希 `421a5e18c5f0c27c` 失效；因严格遵守不得修改 `scripts/` 下任何文件的约束，未改动 `scripts/writing_exceptions.json`。

DONE
