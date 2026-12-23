# Batch 5/17 关联更新完成报告

- **任务目录**：`output/related-updates/Argument_Zhao_2018_TeachersCollegePress_Ch07-ab77fd36`
- **触发源**：`wiki/arguments/books/Zhao_2018_TeachersCollegePress/Argument_Zhao_2018_TeachersCollegePress_Ch07.md`（原书 Ch07 *Education Wars*，pp. 142–160）
- **批次进度**：第 5/17 批已通过 `related_update.py accept` 验收，按要求立即停止，未拉取或开始第 6/17 批。

## 1. 本批条目判定（5/5）

| 序号 | 条目路径 | 判定 | 说明 |
| --- | --- | --- | --- |
| 1 | `wiki/concepts/higher-education/Engineering Education.md` | 不变 | Ch07（p. 144）仅顺带提及法案资助 K–12 数学、科学与工程教育，无实质讨论或新增证据；现有条目结构完整，符合 `template-concept.md`。 |
| 2 | `wiki/concepts/instruction-pedagogy/Rote Learning.md` | 不变 | Ch07（pp. 145–146）仅在两百年数学教育钟摆中简述 `rote memorization` / 死记硬背一极，无超出既有条目（已整合 Ch05）的新理论或实证内容；符合 `template-concept.md`。 |
| 3 | `wiki/concepts/educational-philosophy/Philosophical Aesthetics.md` | 不变 | Ch07（p. 146）中“全美学校”（原文 `"in all the schools"`）被误切为 `全[[Philosophical Aesthetics|美学]]校`，属词中拆字误链；条目本身符合模板，无需修改。 |
| 4 | `wiki/concepts/educational-philosophy/Decodification.md` | 不变 | Ch07（p. 147 / `[!tension]`）中的“拼合解码”指自然拼读的字母-音素解码（phonics decoding），而非 Paulo Freire 批判教育学中的 `Decodification`（文化圈对话拆解），属同名异义误链；条目本身符合模板，无需修改。 |
| 5 | `wiki/concepts/curriculum/Knowledge-that and Know-how-to.md` | 不变 | Ch07（p. 143 / `[!tension]`）中的“只知其然、不知其所以然”为日常汉语习语，并非 Gilbert Ryle (1946) 的 `Knowledge-that and Know-how-to` 认识论区分，属普通词误配专业概念；条目本身符合模板，无需修改。 |

## 2. 新登记的链接例外（`--record-only`，未修改 Ch07 正文）

已通过 `.venv/bin/python3 scripts/wiki_linker.py exclude ... --record-only` 将以下 3 条误链登记至 `scripts/link_exceptions.json`：

1. **目标**：`wiki/concepts/educational-philosophy/Philosophical Aesthetics.md`
   - **句子**：`**1955 — Flesch 炮轰看词法，拼读首战告捷** Rudolf Franz Flesch 出版畅销书《约翰尼为何不会阅读》（*Why Johnny Can't Read*；Flesch, 1955），痛批全美学校和教材的阅读教法“全盘皆错，违背起码的逻辑与常识”，主张先教孩子“字母对应什么读音、怎么拼起来认词”（J.`
2. **目标**：`wiki/concepts/educational-philosophy/Decodification.md`
   - **句子**：`**直接教学与自然拼读阵营** 主张老师领着系统讲授、把孤立技能练到滚瓜烂熟，先教字母发音和拼合解码；痛批对手抽空学科根基、违背常识，把学生成绩拉垮了。`
3. **目标**：`wiki/concepts/curriculum/Knowledge-that and Know-how-to.md`
   - **句子**：`**探究式学习与全语言阵营** 主张以学生为中心自主探索、吃透数学概念，在句子和篇章的语境里整体认词；指责对手的题海死练和机械解码让学生只知其然、不知其所以然。`

## 3. 修改文件清单

- `output/related-updates/Argument_Zhao_2018_TeachersCollegePress_Ch07-ab77fd36/batch-005/result.json`（写入 5 项 `"不变"` 判定）
- `scripts/link_exceptions.json`（由 `wiki_linker.py exclude --record-only` 追加 3 条误链例外）
- 注：5 个目标概念条目及 `Argument_Zhao_2018_TeachersCollegePress_Ch07.md` 均未修改。

## 4. `related_update.py accept` 验收结果

- 命令：`.venv/bin/python3 scripts/related_update.py accept output/related-updates/Argument_Zhao_2018_TeachersCollegePress_Ch07-ab77fd36`
- 退出码：`0`
- 输出摘要：`Summary: 0 error(s), 0 warning(s), 0 info item(s).` / `第 5 批通过检查。本次停止，等待用户指示。`

DONE
