# 第 6/10 批关联条目更新结果（`Argument_Zhao_2018_TeachersCollegePress_Ch06-ea277781`）

## 1. 执行的命令

1. `.venv/bin/python3 scripts/related_update.py next output/related-updates/Argument_Zhao_2018_TeachersCollegePress_Ch06-ea277781`（`exit_code: 0`，拉取第 6/10 批 `type: method` 共 4 个条目）
2. 写入 `output/related-updates/Argument_Zhao_2018_TeachersCollegePress_Ch06-ea277781/batch-006/result.json`（`{"items": ["重构", "不变", "重构", "重构"]}`）
3. `.venv/bin/python3 scripts/related_update.py accept output/related-updates/Argument_Zhao_2018_TeachersCollegePress_Ch06-ea277781`（`exit_code: 0`，一次通过验收与全库索引/Lint 检查）

## 2. 本批目标条目处理摘要（第 6/10 批，共 4 条）

| 序号 | 条目文件 | 状态 | 处理与判断摘要 |
|---|---|---|---|
| 1 | `wiki/methods/quantitative/Random Assignment.md` | **重构** | 在 `[!evidence-grid-a] 相关研究索引` 补充 `[[Argument_Zhao_2018_TeachersCollegePress_Ch06|Zhao (2018, Ch. 6)]]`（拆解 Forster, 2016 的 18 项教育券随机分配试验，揭示均值背后的四维赢—输分化，pp. 133–141）；同时修正 2 处正文误链：`集群随机化设计 [[Critical Race Theory|CRT]]` → `集群随机化设计 CRT`、`分层[[Open-Mindedness\|开放性]]` → `分层开放性`，更新 `updated: 2026-12-23`。 |
| 2 | `wiki/methods/quantitative/Longitudinal Study.md` | **不变** | 符合 `template-method.md` 规范；Ch06（pp. 123–125）仅以瑞典纵向研究（Gronqvist & Vlachos, 2008）作为教师能力交互效应的实证案例，未对纵向研究方法本身作新增方法学讨论（条目已收录 Ch04 相关方法论条目），故保持不变。 |
| 3 | `wiki/methods/quantitative/Meta-analysis.md` | **重构** | Ch06（pp. 134–135）仅引述阿肯色大学教育券元分析（Shakeel et al., 2016）结果及选样争议，未新增元分析方法学内容；但原条目存在 4 处显著正文误链，已重构修正：`结果[[Homophily|同质性]]` → `结果同质性`、`[[Nicholas Hans|汉斯]]·布吕格尔曼` → `汉斯·布吕格尔曼（Hans Brügelmann）`、`[[Punctuated Equilibrium Theory|PET]]-PEESE` → `PET-PEESE`、`干[[Pilot Testing|预实验]]` → `干预实验`，更新 `updated: 2026-12-23`。 |
| 4 | `wiki/methods/quantitative/Effect Size.md` | **重构** | Ch06（p. 134）仅顺带提及教育券元分析总体效应量，无方法学新增（赵勇对效应量公式分母的批判已由 Ch05 完整收录）；但原条目存在正文误链与关联表类型错误，已重构修正：`变差系数[[Homophily|同质性]]诊断` → `变差系数同质性诊断`、`[[Nicholas Hans|汉斯]]·布吕格尔曼` → `汉斯·布吕格尔曼（Hans Brügelmann）`、`“绩效排行榜”[[Coding in Qualitative Research|贴标签]]` → `“绩效排行榜”贴标签`，并将 `[!entry-map]` 中 `[[Visible Learning]]` 类型由 `理论` 纠正为 `概念`，更新 `updated: 2026-12-23`。 |

## 3. 验收与 Lint 结果

- `related_update.py accept` 退出码：`0`
- `vault_lint.py` 摘要：`Summary: 0 error(s), 0 warning(s), 0 info item(s).`
- 输出状态：`第 6 批通过检查。本次停止，等待用户指示。`
- 未修改 `scripts/` 下任何脚本，未拉取或处理第 7 批。

## 4. 下一批预览（第 7/10 批，`type: person`，未拉取）

1. `wiki/persons/us/Lee J. Cronbach.md`
2. `wiki/persons/finland/Pasi Sahlberg.md`
3. `wiki/persons/us/Christopher Lubienski.md`
4. `wiki/persons/us/Martin Carnoy.md`

## 5. `scripts/writing_exceptions.json` 变更情况

- 未新增任何例外 ID（`0` 条新增）。

DONE
