---
title: BERTopic Topic Modeling
aliases:
  - BERTopic
  - BERTopic模型
  - BERTopic主题模型
  - 基于BERT的主题模型
summary: "结合预训练语言模型语义嵌入、UMAP降维、HDBSCAN密度聚类与类别词频—逆文档频率（c-TF-IDF）的神经主题建模方法，用于在政策文本与大规模短文本语料中识别语义主题与关键词权重。"
type: method
method_type: quantitative
method_family: "quantitative"
method_related_count: 12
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
  - "[[Document]]"
  - "[[Unit of Analysis]]"
  - "[[Construct Validity]]"
  - "[[Causality]]"
  - "[[Automaticity]]"
related_theories: []
related_methods:
  - "[[Term Frequency-Inverse Document Frequency]]"
  - "[[Latent Dirichlet Allocation]]"
  - "[[Sample Size Determination]]"
  - "[[Grounded Theory]]"
  - "[[Content Analysis]]"
  - "[[Analytic Framework]]"
related_instruments: []
related_persons: []
related_facts: []
related_arguments:
  - "[[Argument_Han_2026_STMR]]"
confidence: medium
status: draft
created: 2026-12-21
updated: 2026-12-21
---

---

> [!def] BERTopic Topic Modeling
> BERTopic 主题模型（BERTopic Topic Modeling）是一种结合深度学习语义嵌入与密度聚类的主题建模方法，依次通过语义编码、统一流形近似与投影（Uniform Manifold Approximation and Projection, UMAP）降维、基于层次密度的带噪空间聚类（Hierarchical Density-Based Spatial Clustering of Applications with Noise, HDBSCAN）以及类别[[Term Frequency-Inverse Document Frequency|词频—逆文档频率]]（class-based Term Frequency-Inverse [[Document]] Frequency, c-TF-IDF）权重提取，从预处理后的短文本语料中识别主题类别与特征词分布。[[Argument_Han_2026_STMR|(韩飞等, 2026)]]

> [!method-scope] 方法范围
> - **测量或估计对象** 非结构化文本集合中的潜藏主题分布及各主题核心特征词权重。
> - **问题类型** 探索性主题识别、语义结构归纳与政策文本演化分析。
> - **[[Unit of Analysis|分析单位]]** 经分句与清洗预处理后的短文本片段或政策条款。
> - **输入数据** 完成分句、无效文本剔除、中文分词与停用词去除后的结构化文本语料。
> - **输出形式** 主题序号、主题特征词列表及其 c-TF-IDF 权重值。

---

> [!method-position] 方法定位
> - **[[Construct Validity|构念效度]]** 依赖预训练语义向量对上下文含义的表征能力，并常需与人工扎根编码或主题词语义复核结合以核验主题标签的解释准确性。
> - **研究者判断** 预处理分词与停用词规则、候选主题筛选阈值（如比较 0.60、0.65 与 0.70 的最高 c-TF-IDF 权重阈值）以及主题的人工命名均由研究者审定。[[Argument_Han_2026_STMR|(韩飞等, 2026)]]
> - **有效性标准** 主题覆盖度、语义区分度、人工语义复核一致性，以及与内容编码结果的交叉印证。
> - **不声称回答的问题** 仅刻画语料中的语义聚类与主题权重分布，不能直接推断政策实施效果、部门协作[[Causality|因果关系]]或真实资源投入强度。

> [!method-stack] 方法层级
> - **上位方法** [[Automaticity|自动化]]文本挖掘与主题建模（与[[Latent Dirichlet Allocation|潜在狄利克雷分配]]（LDA）同属主题识别方法家族）。
> - **前置步骤** 文本分句、无效内容剔除、分词、停用词清理及预处理质量复核。
> - **核心组件** 语义嵌入编码、UMAP 降维、HDBSCAN 密度聚类与基于[[Term Frequency-Inverse Document Frequency|词频—逆文档频率]]改进的 c-TF-IDF 关键词提取。

---

> [!formula-set]- BERTopic 处理流程总览
> ```mermaid
> flowchart LR
>   A["预处理短文本语料"] --> B["语义向量编码"]
>   B --> C["UMAP 降维"]
>   C --> D["HDBSCAN 聚类"]
>   D --> E["c-TF-IDF 特征词提取与阈值筛选"]
> ```

> [!formula-step] 关键步骤　基于 c-TF-IDF 的主题关键词权重提取
> $$W_{t,c} = tf_{t,c} \times \log\left(1 + \frac{A}{tf_t}\right)$$
>
> **这个公式在做什么** 将同一聚类主题内的全部文本合并为一个文档类别 $c$，计算词项 $t$ 在主题类别 $c$ 中的相对重要度权重，用于筛选表征主题语义的核心特征词。[[Argument_Han_2026_STMR|(韩飞等, 2026)]]
>
> **符号说明** $tf_{t,c}$ 为词项 $t$ 在主题 $c$ 中的出现频次；$tf_t$ 为词项 $t$ 在全部主题类别中的总频次；$A$ 为各主题的平均词数。
>
> **数学直觉** 通过类别内词频与跨类别稀有度的乘积放大仅在特定主题中集中出现的高区分度词汇，抑制贯穿所有文本的泛化高频词。
>
> > [!formula-reading] 结果解读与注意事项
> > | 类型 | 要点 | 说明 |
> > |---|---|---|
> > | 读法 | 权重方向 | 某词项在主题中的 c-TF-IDF 权重越高，说明其对该主题语义的区分贡献越突出；排名前列的特征词通常决定主题命名。 |
> > | 注意 | 阈值筛选 | BERTopic 未预设统一主题筛选阈值，需比较多个候选阈值（如 0.60、0.65、0.70）并结合特征词组合与代表性文本进行语义复核。 |

> [!method-stack] 数据口径
> - **数据来源** 法律法规数据库、政府门户网站或公开政策文本库。
> - **时间与范围** 明确限定政策发布起止时间、行政层级与地域边界。
> - **清洗与归属** 对长政策文本进行分句切片，剔除格式噪声与停用词，并经独立研究者复核预处理质量。
> - **标准化** 在确定阈值（例如 0.65）前比较候选阈值对主题数量与语义区分度的影响，记录被剔除主题数量与理由。

---

> [!method-fit] 适用判断
> - **适合使用** 需要从大规模、跨时期政策公文或短文本集合中归纳主题分布、提取特征词权重并追踪核心议题结构的探索性研究。[[Argument_Han_2026_STMR|(韩飞等, 2026)]]
> - **谨慎使用** 语料长度极不均衡、专业缩写密集或包含大量法条套语时，需经严格分词清洗并配合人工语义复核。
> - **不适合使用** [[Sample Size Determination|样本量]]极小且仅需精细逐句诠释的单一文本，或要求直接估计政策干预净效应的因果识别任务。

> [!ref-table]- 候选阈值筛选参照示例
> | 情境 | 参照值 | 来源 |
> |---|---|---|
> | 238 部中国创新政策文本主题复核（兼顾覆盖度与语义区分度） | 0.65（候选比较 0.60、0.65、0.70；剔除 13 个低于阈值主题，保留 18 个） | [[Argument_Han_2026_STMR\|韩飞等 (2026)]] |

---

> [!method-limits] 方法局限
> - **阈值主观性** 模型自身缺乏统一的主题筛选阈值标准，不同阈值选择会直接改变最终纳入解释的主题数量与结构。[[Argument_Han_2026_STMR|(韩飞等, 2026)]]
> - **文本表层偏向** 高权重关键词反映政策文本中的高频表述焦点，难以直接等同于政策执行力度或实际制度效能。
> - **补救方式** 采用多阈值敏感性比较，并与 NVivo 辅助的[[Grounded Theory|扎根理论]]编码、[[Content Analysis|内容分析]]及人工语义复核结合使用。

---

> [!entry-map] 相关条目
>
> | 条目 | 类型 | 关系 |
> |:-----|:-----|:-----|
> | [[Latent Dirichlet Allocation]] | 替代方法 | 同属主题建模方法家族，以词袋概率分布生成主题，与语义嵌入加聚类取向互补。 |
> | [[Term Frequency-Inverse Document Frequency]] | 前置方法 | BERTopic 中 c-TF-IDF 主题特征词权重提取的理论与计算基础。 |
> | [[Content Analysis]] | 协同方法 | 常与自动化主题识别联用，负责政策维度的人工范畴化编码与交叉频数统计。 |
> | [[Grounded Theory]] | 协同方法 | 通过自下而上编码核验主题模型输出，协同界定[[Analytic Framework\|分析框架]]与维度划分。 |

---

> [!evidence-grid-a] 相关研究索引
> - [[Argument_Han_2026_STMR|韩飞等 (2026)]] — 在 1988—2025 年 238 部中国中央与地方创新政策文本上依次执行语义编码、UMAP 降维、HDBSCAN 聚类与 c-TF-IDF 提取，以 0.65 阈值保留 18 个核心主题并归纳出三类语义布局。
