# 第 5/10 批关联条目更新结果（`Argument_Zhao_2018_TeachersCollegePress_Ch06-ea277781`）

## 1. 执行的命令

1. `.venv/bin/python3 scripts/related_update.py next output/related-updates/Argument_Zhao_2018_TeachersCollegePress_Ch06-ea277781`（`exit_code: 0`，拉取第 5/10 批 `type: concept` 共 4 个条目）
2. `.venv/bin/python3 scripts/wiki_linker.py exclude wiki/arguments/books/Zhao_2018_TeachersCollegePress/Argument_Zhao_2018_TeachersCollegePress_Ch06.md --sentence '**高认知教师拉大成绩差距** 瑞典纵向研究表明，提高教师认知能力虽能推高优等生成绩，却让学困生吃亏并拉大差距；学困生更需要社交能力强的教师，证伪了麦肯锡只招前三分之一毕业生的通用处方。' --target 'wiki/concepts/educational-philosophy/Falsification.md' --record-only`（`exit_code: 0`，登记误链例外）
3. `.venv/bin/python3 scripts/wiki_linker.py exclude wiki/arguments/books/Zhao_2018_TeachersCollegePress/Argument_Zhao_2018_TeachersCollegePress_Ch06.md --sentence '**教育券样本的高度同质性** 现有教育券随机分配研究大多聚焦城市低收入少数族裔学生群体；若将其推广至更广泛的社会阶层与地域群体，个体与家庭层面的差异幅度只会进一步扩大。' --target 'wiki/concepts/science-policy/Homophily.md' --record-only`（`exit_code: 0`，登记误链例外）
4. 写入 `output/related-updates/Argument_Zhao_2018_TeachersCollegePress_Ch06-ea277781/batch-005/result.json`（`{"items": ["不变", "重构", "重构", "重构"]}`）
5. `.venv/bin/python3 scripts/related_update.py accept output/related-updates/Argument_Zhao_2018_TeachersCollegePress_Ch06-ea277781`（首次运行命中 `Homophily.md` 2 处 `ACADEMIC_BUZZWORD`“奠基”，改写后复跑 `exit_code: 0` 通过验收）

## 2. 本批目标条目处理摘要（第 5/10 批，共 4 条）

| 序号 | 条目文件 | 状态 | 处理与判断摘要 |
|---|---|---|---|
| 1 | `wiki/concepts/educational-leadership-administration/Magnet Schools.md` | **不变** | Ch06（p. 132）仅在择校背景中一句顺带提及，无实质讨论或证据，亦非误链；原条目为仅含 MetaX 数据的 `status: draft` 存根且库内无其他关联文献，依规范不虚构无来源章节，保持不变。 |
| 2 | `wiki/concepts/sociology-of-education/Educational Level.md` | **重构** | Ch06（pp. 139–140）仅将母亲受教育年限作为教育券实验的人口学变量顺带提及，无概念层面的实质新增；但条目存在正文误链与结构瑕疵，已重构修正：`奥尔[[Marcel Mauss|莫斯]]` → `奥尔莫斯`、`差[[Alienation|异化]]促进效应` → `差异化促进效应`、`代表[[Document\|文献]]` → `代表文献`，将 `[!entry-map]` 中 `[[Compensatory Legitimation]]` 类型由 `理论` 纠正为 `概念`，移除 frontmatter 后冗余双 `---`，更新 `updated: 2026-12-23`。 |
| 3 | `wiki/concepts/educational-philosophy/Falsification.md` | **重构** | Ch06（pp. 123–125）中“证伪了麦肯锡……处方”属普通动词用法（普通词误配专业概念），已登记 `--record-only` 误链排除；同时重构修正原条目多处正文误链与结构问题：`gave [[Research in Schools Evaluation|RISE]] to them.` → `gave rise to them.`、`差[[Alienation|异化]]的操作形态` → `差异化的操作形态`、`哈[[Alexandre de Rhodes|罗德]]·诺亚` → `哈罗德·诺亚`，清理 frontmatter 后与 `[!entry-map]` 前的冗余双 `---`，更新 `updated: 2026-12-23`。 |
| 4 | `wiki/concepts/science-policy/Homophily.md` | **重构** | Ch06（p. 139）中“教育券样本的高度同质性”指统计学样本同质性（homogeneity），而非社会网络中的同质偏好（homophily），属同名异义误链，已登记 `--record-only` 误链排除；同时重构原条目：重排 `[!entry-map]` 分组顺序（将 `[[Super Ties in Science]]` 归入 `概念` 组并置于 `理论` 组前）、修正 `里程碑[[Document|文献]]` → `里程碑文献`、清理 frontmatter 后冗余双 `---`，并改写 2 处 `ACADEMIC_BUZZWORD`（`社会网络综述奠基` → `社会网络系统综述`、`科学社会学奠基人` → `科学社会学开创者`），更新 `updated: 2026-12-23`。 |

## 3. 验收与 Lint 结果

- 最终 `related_update.py accept` 退出码：`0`
- `vault_lint.py` 摘要：`Summary: 0 error(s), 0 warning(s), 0 info item(s).`
- 输出状态：`第 5 批通过检查。本次停止，等待用户指示。`
- 未修改 `scripts/` 下任何脚本，未拉取或处理第 6 批。

## 4. 下一批预览（第 6/10 批，`type: method`，未拉取）

1. `wiki/methods/quantitative/Random Assignment.md`
2. `wiki/methods/quantitative/Longitudinal Study.md`
3. `wiki/methods/quantitative/Meta-analysis.md`
4. `wiki/methods/quantitative/Effect Size.md`

## 5. `scripts/writing_exceptions.json` 变更情况

- 未新增任何例外 ID（`0` 条新增；2 处 `ACADEMIC_BUZZWORD` 已直接改写解决）。

DONE
