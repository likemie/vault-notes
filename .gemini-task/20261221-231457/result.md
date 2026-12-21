# 任务结果：清除自我说明性文字、润色中文表达、补全 APA 引用并登记外部文献 JSON

## 1. 清理的自我说明性文字

已排查并清理 `wiki/arguments/journal-articles/Journal of Studies in International Education/Argument_Marginson_2007_JSIE.md` 全文（正文、表格注记、callout 标题、引用卡片与自述局限）中的自我说明性表达（保留标准模板 callout 标题 `[!warning] 自述局限`）：

- `[!concept-lens]`（对象）：删去“全文改写自 2006 年 6 月 21 日莱顿大学大学排名研讨会报告。”，直接将研讨会专题报告并入研究对象清单。
- `[!warrant]`：将“论证便能从对单一榜单的技术挑错，顺理成章地推进到……”改为客观陈述“对单一榜单的技术挑错便自然延伸到……”。
- 论证步骤三正文注记：将“*注：下文表 2 采用 2005 年交大榜单口径……*”去掉“下文”，改为直接指向“表 2”。
- 表 3 脚注：删去“另据原表数据……在此保留原表数值并作口径提示”，改为客观说明“智利 2001 年全球占比按 NSB 汇总表录为 1.9%（按 1,203 / 649,795 实际约 0.2%）”。
- 论证步骤五跨国院校分类法对照表：将“洪堡（原报告记作 Alexander von Humboldt）”改为“洪堡（该报告记作 Alexander von Humboldt）”，明确指代前文引述的 `European Commission (2003, pp. 5–6)` 报告。
- `[!warning] 自述局限`：将“手头材料无法直接检验”改为客观表述“公开数据无法直接检验”。

## 2. 中文表达润色

通读全文并修改了生硬、翻译腔或偏口语的表达，主要改动包括：

- `[!warrant]`：“远超打分表本身的制度后果” → “远超榜单分数本身的制度后果”。
- 论证步骤一 `[!feature]`：“内置偏见” → “固有偏见”；“交大榜单尤其被视为可[[Reliability|信度]]更高” → “交大榜单的[[Reliability|信度]]尤其受到认可”。
- 论证步骤二 `[!critique-method]`：“非英语研究既难发又少被引” → “非英语研究成果既难发表又少被引”；“量的是过去的老本” → “衡量的是过去的积累”。
- 论证步骤二 `[!contrast-table]`：“拿掉黑箱声誉调查后，整体排位显得靠谱得多” → “剔除不透明的声誉调查后，整体排位可信得多”；“营销部门比科研人员更挣分” → “招生营销部门比科研人员更能加分”。
- 论证步骤三 `[!row-contrast]`：“公共科研经费广泛洒向公立大学” → “公共科研经费广泛投向公立大学”；“抽空了地方知识经济” → “削弱了地方知识经济”。
- 论证步骤四 `[!debates]` / `[!critique-method]` / `[!case]`：“全凭编榜人拍脑袋” → “全凭编榜者主观设定”；“靠谱的排名必须坦承自身只看某一方面、带有预设目的” → “站得住脚的排名必须坦承自身只看某一方面、带有特定目的”；“逼出损公肥私的招数” → “逼出损害公平的应试招数”。
- 论证步骤五 `[!proc]` / `[!case]` / `[!feature]`：“靠谱排名的五条底线标准” → “理想排名的五项基本要求”；“放弃虚假的全校综合名次” → “放弃失真的全校综合名次”；“学生按各自看重的维度自己筛、自己排” → “学生可按各自看重的维度自主筛选和排序”；“以抽干其他高校资源为代价” → “以挤压其他高校资源为代价”。
- `[!citation-card]`：标题与正文中的“更挣分”统一润色为“更能加分”。

## 3. 补全的 APA 7 引用与外部文献 JSON 登记

### 3.1 APA 7 正文引注补全与规范化（全部保持英文原名，严禁汉化）

对照 `sources/Marginson_2007_JSIE.pdf`（pp. 306–329）参考文献列表，在对应论断与表格来源处补全并统一了 APA 7 引注：

- **消除汉化与非标准格式**：
  - `刘念才与程莹（Liu & Cheng, 2005, p. 133）` → `交大排名编者坦言（Liu & Cheng, 2005, p. 133）`
  - `David Bloom（2005, p. 35）` → `Bloom (2005, p. 35)`
  - `[[Philip Altbach|Philip Altbach]]（2006, p. 2）` → `[[Philip Altbach|Altbach]] (2006, p. 2)`
  - `OECD, 2004, p. 266` → `OECD, 2004a, p. 266`（与源文献 `OECD (2004a)` 一致，且避免与库内 PISA 文献 `OECD, 2004` 冲突）
  - 统一 `[!method-panel]`、`[!debates]`、`[!row-contrast]` 中的作者年份引注为标准英文半角格式（如 `Dill & Soo (2005)`、`Usher & Savino (2006, pp. 3, 9)`、`Van Dyke (2005, p. 106)`、`Rocki (2005, p. 180)`、`van Vught et al. (2005, pp. 14–17)`）。
  - 清理表格表头 `《新闻周刊》排名（2006）` 为 `《新闻周刊》榜单`（消除此前被错误解析为 `排名, 2006` 的噪声键）。
- **新增补全的 APA 7 引注**：
  - `("The Brains Business," 2005)`（《经济学人》“世界超级联赛”出处）
  - `("The World's Most Global Universities," 2006)`（《新闻周刊》2006 年榜单，补入样本快照与方法对比表）
  - `(Center for Higher Education Development, 2005)`（德国 CHE 排名，补入样本快照与 CHE 标杆案例）
  - `(European Commission, 2003)` / `(European Commission, 2003, pp. 5–6)`（欧盟委员会报告，补入样本快照与欧洲多方案分类法对照表）
  - `(SJTUIHE, 2005)` / `(SJTUIHE, 2005, 2006)`（补入研究设计、样本快照、步骤一、表 1、步骤三与表 2 来源）
  - `(World University Rankings, 2005)`（补入研究设计、样本快照、步骤一、表 1 来源与澳加反差案例）
  - `(ISI, 2006)`（补入步骤二 2006 年 HiCi 分布数据处）
  - `(World Bank, 2006)`、`(NSB, 2006)`、`(UNESCO/IHEP, 2006)`、`(Sapp & McCormick, 2006)`（补全至研究设计与样本快照对应项）

### 3.2 外部文献 JSON 登记

- **更新的 JSON 文件**：
  - `citation/external_identities.json`（手动补填 27 条缺篇名的外部引用 `title` 字段；其余 3 条本条目引用 `Clarke, 2005`、`Liu & Cheng, 2005`、`Usher & Savino, 2006` 库内已有篇名，保持原样未覆盖）
  - `citation/citation_external.json`（运行 `.venv/bin/python3 scripts/vault_index.py` 后由 `scripts/citation_index.py` 自动同步刷新）
- **本次新登记篇名的外部引用共 27 条**：
  1. `Altbach, 2006` — *The dilemmas of ranking*
  2. `Bloom, 2005` — *Raising the pressure: Globalization and the need for higher education reform*
  3. `Brooks, 2005` — *Measuring university quality*
  4. `Center for Higher Education Development, 2005` — *Study and research in Germany*
  5. `Dill & Soo, 2005` — *Academic quality, league tables, and public policy: A cross-national analysis of university rankings*
  6. `European Commission, 2003` — *Communication from the commission. The role of universities in the Europe of knowledge*
  7. `Field, 2006` — *Another accountability idea: A new database that would customize college rankings*
  8. `Frank & Cook, 1995` — *The winner-take-all society*
  9. `Guarino et al., 2005` — *Latent variable analysis: A new approach to university ranking*
  10. `ISI, 2006` — *Data on highly cited researchers*
  11. `Kirp, 2004` — *Shakespeare, Einstein and the bottom-line: The marketing of higher education*
  12. `Levy, 2002` — *Unanticipated development: Perspectives on private higher education's emerging roles*
  13. `Liu, 2006` — *The differentiation and classification of Chinese universities and the building of world-class universities in China*
  14. `NSB, 2006` — *Science and engineering indicators 2004*
  15. `National Science Board, 2006` — *Science and engineering indicators 2004*
  16. `OECD, 2004a` — *Internationalization and trade in higher education: Opportunities and challenges*
  17. `Rocki, 2005` — *Statistical and mathematical aspects of ranking: Lessons from Poland*
  18. `SJTUIHE, 2005` — *Academic ranking of world universities*
  19. `SJTUIHE, 2006` — *Academic ranking of world universities*
  20. `Sapp & McCormick, 2006` — *Revision of the Carnegie classifications*
  21. `Stiglitz, 1999` — *Knowledge as a global public good*
  22. `Teichler, 2004` — *The changing debate on internationalization of higher education*
  23. `Van Dyke, 2005` — *Twenty years of university reports cards*
  24. `Vincent-Lancrin, 2006` — *What is changing in academic research? Trends and future scenarios*
  25. `Vught et al., 2005` — *Institutional profiles. Towards a typology of higher education institutions in Europe*
  26. `World Bank, 2006` — *World Bank data and statistics*
  27. `World University Rankings, 2005` — *World University Rankings*

## 4. 索引与 `vault_lint.py` 实测结果

未修改 `scripts/` 下任何脚本文件。全部修改完成后依次运行以下校验命令：

1. **增量索引**（`.venv/bin/python3 scripts/vault_index.py`）：
   - `citation_index.py` 成功同步写出 `citation/citation_external.json`（全库缺身份信息外部引用数由 8232 条降至 8205 条，正好减少本次登记的 27 条）；
   - `wiki_index.py` 返回 `Indexes are up to date. Entries: 6315`。
2. **全库默认校验**（`.venv/bin/python3 scripts/vault_lint.py`）：
   - `Summary: 0 error(s), 0 warning(s), 0 info item(s).`（exit 0）。
3. **本条目全告警校验**（`.venv/bin/python3 scripts/vault_lint.py --path "wiki/arguments/journal-articles/Journal of Studies in International Education/Argument_Marginson_2007_JSIE.md" --all-warnings`）：
   - 对输出按 `Argument_Marginson_2007_JSIE` 过滤结果为 **0 条**（本条目 `0 error(s), 0 warning(s), 0 info item(s)`，此前 24 条 `EXTERNAL_CITATION_IDENTITY` 全部清零；总计中的 `92 warning(s), 1051 info item(s)` 均为库内其他无关条目的基线提示）。
4. **本条目写作审查**（`.venv/bin/python3 scripts/vault_lint.py --path "wiki/arguments/journal-articles/Journal of Studies in International Education/Argument_Marginson_2007_JSIE.md" --writing`）：
   - `Summary: 0 error(s), 0 warning(s), 0 info item(s).`（exit 0）。

## 5. 写作审查改写与例外情况

- 本条目 `--writing` 审查直接通过（0 error / 0 warning / 0 info），无需额外改写以规避规则。
- **未新增任何例外**至 `scripts/writing_exceptions.json`。

DONE
