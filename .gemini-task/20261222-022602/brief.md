# 任务：排查大段裸文本并依据 `CALLOUTS.md` 优化 callout 设计（续接 Hamann & Ringel, 2023 处理任务）

## 背景与目标
此前已完成 `sources/Hamann_2023_HE.pdf`（Hamann & Ringel, 2023, *Higher Education*, 86, 845–863）的处理、深化、标题打磨、去自我说明、APA 7 规范化（含 `citation/external_identities.json` 注册）、引号精简与首次缩写完整定义。当前目标文件为：
- `wiki/arguments/journal-articles/Higher Education/Argument_Hamann_2023_HE.md`
- `wiki/concepts/higher-education/Discursive Resilience.md`

用户新指令：
> 大段裸文本应该用callout包裹起来；如缺乏合适的callout可自行设计。阅读callouts.md，优化一下各部份的callout设计，根据关键词，匹配最适合的callout。

## 执行要求
1. **重新阅读 `CALLOUTS.md`**（位于 `wiki/templates/CALLOUTS.md` 或仓内对应路径），以及 `vault-schema.md` 中相关排版约束，梳理既有 callout 类型及其语义/关键词适用场景。
2. **排查并优化两篇目标文件**：
   - 检查 `Argument_Hamann_2023_HE.md` 和 `Discursive Resilience.md` 中所有暴露在 callout 外部的**大段裸文本**，用语义最贴合的既有 callout 包裹起来。
   - 若现有 callout 确实无法准确表达该段功能，可自行设计合理、克制的自定义 callout（保持与仓库 CSS/模板命名风格一致，不修改 `scripts/` 下任何代码；若涉及 CSS 请先查看现有样式结构并谨慎按需补充）。
   - 逐段核对已有各部分的 callout 选型，根据内容关键词与功能（如张力、线索、阶段、原声、特征、案例、对照、机制说明、推理链、局限、定义等）优化匹配最合适的 callout，提升视觉层次与阅读体验。
   - **保持既有规范不退化**：
     - 步骤标题与子标题直白简短、直接亮明核心判断；
     - 无自我说明性文字（复刻、原文、论文、本文、作者指出等）；
     - 无“——”破折号、减少多余引号；
     - 缩写首次出现保持 `中文名（英文全称, 缩写）` 格式，仅核心术语保留英文注释；
     - 保持 APA 7 格式、外文学者原名不汉化；
     - 遵守 `AGENTS.md`、`GEMINI.md`、`lieflat-less-ai-tone` 规则（信息守恒、不编造事实、不删减限定词）。
3. **验证与交付**：
   - **严禁修改 `scripts/` 下的任何脚本代码**。
   - 完成后运行正常的增量 `.venv/bin/python3 scripts/vault_index.py` → `.venv/bin/python3 scripts/vault_lint.py`（及定向 `--path` 复核上述两篇笔记），确保退出码均为 `0` 且无未解决的 ERROR / WARN。
   - 将完整报告写入任务目录的 `result.md`，包括：包裹了哪些大段裸文本、优化/调整了哪些 callout（含是否新增自定义 callout 及理由）、脚本运行与写作审查结果（是否新增例外），全部完成后最后一行写 `DONE`。