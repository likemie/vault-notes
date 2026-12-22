# 追问任务结果：Batch 8/10（`Argument_Zhao_2018_TeachersCollegePress_Ch06-ea277781`）

## 1. 执行命令记录
1. 拉取第 8 批任务：
   ```bash
   .venv/bin/python3 scripts/related_update.py next output/related-updates/Argument_Zhao_2018_TeachersCollegePress_Ch06-ea277781
   ```
   - 退出码：`0`（拉取 Batch 8/10，`type: fact`，`subtype: organization`，模板 `wiki/templates/template-fact-organization.md`，共 1 个条目）。
2. 验收并运行 Lint：
   ```bash
   .venv/bin/python3 scripts/related_update.py accept output/related-updates/Argument_Zhao_2018_TeachersCollegePress_Ch06-ea277781
   ```
   - 退出码：`0`（`Summary: 0 error(s), 0 warning(s), 0 info item(s).`；`第 8 批通过检查。本次停止，等待用户指示。`）。

## 2. 本批条目处理结果（Batch 8/10，`batch-008/result.json`）

| 条目 | 状态 | 改动摘要 |
|:-----|:-----|:---------|
| `wiki/facts/us/McKinsey & Company.md` | 补充 | 原条目已符合 `template-fact-organization.md` 规范；在 `[!debates]`“跨国‘最佳实践’处方 vs 去情境化简化与政策误导”争议轴中补充 Zhao (2018, pp. 123–125) 对麦肯锡“高中前三分之一毕业生招录教师”通用处方的反驳（含新加坡/芬兰/韩国 100% vs 美国 23%/高贫困学校 14% 数据、[[Pasi Sahlberg|萨尔伯格]] 2017 年指称芬兰说法为“都市传说”的纠偏，以及瑞典纵向研究 Gronqvist & Vlachos, 2008 证明高认知教师拉大成绩差距并伤及学困生）；在 `[!evidence-grid-a]` 增补 `[[Argument_Zhao_2018_TeachersCollegePress_Ch06|Zhao (2018, Ch. 6)]]` 并将其置于 `[!entry-map]` 之前；同步 `related_concepts`（`[[Achievement Gap]]`、`[[Side Effects]]`）、`related_persons`（`[[Pasi Sahlberg]]`）、`related_arguments`（`[[Argument_Zhao_2018_TeachersCollegePress_Ch06]]`）及 `updated: 2026-12-23`。 |

## 3. 最终验收与 Lint 结果
- 验收状态：第 8 批一次通过并记录（`exit_code: 0`）。
- Lint 汇总：`Summary: 0 error(s), 0 warning(s), 0 info item(s).`（`Entries: 6344`，无未处理 writing review）。
- `scripts/writing_exceptions.json` 新增 ID：**无（0 个）**。
- 脚本与误链排除：未修改 `scripts/` 下任何文件；Ch06 对 `McKinsey & Company` 为实质批评，无需排除误链。

## 4. 下一批（Batch 9/10）预告（已按要求停止，未拉取）
- **Batch 9/10**：`type: fact`，`subtype: policy`，模板 `wiki/templates/template-fact-policy.md`
  - `wiki/facts/global/McKinsey Education Reports.md`

DONE
