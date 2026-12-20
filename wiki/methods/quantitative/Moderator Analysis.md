---
title: Moderator Analysis
aliases:
  - 调节变量分析
  - 调节效应分析
summary: "元分析中识别和检验研究间效果变异来源的统计方法，通过考察研究特征、干预变体与群体情境对效应量大小的影响解释异质性，并辨明二阶汇总省略调节检验带来的失真边界。"
type: method
method_type: quantitative
method_family: "quantitative"
method_related_count: 41
method_related_level: 4
method_related_stars: "💎⭐"
method_related_color: "#dcfce7"
cssclasses:
  - method-manual
tags:
  - moderator-analysis
  - meta-analysis
  - heterogeneity
  - effect-size
  - method/quantitative
related_concepts:
  - "[[Variable]]"
  - "[[Interaction Effect]]"
  - "[[Sampling Error]]"
  - "[[Heterogeneity]]"
  - "[[Unit of Analysis]]"
  - "[[Epistemology]]"
  - "[[Primary and Secondary Documents]]"
  - "[[Visible Learning]]"
  - "[[Document]]"
  - "[[Creativity]]"
  - "[[Critical Thinking]]"
  - "[[Measurement Alignment]]"
  - "[[Epistemic Cognition]]"
  - "[[Student-Teacher Relationship]]"
  - "[[Creative Classroom Environment]]"
  - "[[Homework]]"
  - "[[Total Factor Productivity]]"
related_theories: []
related_methods:
  - "[[Meta-analysis]]"
  - "[[Effect Size]]"
  - "[[Three-Level Meta-Analysis]]"
  - "[[Meta-meta-analysis]]"
  - "[[Cochran's Q Test]]"
  - "[[Meta-regression]]"
  - "[[Hierarchical Linear Model]]"
  - "[[Random Assignment]]"
  - "[[Triangulation]]"
  - "[[Research Synthesis]]"
  - "[[Ordinary Least Squares]]"
  - "[[Fixed-Effect Model]]"
related_instruments:
  - "[[Framework for Teaching]]"
related_persons:
  - "[[Tina Seidel]]"
  - "[[Richard J. Shavelson]]"
  - "[[John Hattie]]"
related_arguments:
  - "[[Argument_Higgins_2016_ROE]]"
  - "[[Argument_Pant_2014_VisibleEvidence]]"
  - "[[Argument_Berliner_2002_ER]]"
  - "[[Argument_Park_2026_TSC]]"
  - "[[Argument_Cartiff_2021_JEP]]"
  - "[[Argument_Hattie_Hamilton_2018_Corwin]]"
  - "[[Argument_Qian_Cao_2026_EDR]]"
  - "[[Argument_Zhao_Liu_2026_EDR]]"
confidence: high
status: active
created: '2026-06-08'
updated: 2026-12-20
---

> [!def] Moderator Analysis
> **调节[[Variable|变量]]分析（Moderator Analysis，又称[[Interaction Effect|调节效应]]分析）** 是[[Meta-analysis|元分析]]中用于识别并检验研究间[[Effect Size|效应量]]变异来源的统计方法。当汇总分析揭示各原始研究的效应量存在超出[[Sampling Error|抽样误差]]预期的显著离散（即[[Heterogeneity|异质性]]）时，调节变量分析通过考察研究方法、干预实施形态、研究时空或学习者背景等调节特征如何关联于更大或更小的效应量，从而解释异质性成因并回答“在何种条件下效果更佳”（[[Argument_Higgins_2016_ROE|Higgins, 2016, p. 32]]; [[Argument_Pant_2014_VisibleEvidence|Pant, 2014, p. 138]]）。

> [!method-scope] 方法范围
> - **研究对象** 存在研究间效应离散的一阶[[Meta-analysis|元分析]]、[[Three-Level Meta-Analysis|三水平元分析]]或跨元分析的[[Meta-meta-analysis|二阶元分析]]数据集。
> - **问题类型** 异质性来源解释、亚组效应比较、干预边界条件识别与竞争性方法假说检验。
> - **[[Unit of Analysis|分析单位]]** 纳入元分析的独立原始研究或效应量估计记录。
> - **输出形式** 亚组平均效应量、[[Cochran's Q Test|Q 检验]]组间差异统计量（$Q_B$ / $Q_M$）或[[Meta-regression|元回归]]斜率系数及解释方差比例。

> [!citation-card] [[Tina Seidel|赛德尔]]与[[Richard J. Shavelson|沙维尔森]]论教学效能元分析的调节探索定位
> 元分析的首要任务在于捕捉情境与结果上的差异、呈现细致的教学效能发现，以取代对教学所谓单一真实效应的估测与追寻。（[[Argument_Pant_2014_VisibleEvidence|Pant, 2014, p. 138]]，转引自 Seidel & Shavelson, 2007, p. 485）
>
> *Instead of estimating and searching for the true effect of teaching on learning, the role of meta-analysis primarily would be to capture context and outcome variation in reporting nuanced findings of teaching effectiveness.*

---

> [!method-position] [[Epistemology|认识论]]与方法定位
> - **知识观** 承认社会与教育干预嵌在多重情境与普遍[[Interaction Effect|交互作用]]构成的多层因果网络中（[[Argument_Berliner_2002_ER|Berliner, 2002]]）；反对追寻脱离语境的单一“真实效应量”，主张将平均效应量作为考察条件变异的探索性起点（[[Argument_Pant_2014_VisibleEvidence|Pant, 2014, pp. 135–138, 145]]）。
> - **研究者判断** 候选调节变量的理论遴选、编码口径界定（如测验类型、实施时长、对照基线）、亚组切分方式及亚组对比模型选择高度依赖研究者的领域理论判断。
> - **有效性标准** 研究间异质性是否经统计检验确证存在、调节模型是否具备足够样本统计功效，以及调节发现能否经受高水平多变量或[[Hierarchical Linear Model|多层线性模型]]单篇研究的交叉验证（[[Argument_Higgins_2016_ROE|Higgins, 2016, p. 38]]; [[Argument_Pant_2014_VisibleEvidence|Pant, 2014, p. 139]]）。
> - **不声称回答的问题** 调节分析本质上检视的是研究特征与效应量之间的观察性相关，不能自动等同于调节变量自身的[[Random Assignment|随机化]]因果效应，常面临多个研究特征彼此共线混淆的限制。

> [!method-stack] 方法层级
> - **研究设计** 一阶[[Meta-analysis|元分析]]、[[Three-Level Meta-Analysis|三水平元分析]]及规范化[[Meta-meta-analysis|二阶元分析]]。
> - **数据收集** [[Primary and Secondary Documents|原始文献]]编码表（提取学生年龄、学段、学习时长、培训支持、测量工具类型、学校分流轨道与研究年代等特征）。
> - **分析方法** 亚组分析、[[Cochran's Q Test|Q 检验]]、[[Meta-regression|元回归]]。
> - **辅助技术** 异质性检验（$Q$、$I^2$）、统计功效评估及与多层纵向单篇研究的三角交叉核查。

---

> [!proc] 通用程序
> 1. **检测[[Heterogeneity|异质性]]并判定解释分岔** 汇总各研究效应量后先检验方差离散度：若各研究结果大体一致（低方差），汇总均值可视作实际效应的可靠估计；一旦方差显著，仍将均值视作真实效应即缺乏学术依据，必须转入调节变量分析（[[Argument_Pant_2014_VisibleEvidence|Pant, 2014, p. 138]]）。
> 2. **基于理论选择候选调节变量** 从研究方法差异（如对照类型、测量工具是主观评定还是客观统考）、干预概念界定与实施变体（如学习时长、培训支持、特定资源使用）、研究时空坐标（研究年份与国别地区）及受试群体构成等维度设定编码变量（[[Argument_Higgins_2016_ROE|Higgins, 2016, p. 32]]）。
> 3. **实施亚组检验或[[Meta-regression|元回归]]** 按分类变量开展亚组效应对比与 [[Cochran's Q Test|Q 检验]]，或纳入连续调节变量及交互项拟合元回归模型，检验研究特征与效应量之间的统计关联（[[Argument_Park_2026_TSC|Park et al., 2026]]）。
> 4. **交叉核验并报告情境边界** 报告解释异质性的显著调节变量及其未解释残余方差；在教育领域将调节发现对照方法严谨的多层单篇研究（如 Trautwein et al., 2009 对瑞士学校轨道与先前成绩的检验），防范双变量混淆导致的因果误判（[[Argument_Pant_2014_VisibleEvidence|Pant, 2014, pp. 138–139]]）。

---

> [!method-fit] 适用判断
> - **适合使用**
>   - 当[[Meta-analysis|元分析]]发现研究间存在实质性[[Heterogeneity|异质性]]、需要辨明“在何种条件下效果更好”时；例如针对语音教学的三项元分析分别得出 $0.41$、$0.27$ 与 $0.30$ 的汇总效应量，分歧主要源自对起始年龄以及综合语音与分析语音对比等调节变量的不同发现（[[Argument_Higgins_2016_ROE|Higgins, 2016, p. 32]]）。
>   - 在具备多重背景因素、普遍交互作用与短半衰期的教育研究中（[[Argument_Berliner_2002_ER|Berliner, 2002]]），将调节分析作为探讨实施边界条件和打破什么有效单一处方迷思的探索性起点（[[Argument_Pant_2014_VisibleEvidence|Pant, 2014, pp. 135–138, 144–145]]）。
>   - Hattie (2015) 亦主张元分析的价值在于迫使教育者追问哪些年龄、学段、文化、先前成绩与结果测量类型会改变效应量，有别于停留在单一总均值上（[[Argument_Higgins_2016_ROE|Higgins, 2016, p. 42]]）。
> - **谨慎使用**
>   - 纳入研究数量偏少（统计功效不足）或原始研究报告调节特征缺失严重时（Valentine et al., 2010；[[Argument_Higgins_2016_ROE|Higgins, 2016, p. 38]]）。
> - **不适合使用**
>   - 仅依靠简单双变量[[Effect Size|效应量]]跨研究回归来取代学校系统内部[[Hierarchical Linear Model|多层线性模型]]（例如仅凭元分析调节难以剥离嵌套在班级与学校轨道之间的层级混淆；[[Argument_Pant_2014_VisibleEvidence|Pant, 2014, pp. 138–139]]）。

---

> [!method-limits] 方法局限
> - **统计功效偏低** 当纳入元分析的原始研究数量有限时，调节变量分析往往统计检验力不足，容易遗漏真实存在的[[Interaction Effect|调节效应]]（Valentine et al., 2010；[[Argument_Higgins_2016_ROE|Higgins, 2016, p. 38]]）。
> - **高阶调节交互难以建模** 多个调节变量之间普遍存在共线性与复杂交互作用，难以在常规一阶元分析回归框架内充分拆解。
> - **二阶元分析的信息流失与层级跳过** 在[[Meta-meta-analysis|元-元分析]]层面，一阶元分析内部的调节发现往往在二次聚合时丢失（[[Argument_Higgins_2016_ROE|Higgins, 2016, p. 44]]）。[[Argument_Pant_2014_VisibleEvidence|Pant (2014, pp. 142–143)]] 对《[[Visible Learning|可见的学习]]》审计证实，[[John Hattie|哈蒂]]虽在原则上主张不事前剔除[[Document|文献]]而依靠调节分析解释异质性，在各章也偶有转述一阶调节结果，却在二阶层面彻底跳过元分析间异质性披露与时代调节检验（如从 1980 年代至新近研究的演变），并用气压计单一均值掩盖中间结构层级。
> - **补救方式** 采用[[Three-Level Meta-Analysis|三水平元分析]]与元回归保留研究内多重效应量（[[Argument_Park_2026_TSC|Park et al., 2026]]），在二阶综合中强制披露各一阶元分析间异质性及年代差异，并结合高水平多层单篇研究进行[[Triangulation|三角互证]]（[[Argument_Pant_2014_VisibleEvidence|Pant, 2014, pp. 139, 143]]）。

---

> [!entry-map] 相关理论与方法
>
> | 条目 | 类型 | 关系 |
> |:-----|:-----|:-----|
> | [[Heterogeneity]] | 概念 | 统计前提：研究间存在超出抽样误差的异质性是启动调节分析的直接动因。 |
> | [[Interaction Effect]] | 概念 | 理论本质：调节分析旨在量化不同研究特征或实施条件与干预措施的交互效应。 |
> | [[Meta-analysis]] | 上位方法 | 调节分析所依附的定量[[Research Synthesis\|证据综合]]框架，决定其能否从均值汇总转向条件分化解释。 |
> | [[Meta-regression]] | 核心技术 | 在连续或多元调节变量下检验研究特征与效应量回归关系的定量实现工具。 |
> | [[Cochran's Q Test]] | 前置检验 | 检验研究间异质性（$Q$）与亚组间差异显著性（$Q_B$）的基础统计检验量。 |
> | [[Meta-meta-analysis]] | 边界参照 | 二阶聚合若跳过元分析间调节检验易丢失一线调节信息并制造虚假真实效应（[[Argument_Pant_2014_VisibleEvidence\|Pant, 2014]]）。 |
> | [[Hierarchical Linear Model]] | 互补方法 | 依托精细多层个体数据校验元分析调节盲区、识别班级与个体层级混淆的单篇研究工具（[[Argument_Pant_2014_VisibleEvidence\|Pant, 2014]]）。 |
> | [[Visible Learning]] | 应用与批判案例 | 宣称重视调节分析却在二阶聚合中省略元分析间异质性与年代调节检验的典型争议体系。 |

---

> [!evidence-grid-a] 相关研究索引
> - [[Argument_Higgins_2016_ROE|Higgins (2016)]] — 界定元分析调节变量分析的程序、统计功效局限及在二阶元分析中的调节信息流失（pp. 32, 38, 42, 44）。
> - [[Argument_Pant_2014_VisibleEvidence|Pant (2014)]] — 确立高异质性下开展调节分析的必要性，批判《可见的学习》在二阶层面跳过元分析间调节与年代检验（pp. 138–145）。
> - [[Argument_Park_2026_TSC|Park et al. (2026)]] — 在三水平元分析中通过元回归检验测量类型、学段、年龄、地区与发表年份对[[Creativity|创造力]]与[[Critical Thinking|批判性思维]]相关的调节作用。
> - [[Argument_Cartiff_2021_JEP|Cartiff et al. (2021)]] — 运用 [[Cochran's Q Test|Q 检验]]比较[[Framework for Teaching|教学框架]]、理论模型、[[Measurement Alignment|测量对齐]]程度与学段对[[Epistemic Cognition|认识论认知]]干预效应的调节差异。
> - [[Argument_Hattie_Hamilton_2018_Corwin|Hattie and Hamilton (2018)]] — 强调元分析须引入调节变量检验跨年龄、学科与国别差异，并在效应量存在实质性离散时深入检索调节变量以提高分析精度（pp. 45–47）。
> - [[Argument_Qian_Cao_2026_EDR|钱佳和曹义兰 (2026)]] — 对解释变量与调节变量中心化后构建 [[Ordinary Least Squares|OLS]] 交互项，检验[[Student-Teacher Relationship|师生关系]]（0.043*）、[[Creative Classroom Environment|创造性课堂环境]]（0.014**）与[[Homework|作业]]负担（-0.029*）对科学成绩转化创新能力的调节效应。
> - [[Argument_Zhao_Liu_2026_EDR|赵红霞和刘畅 (2026)]] — 在双向[[Fixed-Effect Model|固定效应模型]]中引入一体化与[[Total Factor Productivity|全要素生产率]]及区域虚拟变量的交互项，证实正向调节（$0.188^{**}$）及东部（$0.679^{*}$）、中部（$0.340^{**}$）与西部不显著的异质性。
