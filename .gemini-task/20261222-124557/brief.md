# 追问任务：将挖掘报告中“暂缓或并入现有页”的有用信息补充至既有条目

用户指令：
> 补充 其他 有用的 三、

（即此前回复中 **“三、建议暂缓或并入现有页的对象”** 里，原文支撑明确、确有价值但无需独立建页的内容，请合并补充进对应的既有 wiki 条目中；注意 `Elsevier` 已新建，无需重复处理。）

## 执行要求
先逐一读取目标既有条目检查现有内容（**严格避免重复写入**已有信息），再结合 `sources/Hamann_2023_HE.pdf` 补充以下确有价值且不冗余的内容：
1. **`Auditability`（Free et al., 2009，MBA 排名外部审计与可审计性）** → 查 `wiki/index.json` 定位 `Audit Cultures.md`，补充审计权威如何为排名底层计算背书（pp. 846–847）及 `Argument_Hamann_2023_HE` 关联。
2. **`Academic Heteronomy`（学术他律，pp. 849–850）** → 查 `wiki/index.json` 定位 `Academic Freedom.md`，在合适位置简明补充大学排名如何将外部等级逻辑强加于教学科研并侵蚀专业自主（引用 Münch, 2013；Shore & Wright, 2015；Hallonsten, 2021；Hamann & Schmidt-Wellenburg, 2020 等原文依据）及 `Argument_Hamann_2023_HE` 关联。
3. **`Scholastic Point of View`（经院立场，Bourdieu, 1990, p. 860）** → 检查 `Pierre Bourdieu.md` 与 `Reflexivity.md`，如已有足够表述则不重复堆砌，仅在确有缺口处补充简短精准说明。
4. **`Robert Morse`（USNWR 首席数据策略官，pp. 853–854, 858）** → 检查 `US News and World Report.md`，仅补入原文中尚未覆盖的关键细节（例如 *The Chronicle of Higher Education* 对其技术专家人设与年度报告语调的刻画、2009 问责运动论等，避免与现有句子重复）。
5. **`Ben Sowter`（QS 研究主管，pp. 852–854）** → 检查 `Quacquarelli Symonds.md`，仅补入尚未覆盖的关键细节（如有）。
6. **`THE World Academic Summit` / `MENAUS`（pp. 856–858）** → 检查 `Times Higher Education World University Rankings.md`，仅补入尚未覆盖的关键细节（如 THE 世界学术峰会作为建设性反馈社交平台、MENAUS 与阿联酋大学合办背景等，避免重复）。
7. **其他确实有用且原文支撑清晰的项**（如 `University Wankings` / `@Uwankings` 公共批判放大器角色、`HEPI`、`Model Cases` 跨领域外推警示等）：如已有合适既有页承载且不造成冗余，可酌情做一句精炼补充；无合适落点或已充分覆盖的直接跳过并说明。

## 约束与验证
- **只补充既有条目，不新建独立页面**，不修改 `scripts/` 下任何脚本代码。
- 严格遵循 `AGENTS.md`、`GEMINI.md`、`lieflat-less-ai-tone`、`TEMPLATE-SPEC.md` 与 `CALLOUTS.md`：无 `——` 破折号、减少多余引号、无自我说明性文字、缩写首次出现写 `中文名（英文全称，缩写）`、外文学者姓名不汉化、APA 7 格式、同一 callout 内不重复同页码引用、`相关研究索引` 单条一句且不超过 150 可见字符。
- 完成后运行正常的增量 `.venv/bin/python3 scripts/vault_index.py` → `.venv/bin/python3 scripts/vault_lint.py`（及定向 `--path` 复核本次修改的所有文件），确保退出码均为 `0` 且无未解决的 ERROR / WARN / INFO。
- 将实际补充了哪些条目与具体内容、跳过了哪些（及原因）、索引与 lint 运行结果及写作审查结果（是否新增例外）写入任务目录 `result.md`，最后一行写 `DONE`。