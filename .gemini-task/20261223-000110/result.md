# 任务结果：精简引号、规范缩写首次出现与精简英文注释（Ch06）

- **修改文件**：`wiki/arguments/books/Zhao_2018_TeachersCollegePress/Argument_Zhao_2018_TeachersCollegePress_Ch06.md`
- **保留不变项**：既有全部事实细节、APA 7 引用、`citation/` 外部引用登记状态、Figure 6.1 原始插图嵌入、18 项明细表、Callout 结构与分割线均保持不变。

---

## 1. 去掉的冗余引号清单
全面排查正文、标题、表格与 Callout，仅保留直接引文（如 Sahlberg、Snow、Forster、Domina & Penner 与弗里德曼基金会宗旨原话）以及引文卡中需要标示的特定用语，删去以下 37 处用于强调或包裹普通短语的冗余引号：
- **开篇三联（`[!question]` / `[!claim]` / `[!concept-lens]`）**：`“是否有效”`、`“有效”`、`“双赢”`、`“赢—输”`、`“何时有效”`、`“谁受伤害”`、`“平均有效”`、`“部分人受损”`。
- **理论工具箱与支撑说明（`[!framework-table]` / `[!warrant]-`）**：`“有效与有害同源”`、`“暴跌者”`、`“大涨者”`、`“前三分之一”`、`“交互复杂、性向宽泛、处理动态”`、`“何时有效”`、`“谁受伤害”`。
- **步骤一与步骤二**：`“只招顶尖三分之一”`、`“芬兰只从最拔尖学生中选老师”`、`“什么做法适合什么人”`、`“一种教法通吃所有人”`、`“抽象普通人”`（正文时间轴处）、`“做法与个体的交互作用”`、`“一阵风”`、`“个体在特定教学情境中能否获益的准备状态”`、`“人在具体情境中如何表现（person-in-situation）”`、`“任何可以人为调整的情境条件”`。
- **步骤四（教育券案例与微观分化）**：`“总体平均分”`、`“赢—输”`（2 处）、`“双赢”`（2 处）、`“暴跌者”`（2 处）、`“大涨者”`。
- **核心发现与核心数据（`[!finding-cards]` / `[!stat-cards]-`）**：`“只招前三分之一毕业生”`、`“赢—输”`、`“谁受伤害”`、`“暴跌者”`、`“大涨者”`。

---

## 2. 规范后的英文缩写首次出现格式（`中文（英文全称，缩写）`）
全面排查全篇出现的所有英文缩写，确保每个缩写首次出现时均严格采用 `中文（英文全称，缩写）` 格式，后续再单独使用缩写：
1. **`ATI`**（首次出现于 `[!claim]`）：`能力倾向—处理交互作用（Aptitude-Treatment Interaction，ATI）`，并删去步骤二导语中重复出现的 `（ATI）`。
2. **`GPA`**（首次出现于 `[!sample-panel]-`）：由 `高中平均绩点（GPA）` 规范为 `高中平均绩点（Grade Point Average，GPA）`，后文步骤一再直接使用 `GPA`。
3. **`PISA`**（首次出现于步骤一 `[!contrast-table]`）：由 `[[PISA]]领先国家` 规范为 `[[PISA|国际学生评估项目]]（Programme for International Student Assessment，PISA）领先国家`。
4. **`SD`**（首次出现于步骤四 `[!case]`）：在 `[!logic-map]-` 流程图中改为中文 `暴跌者(>1.5个标准差) 与 大涨者(>2个标准差)`，避免未界定先抛缩写；在步骤四正文首次出现时写作 `标准差（Standard Deviation，SD）`，后文 `[!stat-cards]-` 再使用 `−1.5 SD vs. +2 SD`。
5. **`K–12` 与 `DC`**：将仅出现一次且无需使用缩写的 `美国中小学（K–12）` 直接写作 `美国中小学`，并将 18 项明细表中的 `华盛顿特区（Washington, DC）` 精简为 `华盛顿特区`，消除未界定的零星缩写。

---

## 3. 删去的多余英文括号注释
仅保留专业术语、较难直译的专有概念（如 `person-in-situation`、`tankers`、`leapers`）、首次出现的缩写全称以及必要的学者/机构/书刊原名，删去以下多余英文注释：
- **日常词汇与直白概念**：删去 `**都市传说（urban legend）**` 中的 `（urban legend）`、`**个体差异（individual variability）**` 中的 `（individual variability）`、以及 `美国中小学（K–12）` 中的 `（K–12）`。
- **18 项随机研究明细表（`[!ref-table]`）**：删去全部 18 行中多余的美国地名英文括号注释（`（Louisiana）`、`（New York）`、`（Washington, DC）`、`（Dayton）`、`（Charlotte）`、`（Milwaukee）`、`（Toledo）`）及效应归类英文括号注释（`（Negative）`、`（Positive for Some）`、`（No）`、`（Positive for All）`）。
- **重复出现的人名/缩写英文注释**：删去步骤二重复的 `（ATI）` 与 `（Richard Snow）`，以及步骤四家长自选择表格中重复的 `（Joshua Cowen）`。

---

## 4. Lint 结果与例外 ID 说明
- **执行命令**：`.venv/bin/python3 scripts/vault_index.py && .venv/bin/python3 scripts/vault_lint.py`
- **执行结果**：退出码 `0`，`Summary: 0 error(s), 0 warning(s), 0 info item(s).`，未决写作审查项 `0`。
- **是否新增 `scripts/writing_exceptions.json` 例外 ID**：**否（0 个）**，且未修改 `scripts/` 下任何脚本代码。

DONE
