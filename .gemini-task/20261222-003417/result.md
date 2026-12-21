# 第 10/12 批相关条目更新结果（fact / organization）

- **任务目录**：`output/related-updates/Argument_Marginson_2007_JSIE-31874b94`
- **批次范围**：仅处理第 10/12 批（`fact` / `organization`，模板 `wiki/templates/template-fact-organization.md`），已完成检查并停止，未进入第 11/12 批。
- **批次结果文件**：`output/related-updates/Argument_Marginson_2007_JSIE-31874b94/batch-010/result.json` → `{"items": ["不变", "重构", "不变", "不变"]}`

## 逐项处理明细

1. `wiki/facts/eu/EU.md` — **不变**
   - `Argument_Marginson_2007_JSIE.md` 仅顺带提及欧盟提议组建欧洲理工学院（EIT）以回应全球大学排名，无新增实质机构分析；原条目完整符合 `template-fact-organization.md`，基线及最终 lint 均零告警。

2. `wiki/facts/global/International Rankings Expert Group.md` — **重构**
   - **关联核查**：本条目已完整收录 `Argument_Marginson_2007_JSIE`（涵盖 IREG 联合 CHE 于 2006 年 5 月发布《柏林原则》及排名目的、指标加权、数据处理、结果呈现四维框架）。
   - **实际修改**：
     - 修正正文第 57 行 `[[Correlated and Hierarchical Effects Model|CHE]]` 同名异义误链，改为 `Center for Higher Education Development, CHE`，并清空 frontmatter `related_methods` 中误挂的 `"[[Correlated and Hierarchical Effects Model]]"`。
     - 将 `> [!evidence-grid-a|notitle] 相关研究索引` 规范为 `> [!evidence-grid-a] 相关研究索引`，更新 `status: active` 与 `updated: 2026-12-22`。

3. `wiki/facts/global/UNESCO.md` — **不变**
   - `Argument_Marginson_2007_JSIE.md` 仅顺带提及 UNESCO 欧洲高等教育中心为 IREG 联合发起方之一（相关事实已在 IREG 条目完整记述），无新增实质机构分析；原条目完整符合 `template-fact-organization.md`，基线及最终 lint 均零告警。

4. `wiki/facts/eu/European Commission.md` — **不变**
   - `Argument_Marginson_2007_JSIE.md` 仅在欧洲院校分类法背景中引述其 2003 年报告，无新增实质机构分析；原条目完整符合 `template-fact-organization.md`，基线及最终 lint 均零告警。

## 校验与例外说明

- **本批 4 个目标文件定向检查**（`vault_lint.py --all-warnings --writing`）：`Summary: 0 error(s), 0 warning(s), 0 info item(s).`
- **`related_update.py accept`**：通过（`exit_code: 0`，`Summary: 0 error(s), 0 warning(s), 17 info item(s).`，提示「第 10 批通过检查。本次停止，等待用户指示。」；17 条 info 均来自并行任务无关条目 `Argument_Pusser_Marginson_2013_JHE.md`）。
- **例外新增情况**：
  - 链接例外：未新增（`Argument_Marginson_2007_JSIE.md` 中本批 4 处链接均准确）。
  - 写作例外（`writing_exceptions.json`）：未新增。
  - `scripts/` 目录：未做任何修改。

DONE
