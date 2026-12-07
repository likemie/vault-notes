---
title: Study Population and Sample
aliases:
  - 研究总体与样本
  - study population
  - study sample
  - 目标总体
  - 研究样本
  - target population
summary: "量化研究中研究总体指推论目标全部人群，研究样本指实际检验的受试者子集，抽样目标是以最小化偏差的方式从总体选取样本以保障外部推论有效性。"
type: concept
domain: "research-methodology"
related_count: 18
related_level: 1
related_stars: "⭐"
related_color: "#bfdbfe"
tags:
  - method/sampling
  - quantitative-research
  - survey
related_concepts:
  - "[[Response Bias]]"
  - "[[Gatekeepers]]"
  - "[[Visible Learning]]"
  - "[[External Validity]]"
  - "[[Internal Validity]]"
related_theories: []
related_methods:
  - "[[Quantitative Research]]"
  - "[[Survey Research]]"
  - "[[Random Sampling]]"
  - "[[Sample Size Determination]]"
  - "[[Sampling Frame]]"
  - "[[Non-probability Sampling]]"
  - "[[Mixed Methods Research]]"
  - "[[Meta-analysis]]"
  - "[[Experimental Research]]"
  - "[[Convenience Sampling]]"
related_persons: []
related_facts:
  - "[[Gesamtschule]]"
related_arguments:
  - "[[Argument_Creswell_2022_SAGE]]"
  - "[[Argument_Kremers_2014_CooperativeLearning]]"
confidence: high
status: completed
created: 2026-06-01
updated: 2026-12-07
---

---

> [!def] Study Population and Sample
> **研究总体与样本（Study Population and Sample）** 是[[Quantitative Research|量化研究]]与[[Survey Research|调查研究]]中界定实证推论范围的一对基础范畴。研究总体（Study Population）指研究者旨在做出统计推论与理论概括的全部目标人群或分析单位集合；研究样本（Study Sample）则是指在研究中实际接受测验、调查或实验检验的受试者子集。抽样（Sampling）的核心目标在于资源与可行性约束下，以最小化系统偏差的方式从总体中抽取具有代表性的样本，进而支持研究者基于局部样本发现对总体特征做出合法的统计推断。[[Argument_Creswell_2022_SAGE|(Creswell & Creswell, 2022, Ch. 8)]]

> [!concept-lens|notitle] 概念透镜
> - **含义** 指向实证推论的目标全集（总体）与实际观测子集（样本）之间的映射与代表性对应关系。
> - **用途** 帮助研究者明确调查或实验结果的推广范围，评估抽样偏差、覆盖误差与非应答风险对推论效力的侵蚀。
> - **边界** 聚焦统计推断中的概率与非概率外推逻辑，不适用于质性个案研究基于理论饱和度或情境深度阐释的典型性选择。

> [!citation-card|notitle] 抽样推论的目标界定
> 研究总体指研究者旨在做出推论的全部人群（例如全世界所有护士），而研究样本指在调查研究中实际被检验的参与者子群（例如从本地五家医院抽取的护士）。[[Argument_Creswell_2022_SAGE|(Creswell & Creswell, 2022, Ch. 8)]]
>
> *A study population refers to all people you aim to make inferences about (e.g., all nurses across the world) whereas a study sample refers to the (sub)group of participants examined in the survey study (e.g., nurses drawn from five hospitals in your city).*

> [!boundary]- 概念边界
> - 不等于 [[Random Sampling|随机抽样]] — 总体与样本是关于分析对象范围的实体区分，随机抽样则是连接总体与样本的概率选择方法与技术手段。
> - 不等于 [[Response Bias|回应偏差]] — 样本界定属于研究设计与抽样方案阶段，回应偏差则发生在数据收集阶段，指实际作答者与未作答者之间由于系统性差异导致的样本偏离。
> - 不适用于理论抽样 — 扎根理论等质性研究遵循根据涌现概念指导资料收集的理论抽样逻辑，追求范畴饱和而非总体参数的统计代表性。

---

> [!contrast-table|notitle] 总体、抽样框与样本层级辨析
> | 层次与范畴 | 核心定义 | 操作载体与表现形态 | 潜在误差或偏差来源 |
> |---|---|---|---|
> | **目标总体（Target Population）** | 理论上希望做出推广推论的全部对象集合 | 抽象概念或制度人群（如全国初中英语教师） | 总体界定过于宽泛或操作化定义不明确 |
> | **抽样框（Sampling Frame）** | 可操作获取的总体成员名单或索引记录簿 | 官方登记册、工会名单、学校教职工名录 | 覆盖误差（名单遗漏、重复登记或包含不合格个体） |
> | **选定样本（Selected Sample）** | 依据特定抽样策略从抽样框中实际抽出的个体子集 | 抽样算法选取的名单列表或发放问卷清单 | 抽样误差（样本容量不足或分层比例失调） |
> | **回应样本（Respondent Sample）** | 实际完成调查并提供可用分析数据的受试者群体 | 最终进入统计分析数据库的有效个案记录 | 无应答偏差（特定特征受访者成比例拒答或流失） |

---

> [!feature] 抽样设计与实施的关键维度
> - **抽样决策五项要素** 研究者制定抽样策略时需综合权衡五项指标：基于统计效力分析确定的[[Sample Size Determination|样本容量]]、明确代表对象与参数特征的[[Sampling Frame|抽样框]]、受现实与制度条件约束的样本准入路径、采用概率还是[[Non-probability Sampling|非概率抽样]]的策略选择，以及量化、质性或[[Mixed Methods Research|混合方法]]研究设计的不同推论要求。
> - **抽样框界定与后加权技术** 抽样框界定的模糊或偏差是导致样本丧失代表性的主因。在数据收集后，研究者可通过后加权（Weighting）调整子群体在样本中的相对比例以纠正抽样失衡；面对极小规模亚群，可采用过度抽样（Over-sampling）提升分析效能并在合并计算时按比例缩减。
> - **准入障碍与守门人权力网络** 实证接触不仅取决于受试者自身意愿，还受到[[Gatekeepers|守门人]]（如校长、督学、工会组织）制度性许可与数据公开安全性的深层制约，研究者需提前规划正式与非正式准入沟通机制。[[Argument_Creswell_2022_SAGE|(Creswell & Creswell, 2022, Ch. 8)]]

> [!logic-map]- 要素关系
> ```mermaid
> flowchart TD
>     A["目标研究总体 (Target Population)"] --> B["抽样框名单界定 (Sampling Frame)"]
>     B --> C["抽样策略与方案 (概率/非概率设计)"]
>     C --> D["选定抽样样本 (Selected Sample)"]
>     D --> E["守门人准入与问卷发放 (Field Access)"]
>     E --> F["实际回应样本 (Respondent Sample)"]
>     F --> G["统计加权与推论分析 (Weighting & Inference)"]
>     G -.->|"合法统计推广 (External Validity)"| A
> ```

---

> [!concept-proposition] 命题一｜抽样设计通过最小化系统偏差保障样本向总体的统计推论有效性
> **统计推论与代表性保障机制** 探讨从总体向下推导样本的自上而下设计逻辑，以及抽样框精确度与样本容量对外部效度的决定作用。

> [!claim] [[Argument_Creswell_2022_SAGE|Creswell and Creswell (2022)]]
> **推论逻辑与自上而下抽样规范** 量化研究的信度与效度高度依赖从研究总体向下推导样本的规范流程。不成熟的研究往往采用自下而上的倒置操作，仅凭便利性选定最低受访者数量而未提前精确定义目标总体与抽样框，导致推论外推边界彻底模糊。通过严格界定抽样框、核算统计效力所需的适度样本量，并借助概率抽样使每个总体单元具有已知非零入选概率，研究者能够最大限度削减抽样误差，确保对总体参数的区间估计具有统计可靠性。[[Argument_Creswell_2022_SAGE|(Creswell & Creswell, 2022, Ch. 8)]]

> [!claim] Kremers, T.
> **元分析样本制度结构对跨国学制外推的边界约束** 托马斯·克雷默斯（Thomas Kremers）在审读《[[Visible Learning|可见的学习]]》在德国的传播误读时指出，二阶[[Meta-analysis|元分析]]样本的制度同质性直接制约其[[External Validity|外部效度]]边界：哈蒂研究汇总的英语国家基础研究样本几乎均取自一体化综合制学校体系（对应德国[[Gesamtschule|综合中学]]），因而在样本层面并不覆盖早期分流的德国多轨制学校结构；脱离该研究样本背景直接断言“改变德国学校结构对学习成绩影响微乎其微”，构成了无视样本总体边界的外推谬误。[[Argument_Kremers_2014_CooperativeLearning|(Kremers, 2014, p. 79)]]

---

> [!concept-proposition] 命题二｜样本准入可行性与守门人权力网络直接制约抽样策略的实际落地
> **田野准入与实施生态制约** 阐明制度守门人、参与者意愿以及数据披露伦理对抽样理论方案的现实限制。

> [!claim] [[Argument_Creswell_2022_SAGE|Creswell and Creswell (2022)]]
> **多重准入屏障与守门人博弈** 完美的抽样蓝图在田野执行中往往面临多重现实阻力。受试者可能因时间匮乏、敏感经历或法律保护而拒绝参与；更为关键的是，学校教育环境中的[[Gatekeepers|守门人]]（如学区主管、校董会、校长）掌控着研究者接触样本的实体通路与信息发布许可。忽视守门人协商或缺乏制度信任，会导致抽样落入低应答率困境，使原本设计的概率样本转变为产生系统性偏差的残缺样本。[[Argument_Creswell_2022_SAGE|(Creswell & Creswell, 2022, Ch. 8)]]

---

> [!contrast-table] 所有命题归纳
> | 命题类型 | 核心指向 | 适用情境 | 代表学者 |
> |---|---|---|---|
> | **统计推论与代表性** | 从目标总体严格推导样本并控制抽样框误差；警惕脱离元分析样本制度背景的跨国外推谬误。 | 调查研究、概率抽样评估、跨国元分析样本外推 | Creswell & Creswell；[[Argument_Kremers_2014_CooperativeLearning\|Kremers (2014)]] |
> | **准入可行性与守门人** | 协调守门人权力网络与实地阻碍，控制无应答偏差并维护数据伦理安全。 | 学校与组织田野研究、受保护人群调查、敏感议题数据采集 | Creswell & Creswell |

---

> [!dev-timeline] 概念演变脉络
> - **20 世纪初至 1930 年代：概率抽样理论确立** 统计学家 Neyman 等人建立分层与随机抽样数学框架，明确将样本均值作为总体参数无偏估计量的数理推论逻辑。
> - **1970–1990 年代：社会科学调查规范化** 大型跨国教育评估与社会调查普及，研究界高度强调抽样框的覆盖质量与无应答偏差检验标准。
> - **2000 年代至今：复杂抽样与加权修正普及** 面对现代调查应答率普遍下滑的困境，研究者结合混合方法设计，广泛应用事后分层、倾向得分加权及多阶段整群抽样以修补样本代表性。[[Argument_Creswell_2022_SAGE|(Creswell & Creswell, 2022, Ch. 8)]]

---

> [!debates|notitle] 学术争议
>
> > [!axis] 外部推广性与内部有效性的权衡取舍
> > 在实证研究设计中，不同方法范式对总体代表性与干预控制精度存在截然不同的优先级排序。
> >
> > - **[[Survey Research|调查研究设计]]** 优先追求研究总体与样本的对应严密性，强调通过概率抽样保障结论在现实世界中的推广力（[[External Validity|外部效度]]）。[[Argument_Creswell_2022_SAGE|(Creswell & Creswell, 2022, Ch. 8)]]
> > - **[[Experimental Research|实验研究设计]]** 优先保障因果推论的纯洁度（[[Internal Validity|内部效度]]），往往依赖高度同质化的实验室受试者或特定学校班级，容忍较低的总体普适性。

> [!warning|limits] 适用局限
> 教育研究中由于行政限制与资源约束，大量调查不得不依托特定学校或合作学区的[[Convenience Sampling|便利抽样]]展开，研究者不得将此类局域样本发现无条件推广至全体学生总体。抽样框名册陈旧容易引发严重的覆盖误差，且若调查应答率过低，即使抽样框完备亦会产生不可控的回应偏差。[[Argument_Creswell_2022_SAGE|(Creswell & Creswell, 2022, Ch. 8)]] 此外，在随机对照试验与大型元分析中，实际能够允许研究者长期驻校干预的样本往往具备配合实验的态度、资源以及与研究者之间的个人信任关系，因此实际研究总体更接近便利样本而非目标总体的随机样本，从而把选择偏倚重新带回跨人群外推（[[Argument_Cowen_2019_ERE|Cowen, 2019]]；Fortin et al., 2006）。

---

> [!entry-map] 条目关联
>
> | 条目 | 类型 | 关系 |
> |:---|:---|:---|
> | [[Quantitative Research]] | 方法 | 总体与样本区分构成量化实证研究统计推断的逻辑前提。 |
> | [[Survey Research]] | 方法 | 调查研究高度依赖严谨的抽样设计以建立外部效度。[[Argument_Creswell_2022_SAGE\|(Creswell & Creswell, 2022, Ch. 8)]] |
> | [[Sampling Frame]] | 方法 | 操作化界定总体成员的登记簿册，是抽样抽取的实际直接来源。 |
> | [[Random Sampling]] | 方法 | 赋予总体中每个个体同等入选几率的经典抽样手段。 |
> | [[Sample Size Determination]] | 方法 | 依据统计功效与置信水平确定样本容量规模的测算程序。 |
> | [[Non-probability Sampling]] | 方法 | 在无法获取完备抽样框或资源有限时采取的替代性抽样策略。 |
> | [[Convenience Sampling]] | 方法 | 常见但代表性受限的非概率抽样方式，易削弱结论推广力。 |
> | [[Meta-analysis]] | 方法 | 二阶合成研究中原始研究样本的制度结构共同限定了结论的跨国外推边界（[[Argument_Kremers_2014_CooperativeLearning\|Kremers, 2014, p. 79]]）。 |
> | [[External Validity]] | 概念 | 样本代表性与抽样无偏性直接决定的研究结论外推范围。 |
> | [[Gatekeepers]] | 概念 | 掌握目标群体接触权限的组织权力角色，直接制约抽样可达性。 |
> | [[Response Bias]] | 概念 | 实际回应者与拒答者系统性差异导致的样本失真现象。 |
> | [[Gesamtschule]] | 事实 | 英语综合制学校样本在德国教育制度中的对应参照形态。 |

---

> [!evidence-grid-a|notitle] 相关研究索引
> - [[Argument_Creswell_2022_SAGE|Creswell and Creswell (2022)]] — 详尽解析量化调查研究中从研究总体、抽样框到实际样本的推论逻辑，提出五大抽样决策要素与方法论报告标准。
> - [[Argument_Kremers_2014_CooperativeLearning|Kremers (2014)]] — 以英语综合制学校样本不可直接外推至德国多轨制为例，揭示二阶元分析研究样本的制度边界约束（p. 79）。
> - [[Argument_Cowen_2019_ERE|Cowen (2019)]] — 指出即使是最大规模的随机对照试验元分析，其实际可及研究人群仍多具便利样本特征而非目标总体的随机样本，限制了跨情境外推。
