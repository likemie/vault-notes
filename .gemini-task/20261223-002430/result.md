# 相关条目更新报告：`Argument_Zhao_2018_TeachersCollegePress_Ch06`（第 2/10 批）

- **任务目录**：`output/related-updates/Argument_Zhao_2018_TeachersCollegePress_Ch06-ea277781`
- **批次范围**：仅处理第 2/10 批（`type: concept`，模板 `wiki/templates/template-concept.md`），验收通过后即停止，未拉取或处理第 3 批。

## 1. 执行命令记录

1. `.venv/bin/python3 scripts/related_update.py next output/related-updates/Argument_Zhao_2018_TeachersCollegePress_Ch06-ea277781`（退出码 `0`，拉取第 2/10 批）
2. `.venv/bin/python3 scripts/wiki_linker.py exclude "wiki/arguments/books/Zhao_2018_TeachersCollegePress/Argument_Zhao_2018_TeachersCollegePress_Ch06.md" --sentence "**对象** 瑞典教师认知与社交能力的差异化学生效应、麦肯锡跨国教师招募主张、克隆巴赫与斯诺开创的 ATI 传统、五项课堂与辅助听觉设备的负向交互实验，以及美国与国际教育券随机分配实证文献。" --target "wiki/concepts/research-methodology/Document.md" --record-only`（退出码 `0`，`链接例外已登记。`）
3. 写入 `output/related-updates/Argument_Zhao_2018_TeachersCollegePress_Ch06-ea277781/batch-002/result.json`：`{"items": ["不变", "补充", "补充", "补充", "补充"]}`
4. 首次运行 `.venv/bin/python3 scripts/related_update.py accept output/related-updates/Argument_Zhao_2018_TeachersCollegePress_Ch06-ea277781`（退出码 `1`，检出 `Selection Bias.md:57` 原有译文 `[ACADEMIC_NEGATIVE_CONTRAST]` 1 项告警）
5. 直接改写 `Selection Bias.md:57` 译文表述，重新运行 `.venv/bin/python3 scripts/related_update.py accept output/related-updates/Argument_Zhao_2018_TeachersCollegePress_Ch06-ea277781`（退出码 `0`，零错误、零告警、零提示）

## 2. 本批 5 个条目处理详情

| # | 条目 | 状态 | 处理摘要 |
|---|---|---|---|
| 1 | `wiki/concepts/research-methodology/Document.md` | **不变** | Ch06 第 86 行“实证文献”指实证研究文献集合，属对 `Document`（档案/文本文献源）的误链；未改 `Document.md`，已通过 `wiki_linker.py exclude --record-only` 登记 Ch06 句级误链例外。 |
| 2 | `wiki/concepts/educational-policy-reform/Side Effects.md` | **补充** | 精简命题一下 `Zhao (2018, Ch. 6)` `[!claim]` 中堆砌的原始统计数字，聚焦个体变异、ATI 与人群层面“赢—输”分化机制；在 `[!ref-table]-` 新增 Ch06 18 项随机分配教育券研究（6 正/8 混合/2 零/2 负）、“暴跌者”（>1.5 SD）与“大涨者”（>2 SD）及美国阅读零效应数据行；在 `[!entry-map]` 补入 `[[Aptitude-treatment Interactions]]` 与 `[[School Vouchers]]`；更新 `updated: 2026-12-23`。 |
| 3 | `wiki/concepts/sociology-of-education/School Choice.md` | **补充** | 保留既有 `[!metax-divider]` / `[!metax]` 不动；在 `[!critique|notitle]` 新增“个体变异与四维赢—输分化批判”条目；在 `[!ref-table]-` 补充 Ch06 18 项随机教育券研究及两极分化数据行；在 `[!evidence-grid-a|notitle]` 将 `Ch. 6` 合并至既有 `Zhao (2018)` 单条专著索引（≤150 可见字符）；顺手将命题一导语中误链 `差[[Alienation|异化]]资本` 修正为 `分化资本`；更新 `updated: 2026-12-23`。 |
| 4 | `wiki/concepts/research-methodology/Heterogeneity.md` | **补充** | 在命题五下新增 `[!claim] Zhao, Y.`，整合瑞典教师认知/社交能力分化效应、高阶 ATI 与教育券四维人群异质性（不堆砌原始数据）；更新 `[!contrast-table]` 第 5 行代表学者；在 `[!ref-table]-` 新增 Ch06 教育券随机分配实证数据行；在 `[!evidence-grid-a|notitle]` 补入 `Zhao (2018, Ch. 6)` 索引；更新 `updated: 2026-12-23`。 |
| 5 | `wiki/concepts/research-methodology/Selection Bias.md` | **补充** | 新增命题二（双阶段家庭自选择机制）与 `[!claim] Zhao, Y.`，综合密尔沃基申请倾向（Witte, 2001）、多城市弃权门槛（Howell & Peterson, 2006）与夏洛特实际参与偏向（Cowen, 2008）；在 `[!entry-map]` 补入 `[[School Choice]]` 与 `[[School Vouchers]]`；在 `[!evidence-grid-a|notitle]` 补入 `Zhao (2018, Ch. 6)` 索引；改写第 57 行 Slavin 译文消除原有 `[ACADEMIC_NEGATIVE_CONTRAST]` 告警；更新 `updated: 2026-12-23`。 |

## 3. 最终验收与 Lint 结果

- **验收命令**：`.venv/bin/python3 scripts/related_update.py accept output/related-updates/Argument_Zhao_2018_TeachersCollegePress_Ch06-ea277781`
- **退出码**：`0`
- **汇总输出**：`Summary: 0 error(s), 0 warning(s), 0 info item(s).` / `第 2 批通过检查。本次停止，等待用户指示。`
- **`scripts/writing_exceptions.json` 新增 ID**：**0 个**（所有告警均通过直接修改表达解决，未新增任何豁免 ID）。

## 4. 下一批预览（第 3/10 批，`type: concept`，未拉取）

1. `wiki/concepts/instruction-pedagogy/Direct Instruction.md`
2. `wiki/concepts/educational-psychology/Locus of Control.md`
3. `wiki/concepts/learning-science-cognitive-science/Working Memory.md`
4. `wiki/concepts/educational-policy-reform/Achievement Gap.md`
5. `wiki/concepts/competency-and-assessment/Academic Achievement.md`

DONE
