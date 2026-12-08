---
title: Clear Box Evaluation
aliases:
  - 清晰箱评估
  - 白箱评估
  - Clear-Box Evaluation
summary: "嵌入项目实施全周期的实时混合方法评估取向，追问“对谁、在何种情境、以何种程度、如何有效”，通过追踪可微调特征的变动后果实现“边试边学”与结构化调试，以克服传统黑箱与灰箱评估的滞后与认知偏误。"
type: method
method_type: mixed
method_family: "mixed"
method_related_count: 29
method_related_level: 2
method_related_stars: "⭐⭐"
method_related_color: "#fef3c7"
cssclasses:
  - method-manual
tags:
  - method/evaluation
  - mixed-methods
  - implementation-science
  - evidence-based-education
related_concepts:
  - "[[Formative Assessment]]"
  - "[[Alienation]]"
  - "[[Unit of Analysis]]"
  - "[[Scaling Up]]"
  - "[[Epistemology]]"
  - "[[Reliability]]"
  - "[[Cognitive Bias]]"
  - "[[Academic Achievement]]"
  - "[[Heterogeneity]]"
  - "[[Student Attitude]]"
  - "[[Performance Indicators]]"
  - "[[Implementation Science]]"
  - "[[Paradigm]]"
related_theories:
  - "[[Realist Evaluation]]"
related_methods:
  - "[[Mixed Methods Research]]"
  - "[[Process Tracing]]"
  - "[[Pre-test and Post-test]]"
  - "[[Randomised Controlled Trials]]"
  - "[[Meta-analysis]]"
  - "[[Mixed Methods Evaluation Design]]"
  - "[[Classroom Observation]]"
  - "[[Questionnaire]]"
  - "[[Effect Size]]"
  - "[[Wiggle Tool]]"
  - "[[Focus Group]]"
  - "[[Inter-Rater Reliability]]"
  - "[[Black Box RCTs]]"
  - "[[Implementation and Process Evaluation]]"
related_instruments: []
related_persons: []
related_facts: []
related_arguments:
  - "[[Argument_Hamilton_Hattie_2021_Corwin]]"
confidence: high
status: draft
created: 2026-12-08
updated: 2026-12-08
---

---

> [!def] Clear Box Evaluation
> **清晰箱评估（Clear Box Evaluation）** 是一种将[[Formative Assessment|形成性评估]]嵌入干预项目实施全周期的实时[[Mixed Methods Research|混合方法]]评估取向。区别于仅追问“是否有效”的黑箱评估以及依赖主观感知的灰箱评估，清晰箱评估核心追问“对谁、在何种情境、以何种程度以及如何有效”，围绕干预方案中每一项可调整或可微调的实施特征开展细粒度剖析，借由实时数据持续开展结构化调试与迭代修正。[[Argument_Hamilton_Hattie_2021_Corwin|(Hamilton & Hattie, 2021, pp. 34–37)]]

> [!method-scope] 方法范围
> - **研究对象** 复杂教育改进项目中的可微调实施特征、各亚群体的差[[Alienation|异化]]响应机制以及实时过程变化数据。
> - **问题类型** 适合回答“干预对哪类学生或教师有效、在何种情境条件下奏效、作用程度如何以及经由何种机制起效”等机制解析与实时调试问题。[[Argument_Hamilton_Hattie_2021_Corwin|(Hamilton & Hattie, 2021, p. 36)]]
> - **[[Unit of Analysis|分析单位]]** 干预项目内部的可微调特征要素、学校或学区实施现场以及特定受益亚群体。
> - **输出形式** 针对各实施特征变动后果的即时诊断证据、竞争性改进理论的修正依据以及用于跨站点[[Scaling Up|规模化]]的适配方案。

> [!citation-card] 等待是一种过错：实时情境评估的必要性
> 在传统的实施周期中，评估数据在末尾才被收割并审视，最终汇成一份厚重的外部评估报告以总结经验教训。但我们的核心信息是：等待是一种过错。不可判定问题意味着我们完全无法预知在情境 A 获得的教训是否对情境 B 有丝毫价值。因此，既然投入精力收集评估数据，就应当在收集数据的同一情境中尽快使其发挥作用。[[Argument_Hamilton_Hattie_2021_Corwin|(Hamilton & Hattie, 2021, p. 37)]]
>
> *In traditional implementation cycles, the evaluation data are harvested and reviewed at the end. This culminates in a weighty external evaluation report that details lessons learned. But our key message is that it’s a sin to wait. The undecidable problem means that we have absolutely no idea whether the lessons learned in context A would be relevant in the slightest for context B. So if we are going to bother collecting evaluation data, we should put them to work as quickly as possible in the context in which they are being collected.*

---

> [!method-position] [[Epistemology|认识论]]与方法定位
> - **知识观** 借鉴哥德尔与图灵的“不可预先判定问题”（Undecidable Problems；Hofstadter, 1999），认为多种改进理论或实施微调组合在特定学校现场何者奏效无法仅凭异地过往数据提前判定，唯有在实施现场边行动、边观察、边记录方能确知。[[Argument_Hamilton_Hattie_2021_Corwin|(Hamilton & Hattie, 2021, pp. 35, 37)]]
> - **研究者角色** 在大型项目中由受过专业训练的评估人员加入改进团队，与一线教师和项目管理者协同检视实时数据，提出关于有效要素与失效环节的假说，开展德博拉·艾尔（Eyre, 2007/2016）所称的“结构化调试”（Structured Tinkering）或普里切特等人（Pritchett et al., 2013）所称的“边试边学”（Crawl and Learn）。
> - **有效性标准** [[Process Tracing|过程追踪]]与结果指标的效度与[[Reliability|信度]]平衡、对逆向激励与[[Cognitive Bias|认知偏误]]（如沉没成本谬误、从众效应、安慰剂效应）的防范能力，以及评估反馈向实践调整转化的时效性。
> - **不声称回答的问题** 不承诺仅凭一次终端[[Pre-test and Post-test|后测]]即可给出跨情境通用的终局因果定论；不替代前置[[Randomised Controlled Trials|随机对照试验]]（Randomised Controlled Trials, RCT）或[[Meta-analysis|元分析]]建立宏观净因果效应。

> [!method-stack] 方法层级
> - **研究设计** 嵌入项目生命周期的多阶段[[Mixed Methods Evaluation Design|混合方法评估设计]]（如 G.O.L.D. 模型第四阶段“回溯评估”）。
> - **数据收集** 定期标准化[[Classroom Observation|课堂观察]]、常规[[Academic Achievement|学业成绩]]测评、教师与领导心智[[Questionnaire|问卷]]、学生与家长感知反馈以及参与者满意度调查。[[Argument_Hamilton_Hattie_2021_Corwin|(Hamilton & Hattie, 2021, p. 37)]]
> - **分析方法** 针对可微调要素的细粒度对比分析、前[[Pre-test and Post-test|后测]][[Effect Size|效应量]]追踪、亚群体[[Heterogeneity|异质性]]检验及改进理论迭代修正。
> - **辅助技术** [[Wiggle Tool|微调工具]]特征矩阵、反作弊与逆向激励审查表以及多维成功指标基准追踪表。

---

> [!contrast-table] 黑箱、灰箱与清晰箱评估对比（p. 36）
> | 评估类型 | 核心追问 | 方法特征与局限 |
> |---|---|---|
> | **黑箱评估（Black Box Evaluation）** | 是否有效？ | 收集前[[Pre-test and Post-test\|后测]]成绩、[[Student Attitude\|态度]]问卷或编码观察计算效应量（可设对照组排除安慰剂效应），但无法揭示内部哪个环节起效，且常需至少 12 个月才见分晓，期间团队处于盲目推进状态。 |
> | **灰箱评估（Grey Box Evaluation）** | 是否有效及人们为何认为有效？ | 结合黑箱量化与[[Focus Group\|焦点小组]]、访谈及开放文本调查推断有效环节，但质性资料依赖参与者主观感知，易受沉没成本谬误、从众效应与轶事谬误干扰。 |
> | **清晰箱评估（Clear Box Evaluation）** | 对谁、在何种情境、以何种程度、如何有效？ | 与方案设计阶段的微调测试直接挂钩，对每个可微调要素及其变动后果开展细粒度剖析与思想实验，借实时数据持续迭代。 |

---

> [!proc] 通用程序
> 1. **前置评估嵌入与指标锁定** 在项目设计阶段即同步确立可测量的成功指标、基线值与分阶段目标，并排查考勤造假或示范课排练等逆向激励风险。[[Argument_Hamilton_Hattie_2021_Corwin|(Hamilton & Hattie, 2021, pp. 30–31, 34)]]
> 2. **关联可微调特征建构假设** 将评估数据采集直接绑定至[[Wiggle Tool|微调工具]]拆解出的各项实施特征（如培训间隔、督导方式），预设不同变体可能引发的过程变化。
> 3. **高频采集多源实时数据** 在项目实施过程中定期组合使用课堂观察、学业测评与态度问卷，避免等到结项才一次性收割数据。
> 4. **协同复盘与实时结构化调试** 团队定期检视实时数据，识别有效成分与失效环节，动态调整步频与实施变体，保留有效做法并舍弃无效部分。[[Argument_Hamilton_Hattie_2021_Corwin|(Hamilton & Hattie, 2021, pp. 37, 41)]]

> [!method-stack] 整合设计
> - **设计类型** 嵌入式多阶段混合方法设计，将定量[[Performance Indicators|绩效指标]]追踪与过程特征变动分析同步整合于同一评估周期。
> - **先后顺序** 在需求诊断与竞争性改进理论建立阶段即预设评估框架，实施期间并行采集量化进展与质性过程线索，持续回流修正实施变体。
> - **整合点** 将定量监测揭示的进展异常（如特定年级男生出勤改善停滞）直接对应至具体微调特征与本地因果假说，指导下一周期的特征调整。
> - **整合逻辑** 通过定量效应追踪控制主观偏误，并以可微调特征分析打破传统黑箱评估对内部机制的遮蔽。

---

> [!method-fit] 适用判断
> - **适合使用** 在异质性高、因果机制复杂的多校或学区教育改进项目中，需要边实施边调试方案以达成跨站点成效保真度（Fidelity of Impact）。[[Argument_Hamilton_Hattie_2021_Corwin|(Hamilton & Hattie, 2021, pp. 36–40)]]
> - **谨慎使用** 缺乏专业评估人员支持或数据采集基础设施薄弱的学校团队，须警惕评估工具本身的信效度陷阱（如观察者间信度不足或问卷反馈与实际行为脱节）。
> - **不适合使用** 仅需在高度同质化、流程完全固化的简单干预中验证单一总效应的终结性合规审计。

---

> [!method-limits] 方法局限
> - **[[Inter-Rater Reliability|评分者间信度]]挑战** 定期使用标准化量规开展课堂观察时，不同观察者对课堂所见常难以达成一致（p. 37）。
> - **指标窄化风险** 仅追踪标准化学生学业成绩容易忽视更广泛的学习者成功维度（p. 37）。
> - **态度与实践脱节** 教师与领导心智问卷测得的变化未必等同于真实态度转变，态度转变也未必自动转化为课堂实践改变；参与者满意度调查的主观预期常与实际习惯养成脱节（p. 37）。
> - **安慰剂效应干扰** 仅向学生与家长征询变化感知本身就可能诱发安慰剂效应，使受访者误以为学校已发生实质改进（p. 37）。

---

> [!entry-map] 相关理论与方法
>
> | 条目 | 类型 | 关系 |
> |:-----|:-----|:-----|
> | [[Realist Evaluation]] | 理论 | 理论呼应：同样聚焦“什么对谁在何种情境下通过何种机制起效”，清晰箱评估将其转化为嵌入实施周期的实时调试操作。 |
> | [[Implementation Science]] | 概念 | 学科语境：为教育实施科学提供贯穿设计、交付与迭代阶段的实时过程评估机制（[[Argument_Hamilton_Hattie_2021_Corwin\|Hamilton & Hattie, 2021]]）。 |
> | [[Black Box RCTs]] | 替代方法 | 对比参照：黑箱试验仅检验干预是否产生净效应而封闭内部过程；清晰箱评估旨在打开黑箱并追踪可微调特征的作用后果（[[Argument_Hamilton_Hattie_2021_Corwin\|Hamilton & Hattie, 2021, p. 36]]）。 |
> | [[Implementation and Process Evaluation]] | 上位方法 | 所属范畴：属于过程评估在教育改进项目中的精细化、实时化变体。 |
> | [[Wiggle Tool]] | 补充方法 | 核心搭档：微调工具在方案筛选阶段拆解可调整特征，清晰箱评估在实施阶段验证这些特征调整的实际效果（[[Argument_Hamilton_Hattie_2021_Corwin\|Hamilton & Hattie, 2021, pp. 36–37]]）。 |

---

> [!evidence-grid-a] 相关研究索引
> - [[Argument_Hamilton_Hattie_2021_Corwin|Hamilton and Hattie (2021)]] — 系统界定黑箱、灰箱与清晰箱评估三类[[Paradigm|范式]]，基于不可判定问题论证实时结构化调试，并列出清晰箱常用五类混合方法工具的固有陷阱（pp. 34–37）。
