# 任务：通读原文，挖掘值得新建且信息充足的候选条目

用户指令：
> 阅读原文， 挖掘一下 该文本是否还有其他有值得记录且有足够信息的条目

## 背景
当前已处理的文献为 `sources/Hamann_2023_HE.pdf`（Hamann, J., & Ringel, L., 2023, *The discursive resilience of university rankings*, *Higher Education*, 86, 845–863），对应论证页为 `wiki/arguments/journal-articles/Higher Education/Argument_Hamann_2023_HE.md`。

## 执行要求
1. **通读原文** `sources/Hamann_2023_HE.pdf`，结合 `wiki/index.json` 查重，盘点文中涉及的**所有概念（Concept）、理论（Theory）、方法（Method）、人物（Person）、事实/机构/平台/会议（Fact）**。
2. **筛选值得记录且信息充足的候选项**：
   - 严格区分“库内已存在”与“库内尚无”。
   - 对于库内尚无的候选对象，评估原文提供的信息量是否足够支撑独立建页（还是仅在现有条目中顺带提及即可）。
   - 只列出真正有学术价值、原文支撑充分的候选条目（说明类型、英文建议名、中文名、原文核心信息/出处页码、建页理由及与现有条目的关系）。
   - 若某对象信息略单薄但值得留意，可单列“信息暂不足/可暂缓或并入现有页”清单。
3. **本任务只做调研与推荐，不要擅自新建或修改任何 wiki 条目或脚本**（也严禁修改 `scripts/` 下任何代码）。
4. 将完整清单与分析写入任务目录的 `result.md`，最后一行写 `DONE`。