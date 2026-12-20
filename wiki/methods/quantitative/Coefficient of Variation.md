---
title: Coefficient of Variation
aliases:
  - 变异系数
  - CV
  - 离散系数
summary: "以标准差除以均值计算的相对离散度统计量（CV = SD / M），用于消除量纲与均值规模差异后比较跨样本、跨主题或跨区域的分化程度。在省级规划文本分析中常配合阈值判定强共识（CV < 0.4）与显著分化（CV > 0.5）。"
type: method
method_type: quantitative
method_family: "quantitative"
method_related_count: 7
method_related_level: 0
method_related_stars: "☆"
method_related_color: "#dcfce7"
cssclasses:
  - method-manual
tags:
  - method/quantitative
  - method/statistical
  - theme/policy-analysis
related_concepts:
  - "[[Unit of Analysis]]"
  - "[[Construct Validity]]"
  - "[[Research Question]]"
related_methods:
  - "[[Statistical Significance]]"
  - "[[Descriptive Analysis]]"
  - "[[Anchored Correlation Explanation]]"
related_arguments:
  - "[[Argument_Wei_2026_JSHE]]"
confidence: medium
status: draft
created: 2026-12-20
updated: 2026-12-20
---

---

> [!def] Coefficient of Variation
> 变异系数（Coefficient of Variation, CV）是衡量数据相对离散程度的无量纲统计量，定义为标准差（Standard Deviation, SD）与均值（Mean, M）之比（$CV = SD / M$）。该指标适用于比较均值水平或量纲不同的多组分布的离散程度，数值越大说明组间分化越突出。[[Argument_Wei_2026_JSHE|(魏韵等, 2026)]]

> [!method-scope] 方法范围
> - **测量或估计对象** 跨省份、跨主题或跨子系统指标分布的相对离散度与分化格局。
> - **问题类型** 描述与比较。
> - **[[Unit of Analysis|分析单位]]** 主题概率向量、地区综合指数或单个观察单元的多维度指标集合。
> - **输入数据** 均值大于零的定量数值序列（如归一化主题概率、综合指数原始值）。
> - **输出形式** 非负实数（数值越小越趋同或越均衡，数值越大分化越显著）。

---

> [!method-position] 方法定位
> - **[[Construct Validity|构念效度]]** 有效剥离均值大小对标准差的尺度影响，适合横向比较不同主题或维度之间的省际差异。
> - **研究者判断** 分化程度的分档阈值（如 `CV < 0.4` 为强共识、`CV > 0.5` 为显著分化）须结合具体研究情境与分布特征解释。
> - **不声称回答的问题** 仅刻画分布离散形态，无法单独判断差异的[[Statistical Significance|统计显著性]]、因果来源或政策绩效优劣。

---

> [!formula-step] 步骤一　计算变异系数
> $$CV = \frac{SD}{M}$$
>
> **这个公式在做什么** 以均值作为缩放基准，将绝对离散度（标准差）转化为相对离散度，便于不同均值规模的主题或指数直接横向对比。[[Argument_Wei_2026_JSHE|(魏韵等, 2026)]]
>
> **符号说明** $SD$ 为样本或总体标准差；$M$ 为对应均值。
>
> **数学直觉** 当两项主题的均值相差数倍时，单纯比较标准差容易高估高均值主题的离散度；除以均值后可还原相对波动幅度。
>
> > [!formula-reading] 结果解读与注意事项
> > | 类型 | 要点 | 说明 |
> > |---|---|---|
> > | 读法 | 数值方向 | 数值越接近 0，表示各观察单元取值越集中、一致性越高或跨维度配置越均衡；数值越大表示分化越突出。 |
> > | 注意 | 零均值敏感 | 当均值接近 0 时，分母极小会显著放大 CV，导致数值虚高或不可解释；跨组比较需检查均值量级。 |

---

> [!ref-table]- 参照基准与阈值
> | 情境 | 参照值 | 来源 |
> |---|---|---|
> | 政策主题省际强共识判定 | `CV < 0.4` | [[Argument_Wei_2026_JSHE\|魏韵等 (2026)]] |
> | 政策主题省际显著分化判定 | `CV > 0.5` | [[Argument_Wei_2026_JSHE\|魏韵等 (2026)]] |

---

> [!method-fit] 适用判断
> - **适合使用** 比较均值量级不同的多组定量指标（如多主题概率、多维度综合指数）的相对分散度，或在同一单元内部比较三项以上原始指数的均衡度。[[Argument_Wei_2026_JSHE|(魏韵等, 2026)]]
> - **谨慎使用** 存在极端低均值、负值或经 Z-score 标准化（均值为 0）的数据，不得直接套用变异系数。
> - **不适合使用** 需要检验组间均值差异显著性或估计因果效应的[[Research Question|研究问题]]。

> [!method-limits] 方法局限
> - **口径一致性风险** 对同一对象计算总体综合指数的 CV 与主题层平均 CV 可能得出不同排序；如省级规划文本中综合指数层面科技分化高于教育与人才，而主题层平均 CV 则为工具与人才并列最高。
> - **误用风险** 将配置均衡度（低 CV）直接等同于政策实施成效优良，忽略发展阶段与资源约束。
> - **补救方式** 与均值、标准差、极值及典型案例分布联合报告，避免单一统计量掩盖分布形状。[[Argument_Wei_2026_JSHE|(魏韵等, 2026)]]

---

> [!entry-map] 相关条目
>
> | 条目 | 类型 | 关系 |
> |:-----|:-----|:-----|
> | [[Descriptive Analysis]] | 上位方法 | 变异系数是描述统计中刻画相对离散程度的常用指标。 |
> | [[Anchored Correlation Explanation]] | 配套方法 | 常基于 A-CorEx 输出的主题归一化概率矩阵计算各主题的省际变异系数。 |

---

> [!evidence-grid-a] 相关研究索引
> - [[Argument_Wei_2026_JSHE|魏韵等 (2026)]] — 在 31 个省份“十五五”规划纲要的主题层（25 个主题均 $\ge 0.650$）、三大指数层（科技 0.6587 > 教育 0.6292 > 人才 0.5698）及省际均衡度层（青海 0.000056 至山东 1.728069）三处采用变异系数刻画分化格局。
