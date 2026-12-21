# 追问任务：执行 related_update.py 并仅完成当前第一批次

请在终端直接执行：
`.venv/bin/python3 scripts/related_update.py start "Argument_Marginson_2007_JSIE"`
（若脚本接受无 `.md` 或完整标题等特定参数，请以脚本提示为准并核实对应当前论证页 `Argument_Marginson_2007_JSIE.md`）。

# 具体要求
1. 遇到并行任务阻断提示可无视，按脚本输出在当前会话处理**第一批次**需要更新的条目。
2. 仅处理**这一批次**；完成后必须**停下来**，不要继续推进第二批次。
3. 处理该批次时，若遇到 error、warning 或 info（包括 `ACADEMIC_BUZZWORD`、`ACADEMIC_NEGATIVE_CONTRAST`、`ACADEMIC_SELF_REFERENCE`、`EXTERNAL_CITATION_IDENTITY` 等），请直接改写解决或补充详细信息（严禁修改 `scripts/` 下任何脚本代码；未新增例外的保持不新增，若确需例外按规范记录）。
4. 完成第一批次后，运行对应的校验确保本批次条目通过检查，并在 `result.md` 中简明列出：
   - `related_update.py start` 输出的批次总数与当前第一批次条目清单
   - 本批次实际更新了哪些文件、解决了哪些 error/warning/info
   - 当前停在哪一步（等待用户指示后继续下一批次）
   - 全部完成后最后一行写 `DONE`。