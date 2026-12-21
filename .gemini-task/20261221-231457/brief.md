# 追问任务：清除自我说明性文字、润色中文表达、补全 APA 引用并登记外部文献 JSON

请继续优化 `wiki/arguments/journal-articles/Journal of Studies in International Education/Argument_Marginson_2007_JSIE.md`，严格按以下要求处理：

1. **去掉自我说明性文字**：排查并清理全文（包括正文、表格注记、callout 标题、引用卡片、自述局限等）中所有自我说明性表达，例如“复刻”“原文”“论文”“本文”“本研究”“作者指出”等（若涉规范必须保留的文献语境按实核查，能改写为直接陈述客观事实或“Marginson 与 van der Wende”/具体报告与数据的优先改写）。
2. **检查并优化中文表达**：通读全文，修改所有不通顺、生硬、翻译腔或不符合中文表达习惯的句子。
3. **补全 APA 格式引用并登记 JSON**：
   - 核对 `sources/Marginson_2007_JSIE.pdf` 中的参考文献与正文引注，尽可能完整地按 APA 7 格式在论证页相应论断处补全引文（APA 引用中的学者姓名保持英文原样，严禁汉化）。
   - 将相关外部引用按仓库规范登记到对应的 JSON 文件中（如 `citation/external_identities.json`、`citation/citation_external.json` 等，按 `vault-schema.md` 及 `scripts/eef_sync.py` / `scripts/citation_index.py` 等既有 sanctioned 命令/流程操作；严格禁止修改 `scripts/` 下任何脚本代码）。

# 约束与验收标准
- 严格遵守 `AGENTS.md`、`GEMINI.md`、`vault-schema.md` 与 `lieflat-less-ai-tone` 写作规则；禁止修改 `scripts/` 下任何脚本代码。
- 完成后运行常规增量 `.venv/bin/python3 scripts/vault_index.py` 及 `vault_lint.py` 校验（若全库存在其他并发条目的无关告警，请同时给出本条目 `--path ... --all-warnings` 与 `--writing` 的实测结果，并明确说明）。
- 在 `result.md` 中清晰说明：
  - 清理了哪些自我说明性文字
  - 做了哪些中文表达润色
  - 补全了哪些 APA 引用、登记到哪个 JSON 文件及登记数量
  - 索引与 `vault_lint.py` 实测结果
  - 写作审查改写及是否新增例外（若新增列出条目路径与 review ID）
- 全部完成后最后一行写 `DONE`。