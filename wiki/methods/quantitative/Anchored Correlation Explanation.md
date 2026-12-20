---
title: Anchored Correlation Explanation
aliases:
  - 锚定相关解释模型
  - A-CorEx
  - Anchored CorEx
  - 锚定主题模型
summary: "一种允许研究者通过设定锚定词注入领域知识的半监督主题建模方法，通过最大化总相关量并施加锚定强度与稀疏连接约束，在语料中识别语义一致且政策含义清晰的潜在主题。"
type: method
method_type: quantitative
method_family: "quantitative"
method_related_count: 15
method_related_level: 1
method_related_stars: "⭐"
method_related_color: "#dcfce7"
cssclasses:
  - method-manual
tags:
  - method/quantitative
  - method/model
  - theme/text-mining
  - theme/policy-analysis
related_concepts:
  - "[[Unit of Analysis]]"
  - "[[Construct Validity]]"
  - "[[Content Validity]]"
  - "[[Convergent and Discriminant Validity]]"
  - "[[Variable]]"
  - "[[Automaticity]]"
  - "[[Document]]"
  - "[[Discourse]]"
  - "[[EST Integrated Development]]"
related_theories:
  - "[[Attention-Based View]]"
related_methods:
  - "[[Content Analysis]]"
  - "[[Coefficient of Variation]]"
  - "[[Pearson Product-Moment Correlation]]"
  - "[[Network Analysis]]"
related_arguments:
  - "[[Argument_Wei_2026_JSHE]]"
confidence: medium
status: draft
created: 2026-12-20
updated: 2026-12-20
---

---

> [!def] Anchored Correlation Explanation
> 锚定相关解释模型（Anchored Correlation Explanation, A-CorEx）是一种半监督主题建模方法，由 Gallagher et al.（2017）提出。该方法以文档—词语矩阵为输入，允许研究者通过预先设定的锚定词集注入少量领域知识，并以最大化总相关量（Total Correlation）为目标识别潜在主题；输出包括各主题的核心关键词、主题在文档上的概率权重及主题间关联结构。[[Argument_Wei_2026_JSHE|(魏韵等, 2026)]]

> [!method-scope] 方法范围
> - **测量或估计对象** 政策文本或大型语料库中的潜在主题结构、议题权重及政府注意力分布。
> - **问题类型** 探索性主题识别、内容分布描述与跨单元议题强度比较。
> - **[[Unit of Analysis|分析单位]]** 政策文本、章节段落或文档集合（如省级规划纲要）。
> - **输入数据** 经分词、去停用词与专业词表处理后的纯文本语料库及层级锚定词集。
> - **输出形式** 主题关键词列表（按互信息排序）、文档—主题归一化概率矩阵以及基于权重聚合的综合指数。

---

> [!method-position] 方法定位
> - **[[Construct Validity|构念效度]]** 锚定词引导模型聚焦与理论框架高度契合的子议题，减少无监督模型易产生的语义混杂主题；其效度依赖锚定词集的理论覆盖面与人工核验。
> - **研究者判断** 主题数量（K）、锚定词层级设计、锚定强度参数以及停用词表均需研究者结合领域知识设定并开展敏感性检验。
> - **有效性标准** 总相关量随主题数增加的边际收益变化、不同锚定强度下主题核心词的稳定性、多次随机初始化的收敛一致性，以及[[Content Validity|内容效度]]与[[Convergent and Discriminant Validity|区分效度]]。
> - **不声称回答的问题** 仅能反映文本层面的议题分布与关联特征，无法直接识别政策执行效果或[[Variable|变量]]间的因果效应。

> [!method-stack] 方法层级
> - **上位方法** [[Automaticity|自动化]]文本[[Content Analysis|内容分析]]与概率/信息论主题建模。
> - **前置步骤** 格式清洗、中文分词（如 `jieba`）、领域专业词表构建及停用词过滤（如哈工大停用词表补充高频政策动词）。
> - **后续分析** 可衔接词频—逆文档频率（Term Frequency-Inverse [[Document]] Frequency, TF-IDF）关键术语提取、[[Coefficient of Variation|变异系数]]（Coefficient of Variation, CV）分化测度及基于[[Pearson Product-Moment Correlation|皮尔逊相关]]系数的主题共现[[Network Analysis|网络分析]]。

---

> [!method-stack] 变量与诊断
> - **锚定词层级设计** 采用“一级核心概念、二级政策子议题、三级高频特色表述”的多层锚定词结构，兼顾理论引导与政策[[Discourse|话语]]覆盖；可由多名研究人员独立核对以确保代表性。
> - **主题数量选择** 通过计算总相关量随主题数变化的边际收益确定拐点（如主题数由 15 增至 25 时增幅较大，超过 25 后趋于平缓，故选取 25 个主题）。
> - **锚定强度敏感性** 将锚定强度设为基准值（如 1.0），在 0.5 至 2.0 范围内检验核心关键词结构是否保持一致。
> - **稀疏约束与稳健性** 施加稀疏连接约束使每个词语归属于单一主题，并通过多次随机初始化验证模型收敛稳定性。[[Argument_Wei_2026_JSHE|(魏韵等, 2026)]]

---

> [!method-fit] 适用判断
> - **适合使用** 具备清晰政策框架或理论分类维度的中文及英文大样本政策文本分析，尤其适合需要跨地区比较主题强度的比较政策研究。[[Argument_Wei_2026_JSHE|(魏韵等, 2026)]]
> - **谨慎使用** 语料样本过小、专业术语高度漂移或缺乏明确理论分类锚点时，需谨慎解读主题边界并配合人工文本复核。
> - **不适合使用** 仅需单篇文本细读或深层修辞话语解释的质性诠释问题，以及需要直接估计政策净效应的因果评估问题。

---

> [!method-limits] 方法局限
> - **锚定词先验偏差** 若锚定词选择遗漏关键新兴议题，模型可能过度强化既定分类维度而忽略未预设内容。
> - **可比边界** 不同文档的篇幅差异及主题数量差异会影响原始得分可比性，跨单元比较时通常需要 Z-score 标准化处理。
> - **语义解释依赖人工命名** 模型输出的是互信息排序的关键词簇，主题命名及归类仍依赖研究团队的语义判断。
> - **补救方式** 结合双人独立核对锚定词、开展锚定强度敏感性试验、报告归一化概率分布，并对典型地区或典型文本开展区分效度检验。

---

> [!entry-map] 相关条目
>
> | 条目 | 类型 | 关系 |
> |:-----|:-----|:-----|
> | [[Network Analysis]] | 配套方法 | 常基于 A-CorEx 输出的主题权重向量计算相关系数并构建主题共现网络。 |
> | [[EST Integrated Development]] | 概念 | 省级规划文本分析中 A-CorEx 所识别与测度的核心政策议题领域。 |
> | [[Attention-Based View]] | 理论 | 为将主题权重解释为组织与政府注意力配置强度提供理论基础。 |

---

> [!evidence-grid-a] 相关研究索引
> - [[Argument_Wei_2026_JSHE|魏韵等 (2026)]] — 基于 31 个省份“十五五”规划纲要设计三级锚定词集（经双人独立核对），依总相关量边际收益确定 $K=25$、锚定强度 $1.0$（敏感性检验 $0.5$–$2.0$）并施加稀疏连接约束，提取六大维度主题指数并衔接皮尔逊主题共现网络分析。
