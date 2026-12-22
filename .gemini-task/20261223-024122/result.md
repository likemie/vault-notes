# Ch07_EducationWars.txt 处理结果报告

## 1. 文本类型识别
- **源文件**：`raw/Zhao_2018_TeachersCollegePress/Ch07_EducationWars.txt`（对应 PDF：`books/Zhao_2018_TeachersCollegePress/Ch07_EducationWars.pdf`，页码 pp. 142–160，无内嵌插图）
- **文本类型**：**专著（Monograph）单章**，归属 `Zhao_2018_TeachersCollegePress`（Yong Zhao, 2018, *What Works May Hurt: Side Effects in Education*, Teachers College Press），沿用全书已确立的 `chapter-arguments` 粒度及 `schema/schema-monograph.md` 规范。
- **章节标题**：Chapter 7: *The Futile Quest for Panacea: Wars, Pendulum Swings, and Snake Oil in Education*

## 2. 创建与修改的文件清单

### 新建条目（5 个）
1. `wiki/arguments/books/Zhao_2018_TeachersCollegePress/Argument_Zhao_2018_TeachersCollegePress_Ch07.md`（第 7 章独立论证条目）
2. `wiki/concepts/instruction-pedagogy/Math Wars.md`（新建概念条目）
3. `wiki/concepts/educational-policy-reform/Educational Pendulum Swings.md`（新建概念条目）
4. `wiki/facts/us/National Mathematics Advisory Panel.md`（新建组织类事实条目）
5. `wiki/facts/us/National Council of Teachers of Mathematics.md`（新建组织类事实条目）

### 手动更新条目（7 个）
1. `wiki/arguments/books/Zhao_2018_TeachersCollegePress/Argument_Zhao_2018_TeachersCollegePress.md`（更新全书总览第 7 章导航链接与摘要）
2. `wiki/concepts/educational-policy-reform/Side Effects.md`（补充第 7 章关于教育忽视副作用的四重结构原因、“蛇油时代”困境、WWC 2014 报告盲区及关联索引）
3. `wiki/concepts/instruction-pedagogy/Reading Wars.md`（补充第 7 章从贺拉斯·曼、W. S. Gray、Rudolf Flesch 到 P. David Pearson 及阅读优先后的百年阅读战争周期与关联条目）
4. `wiki/concepts/educational-policy-reform/Implementation Fidelity.md`（补充第 7 章万能方案话语下高保真度要求推卸负向责任并封堵一线教师课堂平衡空间的机制）
5. `wiki/facts/us/What Works Clearinghouse.md`（补充第 7 章关于 WWC 2014 仅报告有效程度而不要求报告副作用的局限评析）
6. `wiki/facts/us/National Reading Panel.md`（补充第 7 章将 NRP 与国家数学顾问委员会并列剖析共识路径与万能方案预设的评析，并在关联网络中增补 `[[National Mathematics Advisory Panel]]`）
7. `wiki/facts/us/National Institute for Direct Instruction.md`（补充第 7 章援引 NIFDI 2017 全域有效宣称与“正确应用”高保真前提的评析）

### 脚本同步更新的文件
- `books/Zhao_2018_TeachersCollegePress/Zhao_2018_TeachersCollegePress.md`（由 `wiki_relations.py sync` 自动更新 `extracted_to` 加入 `[[Argument_Zhao_2018_TeachersCollegePress_Ch07]]`）
- `wiki/index.json`、`wiki/index.md`、`wiki/concepts/index.md`、`wiki/facts/index.md`、`wiki/arguments/index.md`、`wiki/organizations.json`、`wiki/research-map.md`、`citation/external_identities.json`、`citation/citation_external.json`（均由 `vault_index.py` 自动维护）

## 3. 提取与更新的知识对象
- **新建 Concept**：
  - `[[Math Wars]]`（数学战争：涵盖 1960 年代新数学、1990 年代新新数学与 2010 年代共同核心数学三轮周期、参议员伯德与教育部长赖利交锋、NMAP 争议及拉森两百余年钟摆诊断）
  - `[[Educational Pendulum Swings]]`（教育钟摆：涵盖“变革而未改变”循环格局、万能方案情结驱动赢家通吃与反证累积的四重机制、中间路线失灵及走出“蛇油时代”的医学启示）
- **新建 Fact（Organization）**：
  - `[[National Mathematics Advisory Panel]]`（国家数学顾问委员会，NMAP：2006 年布什总统行政令设立、2008 年报告遭 Boaler 批评政府控制成员与合法知识形式）
  - `[[National Council of Teachers of Mathematics]]`（美国全国数学教师委员会，NCTM：1990 年代数学改革推动角色、专家共识组织及主席 Matt Larson 2017 打破钟摆呼吁的制度局限）
- **更新 Concept**：`[[Side Effects]]`、`[[Reading Wars]]`、`[[Implementation Fidelity]]`
- **更新 Fact（Organization）**：`[[What Works Clearinghouse]]`、`[[National Reading Panel]]`、`[[National Institute for Direct Instruction]]`
- **新建 / 更新 Argument**：新建 `[[Argument_Zhao_2018_TeachersCollegePress_Ch07]]`（正文完整 wikilink 全部 4 个新建条目及关联既有条目）；更新全书总览 `[[Argument_Zhao_2018_TeachersCollegePress]]`。

## 4. `scripts/writing_exceptions.json` 新增批准条目
- **无新增**。初轮 `vault_lint.py` 检出的 4 处写作审查 warning（`Argument_Zhao_2018_TeachersCollegePress_Ch07.md` 中 3 处：`而是`、`跃升`、`论文`；`National Council of Teachers of Mathematics.md` 中 1 处：`作者`）均已通过正面精准改写直接消除，未向 `scripts/writing_exceptions.json` 添加任何例外 ID。

## 5. `vault_index.py` 与 `vault_lint.py` 实际输出

### `wiki_relations.py sync` 输出
```text
updated wiki/arguments/books/Zhao_2018_TeachersCollegePress/Argument_Zhao_2018_TeachersCollegePress.md
updated wiki/arguments/books/Zhao_2018_TeachersCollegePress/Argument_Zhao_2018_TeachersCollegePress_Ch07.md
updated wiki/concepts/educational-policy-reform/Educational Pendulum Swings.md
updated wiki/concepts/instruction-pedagogy/Math Wars.md
updated wiki/facts/us/National Council of Teachers of Mathematics.md
updated wiki/facts/us/National Mathematics Advisory Panel.md
updated books/Zhao_2018_TeachersCollegePress/Zhao_2018_TeachersCollegePress.md
Done (incremental): 6 wiki file(s), 1 source file(s) updated.
```

### 最终 `.venv/bin/python3 scripts/vault_index.py` 关键输出
```text
$ python3 scripts/citation_index.py
Journal registry: 185 journals; 0 error(s).
📚 citation-eligible arguments: 450
📖 inherited book chapters: 113
frontmatter files changed: 0
🔎 citation aliases: 900
⚖️ ambiguous groups: 13
外部短引用：扫描 6361 页，收集 12913 条，保留 17970 条身份，生成 17945 条规范引用，其中 8238 条还没有 DOI、ISBN 或篇名。
$ python3 scripts/wiki_linker.py exceptions-clean
📖 book overviews with chapter files: 8
$ python3 scripts/metax_sync.py sync
{'matched': 5, 'collision': 14, 'review': 0}
$ python3 scripts/eef_sync.py sync
studies linked to Arguments: 0
🗺️  research map already current: 概念 2521 · 论证 572 · 事实 1466 · 人物 907 · 理论 367 · 方法 441 · 测量工具 87
✨ concept base fields checked: 2521; changed: 2
🧩 fact base fields checked: 1466; changed: 2
🔎 argument base fields checked: 572; changed: 2
$ python3 scripts/wiki_index.py
Indexes are up to date.
Entries: 6362
```

### 最终 `.venv/bin/python3 scripts/vault_lint.py` 输出摘要
```text
INFO  wiki/arguments/books/Zhao_2018_TeachersCollegePress/Argument_Zhao_2018_TeachersCollegePress_Ch07.md:123–219 [EXTERNAL_CITATION_IDENTITY] (31 info items for external references not yet in vault)

Summary: 0 error(s), 0 warning(s), 31 info item(s).
(Unresolved writing reviews are always listed; 16 other baseline warning/info item(s) hidden. Use --all-warnings to show them.)
```
退出码：`0`（0 error，0 warning，0 未处理写作审查项）。

DONE
