# 任务：处理 raw/s10734-022-00990-x.pdf

## 目标与背景
用户指令：
> 读取 vault-schema.md ，然后处理 raw/ 里的文本，先辨别文本类型，直接处理不要询问。文本是 s10734-022-00990-x.pdf

请独立完成该 PDF 文本的识别、读取、知识抽取、条目创建/更新、索引同步、Lint 检查与写作审查。

## 要求与约束
1. **启动与规范**：先读取 `vault-schema.md`（以及涉及的 `AGENTS.md` / `GEMINI.md` 规则），遵循其中关于目录结构、模板、命名、双链、source record、写作风格及去 AI 味（`lieflat-less-ai-tone`）的全部规定。
2. **辨别类型并直接处理**：先检查 `raw/s10734-022-00990-x.pdf` 的文本类型，无需向用户询问，直接按对应工作流完成处理。若需要提取 PDF 内容，可使用本机已有脚本或工具。
3. **查重**：在创建任何新条目之前，使用 `wiki/index.json` 检查已有条目，避免重复建页；新创建的 Concept / Theory / Method / Fact / Person 条目必须在当前 Argument 正文中提及并添加双链，不得留下孤立条目。
4. **严禁修改 `scripts/` 下的任何脚本代码**，只能调用运行。
5. **写作审查与验证流程**：
   - 编辑完成后，运行正常的增量 `vault_index.py` → `vault_lint.py` 工作流，禁止缩小范围、清空对比区间、压制输出或弱化检查。
   - 将 `ACADEMIC_BUZZWORD`、`ACADEMIC_NEGATIVE_CONTRAST`、`ACADEMIC_SELF_REFERENCE` 视为阻塞性审查项。优先精准改写并保留原文依据与含义；若经核查确需保留并新增例外，仅以 lint 提供的 ID 列表写入 `scripts/writing_exceptions.json`（不存理由/额外元数据，不批量放行）。
   - 确保 `vault_index.py` 与 `vault_lint.py` 退出成功（exit code 0）后再收尾。

## 验收与交付约定
请将完整处理报告写入任务目录的 `result.md`，内容包括：
1. 识别出的文本类型及文献基本信息（标题、作者、年份、期刊/来源、DOI 等）。
2. 新建与更新的所有文件路径清单（含 source record、argument 及相关 wiki 条目）。
3. `vault_index.py` 与 `vault_lint.py` 的实际运行命令、退出码与关键输出摘要。
4. 写作审查结果：重写了哪些触发项；本任务是否新增了 `scripts/writing_exceptions.json` 例外（若无请明确说明，若有则列出条目路径与 review ID）。
5. 全部完成后，在 `result.md` 最后一行写 `DONE`。