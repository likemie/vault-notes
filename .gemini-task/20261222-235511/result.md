# 任务结果：去元叙述、APA 7 规范统一与外部引用 JSON 登记（Ch06）

- **修改与同步文件**：
  - `wiki/arguments/books/Zhao_2018_TeachersCollegePress/Argument_Zhao_2018_TeachersCollegePress_Ch06.md`
  - `citation/external_identities.json`（按库内规范登记第六章外部引用篇名与 DOI）
  - `citation/citation_external.json`（由 `scripts/vault_index.py` 自动同步生成）

---

## 1. 删除与改写的自我说明性 / 元叙述文字
全面排查正文、Callout 标题与正文、表头/表注、`[!figure]-` 及 `[!citation-card]` 后，确认全篇不含“复刻”“原文”“论文”“本文”“本章”“该章”“作者”“原书”“上述”“如下所示”等元叙述词，并清理了残留的一处版式自指表述：
- **`[!warrant]-`（步骤一）**：将 `第 124 页的醒目引文框一针见血地指出：昔日最拔尖的学生，当上老师后可能成了学困生最大的噩梦。` 改为直接客观陈述 `昔日最拔尖的学生，当上老师后可能成了学困生最大的噩梦（p. 124）。`

---

## 2. 关键中文表达优化处
逐段通读润色，保持信息守恒并进一步消除残留的欧化/译腔句式：
- **步骤三 `[!evidence-grid]`**：
  - `却对先备知识本就扎实的学生产生了负面影响` → `却对先备知识本就扎实的学生起了反作用`
  - `还有一部分孩子反而出现负面效果` → `还有一部分孩子反而出现退步`
- **步骤四 `[!case]`（教育券争议 / 学生分化 / 学科分化）**：
  - `仅有 6 项（约占 30%）对全体参与学生有效` → `仅有 6 项（约占 30%）让全部参与学生受益`
  - `教育券对非黑人学生的数学成绩造成了负向影响` → `教育券让非黑人学生的数学成绩不升反降`
  - `母亲高中辍学的非裔美国学生遭遇了大幅负向效应，而母亲拥有大学学历且来自双亲家庭的非裔学生则获得明显正向收益` → `母亲高中辍学的非裔美国学生成绩大幅下滑，而母亲拥有大学学历且来自双亲家庭的非裔学生则获得明显提升`
  - `对阅读成绩的影响正负参半，在统计上几乎与没有效果无异` → `对阅读成绩的影响正负参半，在统计上几乎看不出效果`

---

## 3. APA 7 格式统一与原稿引用核验
对照 `raw/Zhao_2018_TeachersCollegePress/Ch06_SchoolVouchers.txt` 与 `raw/Zhao_2018_TeachersCollegePress/References.txt` 逐项核验，确认原稿中实质涉及的全部 47 组文献引用（含图 6-1 全部 18 项随机试验）已完整保留，并修复以下 APA 7 规范细节：
1. **去除正文引用中的名（First Name）**：将 `Milton Friedman, 1955`、`Mark Dynarski, 2016`、`Joshua Cowen, 2008`、`Cecilia Rouse, 1998` 及表格内 `John Witte（2001...）`、`William Howell...与 Paul Peterson...（2006...）`、`Joshua Cowen（2008...）` 统一规范为姓氏+年份的标准 APA 7 括号引用（`Friedman, 1955`、`Dynarski, 2016`、`Cowen, 2008`、`Rouse, 1998`、`Witte, 2001`、`Howell & Peterson, 2006`），清除了由此产生的 5 条畸形外部引用键（`Cecilia Rouse, 1998`、`Joshua Cowen, 2008`、`Mark Dynarski, 2016`、`Milton Friedman, 1955`、`Rubin, 2003`）。
2. **统一 3 位及以上作者首次引用使用 `et al.`**：将 `Meroni, Vera-Toscano, & Costa, 2015`、`Kieft, Rijlaarsdam, & van den Bergh, 2008`、`Fyfe, Rittle-Johnson, & DeCaro, 2012`、`Hornickel, Zecker, Bradlow, & Kraus, 2012`、`Shakeel, Anderson, & Wolf, 2016`、`Abdulkadiroglu, Pathak, & Walters, 2015`、`Barnard, Frangakis, Hill, & Rubin（2003）` 全部统一为 APA 7 规范的 `et al.` 形式。
3. **分离人物双链与 APA 引文**：将 `[[Pasi Sahlberg|Sahlberg, 2017]]`、`[[Martin Carnoy|Carnoy, 2001]]`、`[[Diane Ravitch|Ravitch, 2013]]`、`[[Lee J. Cronbach|克隆巴赫]]（1957, 1975）` 等改为人物双链与独立规范 APA 引文并列（如 `[[Diane Ravitch|黛安·拉维奇]]，Ravitch, 2013`），确保 `citation_index.py` 完整扫描收录。

---

## 4. 外部引用 JSON 登记情况
依据 `scripts/citation_index.py` 既定机制，在可编辑登记表 `citation/external_identities.json` 中对照 `raw/Zhao_2018_TeachersCollegePress/References.txt` 核实并补齐第六章外部引用身份信息，再通过 `.venv/bin/python3 scripts/vault_index.py` 自动同步生成 `citation/citation_external.json`：

- **第六章共收录外部引用键**：**46 条**
- **本轮新增补齐 `title` / `doi` 登记**：**42 条**（含 `Meroni et al., 2015` 同步补齐 `doi: 10.1016/j.jpolmod.2015.02.006`）：
  `Abdulkadiroglu et al., 2015`、`Auguste et al., 2010`、`Barnard et al., 2003`、`Bettinger & Slonim, 2006`、`Bitler et al., 2015`、`Carnoy, 2001`、`Caspi & Bell, 2004`、`Chingos & Peterson, 2013`、`Chingos & Peterson, 2015`、`Corno et al., 2001`、`Cowen, 2008`、`Cronbach & Snow, 1981`、`Cronbach, 1957`、`Cronbach, 1975`、`Domina & Penner, 2013`、`Ebmeier & Good, 1979`、`Forster, 2016`、`Fowler, 2002`、`Friedman, 1955`、`Fuchs et al., 2014`、`Fyfe et al., 2012`、`Greene, 2011`、`Gronqvist & Vlachos, 2008`、`Hornickel et al., 2012`、`Howell & Peterson, 2006`、`Janicki & Peterson, 1981`、`Jin et al., 2010`、`Kieft et al., 2008`、`Krueger & Zhu, 2004`、`Lubienski, 2016`、`McKinsey & Company, 2007`、`Meroni et al., 2015`、`Mills & Wolf, 2016`、`Ravitch, 2013`、`Rice, 2003`、`Rouse, 1998`、`Sahlberg, 2017`、`Snow, 1978`、`Snow, 1991`、`Snow, 1992`、`Willingham, 2017`、`Witte, 2001`、`Wolf et al., 2013`（注：含上述 42 条新补齐项，其中 `Dynarski, 2016` 与 `Shakeel et al., 2016` 此前已有完整登记）。
- **未补齐项说明（2 条）**：`Green et al., 1999` 与 `Green, 2001` 仅见于原书图 6-1（改编自 Forster, 2016），未列入 `raw/Zhao_2018_TeachersCollegePress/References.txt`，遵循核实原则未凭空臆填篇名。
- **最终 `citation/` 索引状态**：
  - `citation/external_identities.json`：保留 17,933 条外部身份，缺 DOI/ISBN/篇名条目数由 8,243 条降至 **8,201 条**（净减少 42 条）。
  - `citation/citation_external.json`：已由 `scripts/citation_index.py` 自动重新生成，共计 17,908 条规范外部引用。

---

## 5. Lint 结果与例外 ID 说明
- **执行命令**：`.venv/bin/python3 scripts/vault_index.py && .venv/bin/python3 scripts/vault_lint.py`
- **执行结果**：退出码 `0`，`Summary: 0 error(s), 0 warning(s), 0 info item(s).`，未决写作审查项 `0`。
- **是否新增 `scripts/writing_exceptions.json` 例外 ID**：**否（0 个）**，且未修改 `scripts/` 下任何脚本代码。

DONE
