# 追问任务：用 callout 包裹大段裸文本并优化 callout 设计

请阅读 `wiki/templates/CALLOUTS.md`（若另有 `callouts.md` 一并查阅），继续优化 `wiki/arguments/journal-articles/Journal of Studies in International Education/Argument_Marginson_2007_JSIE.md`：

1. **大段裸文本全部用合适的 callout 包裹**：排查全文所有未包裹在 callout 中的大段裸文本（含导语、说明段落、分析段落、数据解释等），将其按语义收进合适的 callout；如现有 `CALLOUTS.md` 缺乏贴切的 callout，可自行设计并使用语义清晰的 callout。
2. **根据关键词与语义优化各部分 callout 匹配**：结合 `CALLOUTS.md` 中的类型、图标/样式与适用场景，复核全文既有 callout 是否与内容关键词最匹配，必要时调整类型或标题以提升阅读层次与可扫描性。

# 约束与验收标准
- 严格遵守 `AGENTS.md`、`GEMINI.md`、`vault-schema.md` 与 `lieflat-less-ai-tone` 写作规则；禁止修改 `scripts/` 下任何脚本代码。
- 完成后运行常规增量 `.venv/bin/python3 scripts/vault_index.py` 及 `vault_lint.py` 校验（同时给出本条目 `--path ... --all-warnings` 过滤本条目后的条数与 `--writing` 实测结果）。
- 在 `result.md` 中清晰说明：
  - 包裹了哪些大段裸文本、分别采用了什么 callout（及是否自设计新 callout）
  - 调整了哪些既有 callout 的类型/设计及其匹配依据
  - 索引与 `vault_lint.py` 实测结果
  - 写作审查改写及是否新增例外（若新增列出条目路径与 review ID）
- 全部完成后最后一行写 `DONE`。