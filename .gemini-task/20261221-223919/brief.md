# 任务目标与用户原始指令

读取 `vault-schema.md`，然后处理 `raw/` 里的文本 `marginson2007.pdf`：先辨别文本类型，直接处理不要询问。

# 工作目录与必读规范

- 当前项目根目录：`/Users/shaoyangwu/Documents/MyNotes`
- 开始前请先阅读：
  1. `vault-schema.md`（文件夹结构、模板、工作流、命名、链接、来源记录和写作规范的权威标准）
  2. `AGENTS.md` 与 `GEMINI.md`（仓库级强制规则、语言命名、反 AI 味与写作审核要求）
  3. 需要查询已有条目时使用 `wiki/index.json`（按需阅读相关条目，避免无关扫描）
- 注意：如果是书籍类来源，请根据实际内容或规范谨慎辨别类型；如果是期刊论文、报告等，按 `vault-schema.md` 对应工作流处理。

# 硬性约束

1. **严禁修改 `scripts/` 下的任何脚本代码**，只能调用运行脚本。
2. 遵循 `AGENTS.md` 与 `GEMINI.md` 的全部写作与命名规则：
   - 人名首次出现用“中文（英文）”，APA 引用保留英文原名。
   - 术语与机构缩写首次出现用“中文名（英文全称，缩写）”。
   - 严格遵循 `lieflat-less-ai-tone` 规则：杜绝破折号“——”、空转冒号前缀、翻案腔、AI 黑话（跃迁/闭环/赋能/抓手/颗粒度/底层逻辑等）、自我说明性标签等。
   - 每个新建的 Concept / Theory / Method / Fact / Person 条目必须在当前 Argument 正文中提及并建立 wikilink。
3. **强制写作审核与验收流程**：
   - 编辑完成后运行正常的增量 `vault_index.py` → `vault_lint.py` 工作流（不得缩窄路径、不得置空对比范围、不得压制输出）。
   - 将 `ACADEMIC_BUZZWORD`、`ACADEMIC_NEGATIVE_CONTRAST`、`ACADEMIC_SELF_REFERENCE` 视为阻塞性审核要求（含被检查文件中的存量问题）。
   - 如确有需要保留的表达，必须核对原文语境后才可按规范加入 `scripts/writing_exceptions.json`（仅存 lint ID 列表，不写理由/元数据）。
   - 确保 `vault_lint.py` 退出码为 0。

# 交付与交接约定

将完整处理报告写入当前任务目录的 `result.md`，包含：
1. `marginson2007.pdf` 的文本类型判定及依据、基本元数据（作者、年份、标题、出处等）。
2. 新建/修改的文件清单（带绝对或相对路径）。
3. `vault_index.py` 与 `vault_lint.py` 的实际运行结果与退出码。
4. 写作审核详情：改写了哪些问题表达；本次新审核并保留的例外（如有，列出条目路径与 review ID；若无新例外请明确说明）。
5. 如有未解决的阻塞项或异常，如实报告。

全部完成后在 `result.md` 最后一行写 `DONE`。