# 相关条目更新报告：`Argument_Zhao_2018_TeachersCollegePress_Ch06`（第 3/10 批）

- **任务目录**：`output/related-updates/Argument_Zhao_2018_TeachersCollegePress_Ch06-ea277781`
- **批次范围**：仅处理第 3/10 批（`type: concept`，模板 `wiki/templates/template-concept.md`），校验通过后即停止，未拉取或处理第 4 批。

## 1. 执行命令记录

1. `.venv/bin/python3 scripts/related_update.py next output/related-updates/Argument_Zhao_2018_TeachersCollegePress_Ch06-ea277781`（退出码 `0`，拉取第 3/10 批）
2. 写入 `output/related-updates/Argument_Zhao_2018_TeachersCollegePress_Ch06-ea277781/batch-003/result.json`：`{"items": ["补充", "重构", "不变", "补充", "补充"]}`
3. 运行 `.venv/bin/python3 scripts/related_update.py accept output/related-updates/Argument_Zhao_2018_TeachersCollegePress_Ch06-ea277781`（退出码 `0`，`第 3 批通过检查。本次停止，等待用户指示。`，检出 `Achievement Gap.md` 2 条 `ENTRY_MAP_TYPE_GROUPING` 告警；同时补齐 `Direct Instruction.md`、`Locus of Control.md`、`Academic Achievement.md` 的写入并修正 `Achievement Gap.md` 条目关联分组）
4. 运行 `.venv/bin/python3 scripts/vault_index.py && .venv/bin/python3 scripts/vault_lint.py`（退出码 `0`，零错误、零告警、零提示，全部 5 个条目索引与 Lint 最终确认通过）

## 2. 本批 5 个条目处理详情

| # | 条目 | 状态 | 处理摘要 |
|---|---|---|---|
| 1 | `wiki/concepts/instruction-pedagogy/Direct Instruction.md` | **补充** | 保留既有 `[!metax-divider]` / `[!metax]` 不动；在命题三新增 `Zhao (2018, Ch. 6)` `[!claim]`，补充 Janicki & Peterson (1981) 数学实验关于控制点调节直接教学利弊分化（适配外控学生、损害内控学生）的机制；更新 `[!contrast-table]` 代表学者；在 `[!evidence-grid-a|notitle]` 将 `Ch. 6` 合并入既有单条 `Zhao (2018)` 专著索引；顺手将 `Meyer, H.` 中误链 `差[[Alienation|异化]]布置的` 修正为 `分层布置的`；更新 `updated: 2026-12-23`。 |
| 2 | `wiki/concepts/educational-psychology/Locus of Control.md` | **重构** | 校正模块顺序（将 `[!entry-map]` 移至 `[!metax-divider]` / `[!metax]` 之后并清理多余分隔线，严格保留 `[!metax]` 原文不变），并在 `[!def]` 前补齐分隔线；新增命题二（课堂自主空间匹配机制）与 `[!claim]` 整合 Janicki & Peterson (1981) / `Zhao (2018, Ch. 6, p. 130)` 证据；更新 `[!contrast-table]`；在 `[!entry-map]` 按类型分组补入 `[[Direct Instruction]]` 与 `[[Aptitude-treatment Interactions]]`；在 `[!evidence-grid-a|notitle]` 补入 `Zhao (2018, Ch. 6)` 索引；更新 `updated: 2026-12-23`。 |
| 3 | `wiki/concepts/learning-science-cognitive-science/Working Memory.md` | **不变** | 原条目结构与 Callout 完全符合 `template-concept.md`；Ch06 仅在第 130 页以一句话列举 Fuchs et al. (2014) 作为 ATI 示例（未展开机制或数据），属“仅提及而无实质讨论/证据”，按规范保持不变且不登记误链例外。 |
| 4 | `wiki/concepts/educational-policy-reform/Achievement Gap.md` | **补充** | 新增命题二（师生特质匹配与差距分化机制）与 `[!claim]`，整合瑞典纵向研究（Gronqvist & Vlachos, 2008）高认知教师拉大差距、高社交教师惠及学困生的核心发现及对麦肯锡前三分之一处方的反驳（`Zhao, 2018, pp. 123–125`）；新增 `[!contrast-table]` 汇总两项命题；在 `[!entry-map]` 按“概念→事实”分组补入 `[[Aptitude-treatment Interactions]]` 与 `[[McKinsey Education Reports]]`；将 `Ch. 6` 合并至既有单条 `Zhao (2018)` 专著索引；更新 `updated: 2026-12-23`。 |
| 5 | `wiki/concepts/competency-and-assessment/Academic Achievement.md` | **补充** | 在命题七新增 `Zhao (2018, Ch. 6)` `[!claim]`，补充平均学业成绩评估遮蔽个体两极分化（高认知教师拉大差距；教育券暴跌者与大涨者并存）与学科失衡（数学正向而美国阅读接近零效应）的机制；更新 `[!contrast-table]` 对应行；将 `Ch. 6` 合并入既有单条 `Zhao (2018)` 专著索引；更新 `updated: 2026-12-23`。 |

## 3. 最终校验与 Lint 结果

- **最终校验命令**：`.venv/bin/python3 scripts/vault_index.py && .venv/bin/python3 scripts/vault_lint.py`
- **退出码**：`0`
- **汇总输出**：`Summary: 0 error(s), 0 warning(s), 0 info item(s).`
- **批次状态**：`state.json` 中第 3/10 批已登记为 `done`，`accept` 已停止等待指示。
- **`scripts/writing_exceptions.json` 新增 ID**：**0 个**。

## 4. 下一批预览（第 4/10 批，`type: concept`，未拉取）

1. `wiki/concepts/instruction-pedagogy/Instructional Design.md`
2. `wiki/concepts/learning-science-cognitive-science/Learning Styles.md`
3. `wiki/concepts/educational-psychology/Student Attitude.md`
4. `wiki/concepts/sociology-of-education/Immigrant Status.md`
5. `wiki/concepts/educational-leadership-administration/Charter Schools.md`

DONE
