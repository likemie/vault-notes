# 追问任务：重读论文并深化补充细节

用户补充指令：
> 重读一下论文，补充更多细节。论证要详细拆解， Case详细一点，丰富细节。 注意按照 相应的template有逻辑地组织内容。 阅读callouts.md ，选择合适的callout(优化阅读体验)和使用分割线。  Figure可提取原图，table、box复刻，放到合适的位置。优化summary

## 执行要求
1. **重读原 PDF**：论文已归档在 `sources/Hamann_2023_HE.pdf`，请重新通读全文（注意核对具体案例、论据、引文、历史时间点、机构/会议细节、学者姓名与原始文献出处），不要遗漏正文与脚注中的重要细节。
2. **核查 Figure / Table / Box**：重新检查 PDF 全文是否包含任何 Figure、Table 或 Box/独立文本框。若确实没有，请在报告中明确说明并勿凭空捏造；若发现遗漏的图/表/框，按规范提取或复刻并放到合适位置。
3. **按对应 Template 与 `CALLOUTS.md` 优化组织与排版**：
   - 重新对照相应 template（Argument、Concept 等）以及 `CALLOUTS.md`（若文件名大小写不同请自行定位），按逻辑严密地组织内容。
   - 选择合适的 callout 类型以优化阅读体验，并合理使用分割线（`---`）划分层次。
4. **深度拆解论证与丰富 Case 细节**：
   - 详尽拆解核心论证步骤、推理链条、回应机制分类及各机制间的关系。
   - 大幅丰富各个经验案例（Case）的具体细节（如涉及的排名机构、具体年份、争议焦点、批评者观点、排名方的具体回应/措辞、会议/平台互动经过等，均须严格忠于原文）。
   - 同步检查新建的 `Discursive Resilience.md` 等相关页面，若有可补充的原文细节或呼应结构也可一并完善。
5. **优化 summary**：重写/打磨涉及条目的 YAML `summary`（与正文一致，信息密度高且精准，符合 `vault-schema.md` 对 summary 的要求）。
6. **写作规范与验证**：
   - 严禁修改 `scripts/` 下的任何脚本代码。
   - 遵循 `AGENTS.md` / `GEMINI.md` / `lieflat-less-ai-tone` 规则，保留已有有效例外不重复审查。
   - 完成后运行正常的增量 `.venv/bin/python3 scripts/vault_index.py` → `.venv/bin/python3 scripts/vault_lint.py`（以及定向复核），确保退出码均为 `0` 且无未解决的 ERROR / WARN。
   - 更新任务目录的 `result.md`，记录具体补充了哪些细节、论证/Case 扩充情况、callout/分割线/template 调整、`summary` 优化前后对比、Figure/Table/Box 核查结论、脚本运行结果与写作审查结果，最后一行写 `DONE`。