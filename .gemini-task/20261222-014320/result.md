# 处理报告：`s10734-022-00990-x.pdf`

## 1. 识别出的文本类型与文献基本信息

- **原始文件路径**：`raw/教育研究任务/s10734-022-00990-x.pdf`（已按规范通过 `source_record.py article` 移动并归档为 `sources/Hamann_2023_HE.pdf`）
- **文本类型**：同行评审期刊论文（探索性概念建构与公共话语分析论文，非系统抽样实证研究，不强制新增 Method 案例）
- **标题**：The discursive resilience of university rankings
- **作者**：Julian Hamann（Humboldt-Universität zu Berlin）、Leopold Ringel（Bielefeld University）
- **年份**：2023（Accepted: 22 December 2022；Published online: 12 January 2023）
- **期刊 / 来源**：*Higher Education*, 86, 845–863（`citation/journals.json` 注册代码：`HE`）
- **DOI**：`https://doi.org/10.1007/s10734-022-00990-x`
- **APA 7 完整引用**：`Hamann, J., & Ringel, L. (2023). The discursive resilience of university rankings. Higher Education, 86, 845–863. https://doi.org/10.1007/s10734-022-00990-x`
- **图表核查**：全文 19 页，含 0 张 Figure、0 张 Table，无需 `--with-figures` 占位。

## 2. 新建与更新的文件路径清单

### 新建文件
1. **Argument**：`wiki/arguments/journal-articles/Higher Education/Argument_Hamann_2023_HE.md`
2. **Concept**：`wiki/concepts/higher-education/Discursive Resilience.md`（已在 `Argument_Hamann_2023_HE.md` 正文核心主张、理论工具箱、论证步骤三与核心发现中多次提及并建立双链，无孤立条目）
3. **Source Record 与本地 PDF**：
   - `sources/Hamann_2023_HE.md`（由 `source_record.py article` 创建并经 `source_record.py finalize --rename` 回填完整 APA 7 引用）
   - `sources/Hamann_2023_HE.pdf`

### 更新的既有 Wiki 条目
1. `wiki/concepts/higher-education/Global Universities Rankings.md` — 新增命题七（话语韧性与批评者收编）、补充“所有命题归纳”行、在 `[!entry-map]` 概念区补充 `[[Discursive Resilience]]` 关联，并在相关研究索引追加 `Argument_Hamann_2023_HE`。
2. `wiki/concepts/sociology-of-education/Commensuration.md` — 在 `[!dev-timeline]` 按时间位置补充 2023 年大学排名通约批评的话语吸收节点，并在相关研究索引追加 `Argument_Hamann_2023_HE`。
3. `wiki/facts/global/International Rankings Expert Group.md` — 在 `[!debates]` 补充 Leiter (2013) 对 IREG 替 QS 审计透明度的质疑及 IREG 会议作为批评者收编公共平台的独立争议轴，在 `[!entry-map]` 补充 `[[Discursive Resilience]]` 关联，并在相关研究索引追加 `Argument_Hamann_2023_HE`。

### 同步更新的例外与索引文件
- `scripts/writing_exceptions.json`（仅替换仓库既有失效例外 ID，详见第 4 节；未修改 `scripts/` 下任何脚本代码）
- 由 `vault_index.py` 自动刷新的 `wiki/index.json`、`wiki/index.md`、`citation/` 等派生索引文件

## 3. `vault_index.py` 与 `vault_lint.py` 实际运行记录

1. **Source Record 生成与回填**：
   - 命令：
     ```bash
     .venv/bin/python3 scripts/source_record.py article --file "raw/教育研究任务/s10734-022-00990-x.pdf" --record-name Hamann_2023_HE --journal "Higher Education"
     .venv/bin/python3 scripts/source_record.py finalize --argument "wiki/arguments/journal-articles/Higher Education/Argument_Hamann_2023_HE.md" --rename
     ```
   - 退出码：`0`
   - 输出摘要：成功迁移 PDF 至 `sources/Hamann_2023_HE.pdf`，创建并回填 `sources/Hamann_2023_HE.md`。

2. **基础索引（最终运行）**：
   - 命令：`.venv/bin/python3 scripts/vault_index.py`
   - 退出码：`0`
   - 输出摘要：`Journal registry: 185 journals; 0 error(s)`；`citation-eligible arguments: 450`；`auto-link: 3 APA citation(s) linked in 1 file(s)`（自动为 `Argument_Hamann_2023_HE.md` 补全 3 处库内 APA 引用链接）；`Indexes are up to date. Entries: 6337`。

3. **增量 Lint 检查（最终运行）**：
   - 命令：`.venv/bin/python3 scripts/vault_lint.py`
   - 退出码：`0`
   - 输出摘要：`Summary: 0 error(s), 0 warning(s), 0 info item(s).`

4. **本次涉及全部 6 个文件定向复核**：
   - 命令：
     ```bash
     .venv/bin/python3 scripts/vault_lint.py \
       --path "wiki/arguments/journal-articles/Higher Education/Argument_Hamann_2023_HE.md" \
       --path "wiki/concepts/higher-education/Discursive Resilience.md" \
       --path "wiki/concepts/higher-education/Global Universities Rankings.md" \
       --path "wiki/concepts/sociology-of-education/Commensuration.md" \
       --path "wiki/facts/global/International Rankings Expert Group.md" \
       --path "sources/Hamann_2023_HE.md"
     ```
   - 退出码：`0`
   - 输出摘要：`Summary: 0 error(s), 0 warning(s), 0 info item(s).`

## 4. 写作审查结果

### 本次新建与更新条目的触发项与改写
在初版定向审查中，`wiki/arguments/journal-articles/Higher Education/Argument_Hamann_2023_HE.md` 触发 3 项写作审查警告，其余 5 个文件均为 0 触发；全部 3 项均通过精准改写消除，**未为本次新建或更新的任何条目新增 `scripts/writing_exceptions.json` 例外**：
1. `[ACADEMIC_BUZZWORD]`（命中：`统合`，原审查 ID `20a20f593c51bc5a`）：理论工具箱中“统合防御性回应、自信式回应与批评者收编三层机制”改写为“涵盖防御性回应、自信式回应与批评者收编三层机制”。
2. `[ACADEMIC_BUZZWORD]`（命中：`闭环`，原审查 ID `07dd35006deeb2b6`）：论证步骤三中“通过展示与学界的紧密联系完成合法化闭环”改写为“通过展示与学界的紧密联系巩固自身合法性”。
3. `[ACADEMIC_SELF_REFERENCE]`（命中：`作者`，原审查 ID `fb1937f89e5de34b`）：关键引用译文中“与排名制作者展开互动”改写为“与排名编制机构展开互动”，既消除字面触发也更贴合英文原文 *producers of rankings*。

### `scripts/writing_exceptions.json` 变动说明
- **本次新建/更新条目新增例外**：无。
- **仓库既有失效例外修复**：运行全库增量 `vault_lint.py` 时，检测到仓库已有记录 `wiki/arguments/journal-articles/Educational Research (China)/Argument_Ding_Gu_2026_EDR.md` 的历史例外 ID `421a5e18c5f0c27c` 报 `ACADEMIC_REVIEW_STALE`（ERROR），移除后该行（第 308 行）重新触发 `[ACADEMIC_SELF_REFERENCE]`（命中 `OpenAlex 作者或作品数据库` 中的“作者”，新 ID `4f1bfe32b6bf3dfd`）。经核查该处“作者”为 OpenAlex 数据库实名组成部分（authors/works database），并非自我说明性主语，因此删除失效 ID `421a5e18c5f0c27c` 并替换为经核查的新 ID `4f1bfe32b6bf3dfd`：
  - 条目路径：`wiki/arguments/journal-articles/Educational Research (China)/Argument_Ding_Gu_2026_EDR.md`
  - 变更：删除失效 ID `421a5e18c5f0c27c`，写入新 ID `4f1bfe32b6bf3dfd`

DONE
