# 任务执行结果：Zhao (2018) 第 6 章入库处理

## 1. 识别的文本类型与工作流
- **原稿路径**：`raw/Zhao_2018_TeachersCollegePress/Ch06_SchoolVouchers.txt`（对应 Yong Zhao, 2018, *What Works May Hurt: Side Effects in Education*, Teachers College Press, 第 6 章 *From When Is It Effective to Who Gets Hurt: When Vouchers Don’t Work*, pp. 122–141）。
- **识别类型**：学术专著单章（`type: argument`、`subtype: monograph`、`publication_type: book-chapter`），沿用该书已建立的 `chapter-arguments` 拆章入库粒度（与同书第 1–5 章一致，遵循 `schema/schema-monograph.md` 与 `vault-schema.md`）。

## 2. 新增与修改文件清单

### 新增文件
1. `wiki/arguments/books/Zhao_2018_TeachersCollegePress/Argument_Zhao_2018_TeachersCollegePress_Ch06.md`
   - 完成第 6 章完整论点笔记：涵盖瑞典教师认知与社交能力纵向研究（Gronqvist & Vlachos, 2008）对麦肯锡“前三分之一”招聘处方的证伪、克隆巴赫与斯诺开创的能力倾向—处理交互作用（ATI）传统及其三条教训、五项课堂与辅助技术负向交互实证，以及对 Forster（2016）18 项随机分配教育券研究与多城市追踪数据的情境、学生、家长、学科四重变异拆解；附 Mermaid 论证逻辑链、核心数据卡、关键引文卡、图 6-1 占位及自述局限。

### 修改文件
1. `wiki/arguments/books/Zhao_2018_TeachersCollegePress/Argument_Zhao_2018_TeachersCollegePress.md`
   - 在 `[!textbook-overview]` 章节导航表中为第 6 章补全 `[[Argument_Zhao_2018_TeachersCollegePress_Ch06|...]]` 双向链接并更新章节概要。
2. `wiki/concepts/educational-leadership-administration/School Vouchers.md`
   - 由原 MetaX 草稿（`status: draft`）补全为正式概念条目（`status: active`），新增 `[!def]`、`[!concept-lens]`、`[!concept-proposition]`、Zhao（2018, Ch. 6）四重变异 `[!claim]`、`[!entry-map]` 与 `[!evidence-grid-a]`，完整保留原有 `[!metax-divider]` 与 `[!metax]` 数据块。
3. `wiki/concepts/learning-science-cognitive-science/Aptitude-treatment Interactions.md`
   - 增量补充 Zhao（2018, Ch. 6）关于 ATI 三重教训及课堂负向交互实证的 `[!claim]`，并将 `[!evidence-grid-a]` 中同书第 5、6 章合并为单一顶层来源条目。
4. `wiki/concepts/educational-policy-reform/Side Effects.md`
   - 在命题一下增量补充 Zhao（2018, Ch. 6）关于个体变异、ATI 与教育券人群层面“谁受伤害”副作用的 `[!claim]`，并更新 `[!evidence-grid-a]` 章节索引。
5. `wiki/persons/us/Lee J. Cronbach.md`
   - 在 `[!timeline]` 中补入 1957 年演说开创 ATI 传统与 1975 年反思高阶交互的节点，并在 `[!entry-map]` 中补入与 `[[Aptitude-treatment Interactions]]` 的关联。
6. 索引脚本自动更新的派生索引文件（由 `scripts/vault_index.py` 生成）：`wiki/index.json`、`wiki/index.md`、`wiki/concepts/index.md`、`wiki/arguments/index.md`、`citation/external_identities.json`、`citation/citation_external.json` 等。

## 3. 脚本运行与 Lint 输出
- 未修改 `scripts/` 目录下任何脚本。
- 运行命令：`.venv/bin/python3 scripts/vault_index.py && .venv/bin/python3 scripts/vault_lint.py`
- **首轮检查结果**：退出码 `1`，`Summary: 1 error(s), 11 warning(s), 50 info item(s).`（含 9 项写作待审查告警、1 项 `FIGURE_NO_IMAGE`、1 项 `STAT_CARDS_TITLE_TEXT`、1 项 `RELATED_RESEARCH_DUPLICATE_BOOK`）。
- **二轮检查结果**：退出码 `1`，`Summary: 0 error(s), 1 warning(s), 50 info item(s).`（仅余图 6-1 占位行中“原文”二字触发 1 项 `ACADEMIC_SELF_REFERENCE`）。
- **终轮检查结果**：退出码 `0`，`Summary: 0 error(s), 0 warning(s), 50 info item(s).`（全部阻断项、`ERROR`、`WARN` 及写作待审查项均已清零；50 条 `INFO` 均为库外二手引文缺少 DOI/ISBN/篇名的常规提示）。

## 4. 针对 Lint 告警所做的改写
1. **图表占位规范化**：将 `Argument_Zhao_2018_TeachersCollegePress_Ch06.md` 中 `[!figure]-` 内容改为 `图 6-1：按地区划分的择校参与者学业结果效应性质（待上传）`，同时消除 `FIGURE_NO_IMAGE` 与 `ACADEMIC_SELF_REFERENCE`（“原文”）。
2. **数值卡子标题规范化**：将 `[!stat-cards]` 中 `6 / 8 / 2 / 2（共 18 项）` 改为 `6 / 8 / 2 / 2`，将“共 18 项”移入释义文本，消除 `STAT_CARDS_TITLE_TEXT`。
3. **黑话与自指表达改写**：
   - 将 Ch06、`School Vouchers.md`、`Side Effects.md` 中的“跃升者 / 跃升”改写为“大涨者 / 大幅上升”；
   - 将 Ch06 中的“奠基与演进”改写为“起源与演进”；
   - 将 Ch06 中的“密切合作者”改写为“长期同事”（消除子串“作者”触发的 `ACADEMIC_SELF_REFERENCE`）；
   - 将 `School Vouchers.md` 中的“倒逼公立学校提质”改写为“促使公立学校提升质量”。
4. **否定转折句式改写**：将 Ch06 教训一中的“很少表现为……，而是……”改写为直接肯定陈述（“现实教育中，多项处理变量与多项个体变量会在长时间跨度内交织形成高阶交互，远超单一处理与单个性向的一阶交互”），消除 `ACADEMIC_NEGATIVE_CONTRAST`。
5. **同书研究索引合并**：将 `Aptitude-treatment Interactions.md` 底部 `[!evidence-grid-a]` 中的 Zhao（2018）第 5 章与第 6 章合并为一条顶层来源条目，消除 `RELATED_RESEARCH_DUPLICATE_BOOK`。

## 5. 例外清单状态
- **新增 `scripts/writing_exceptions.json` ID 数量**：`0`（全部写作审查告警均通过改写表达直接清零，未添加任何例外 ID）。

DONE
