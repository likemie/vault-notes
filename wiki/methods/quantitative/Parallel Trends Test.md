---
title: Parallel Trends Test
aliases:
  - 平行趋势检验
  - 事件研究法
  - Event Study
  - 事前趋势检验
summary: "检验双重差分模型核心识别假定的动态回归方法，通过引入政策冲击前后各相对年份与处理组虚拟变量的交互项，观察政策前系数是否接近零以及政策后效应的动态演变路径。"
type: method
method_type: quantitative
method_family: "quantitative"
method_related_count: 17
method_related_level: 1
method_related_stars: "⭐"
method_related_color: "#dcfce7"
cssclasses:
  - method-manual
tags:
  - method/quantitative
  - method/statistical
  - method/model
  - method/causal-inference
related_concepts:
  - "[[Variable]]"
  - "[[Unit of Analysis]]"
  - "[[Construct Validity]]"
  - "[[Counterfactual]]"
  - "[[Heterogeneity]]"
  - "[[Type I and Type II Errors]]"
related_theories: []
related_methods:
  - "[[Difference-in-Differences]]"
  - "[[Fixed-Effect Model]]"
  - "[[Confidence Interval]]"
  - "[[Standard Error]]"
  - "[[Placebo Test]]"
  - "[[Instrumental Variables]]"
  - "[[Cohort Study]]"
  - "[[Propensity Score Matching]]"
  - "[[Statistical Significance]]"
related_instruments: []
related_persons: []
related_facts:
  - "[[Strengthening Basic Disciplines Program]]"
related_arguments:
  - "[[Argument_He_Zhang_Wang_2026_EduEcon]]"
confidence: medium
status: active
created: 2026-12-20
updated: 2026-12-20
---

---

> [!def] Parallel Trends Test
> 平行趋势检验（Parallel Trends Test，实证操作中常采用事件研究法 Event Study）是[[Difference-in-Differences|双重差分]]（DID）因果识别成立的前置检验。该方法以政策实施前一期作为基期，在双向[[Fixed-Effect Model|固定效应]]面板回归中引入处理组指示[[Variable|变量]]与各相对时期虚拟变量的交互项，逐期估计处理组与对照组的动态差异及[[Confidence Interval|置信区间]]。若政策实施前各期估计系数均不显著异于零，则支持两组在无政策冲击时具有平行走势的假设；同时政策后各期系数能够刻画效应是即刻显现、逐步累积还是随时间衰减。[[Argument_He_Zhang_Wang_2026_EduEcon|(何勤等, 2026)]]

> [!method-scope] 方法范围
> - **测量或估计对象** 处理组与对照组在政策冲击前后各相对年份的动态差异系数路径。
> - **问题类型** 准实验因果识别假定检验与政策动态效应刻画。
> - **[[Unit of Analysis|分析单位]]** 省份、城市、学校或个体层面的多期面板观测值。
> - **输入数据** 至少覆盖政策前两期与政策后若干期的纵向面板数据。
> - **输出形式** 各相对年份的动态回归系数点估计、95% 置信区间以及平行趋势事件研究图。

---

> [!method-position] 方法定位
> - **[[Construct Validity|构念效度]]** 平行趋势本身属于不可直接观测的[[Counterfactual|反事实]]假设；事前趋势检验通过观察历史轨迹是否平行来为其提供间接经验证据。
> - **研究者判断** 基期选择（通常选政策前一期 `t = -1` 避免多重共线性）、极端前后期的归并窗口以及聚类[[Standard Error|标准误]]层级由研究者设定。
> - **有效性标准** 政策前所有相对时期的估计系数在统计上不显著异于零（置信区间跨越零轴），且政策后系数变化方向与理论预期一致。
> - **不声称回答的问题** 政策前趋势平行并不绝对保证政策实施后不存在新的时变混杂因素，因而不能独立确立完全无偏的因果效应。

> [!method-stack] 方法层级
> - **上位方法** 双重差分准实验诊断与动态识别框架。
> - **前置步骤** 界定政策冲击时点、构建多期平衡面板、设定控制变量向量。
> - **配套检验** [[Placebo Test|安慰剂检验]]、[[Instrumental Variables|工具变量法]]以及交错 DID 场景下的[[Heterogeneity|异质性]]稳健事件研究估计量。

---

> [!formula-step] 步骤一　事件研究法动态回归模型
> $$Y_{it} = \alpha + \sum_{k \neq -1} \beta_k \cdot (\text{Treat}_i \times \mathbf{1}[t - t_0 = k]) + \boldsymbol{\gamma}' Z_{it} + u_i + v_t + \varepsilon_{it}$$
>
> **这个公式在做什么** 以政策实施前一期（$k = -1$）为省略基期，分别估计政策冲击前（$k < -1$）与冲击后（$k \ge 0$）各相对年份上处理组相对于对照组的平均变化差异 $\beta_k$。[[Argument_He_Zhang_Wang_2026_EduEcon|(何勤等, 2026)]]
>
> **符号说明** $\text{Treat}_i$ 为处理组虚拟变量；$t_0$ 为政策冲击年份；$k = t - t_0$ 为相对时期；$Z_{it}$ 为控制变量；$u_i$ 与 $v_t$ 分别为个体与年份固定效应。
>
> **数学直觉** 将单一静态政策交互项拆解为逐年动态系数序列，使研究者能够同时检验政策前是否存在系统性预趋势分化，以及政策后效应随时间推移的演进形态。
>
> > [!formula-reading] 结果解读与注意事项
> > | 类型 | 要点 | 说明 |
> > |---|---|---|
> > | 读法 | 事前检验（$k < -1$） | 若各期 $\beta_k$ 的置信区间均跨越零轴，表明政策前处理组与对照组走势基本平行。 |
> > | 读法 | 事后动态（$k \ge 0$） | 若 $\beta_k$ 在政策启动后转为显著并逐期增大，说明政策效应具有累积强化特征。 |
> > | 注意 | 基期选择 | 省略基准期改变会整体平移各期系数及其相对零轴位置，应选用距冲击最近的未受影响期（如 $k = -1$）。 |

> [!method-stack] 变量与诊断
> - **数据结构** 涵盖政策冲击前后多个年份的个体或区域面板数据。
> - **识别假设** 无事前预期效应（政策公布前处理组未提前调整行为）且无同期时变混杂冲击。
> - **诊断与检验** 报告各期估计系数、95% 置信区间图及事前系数的联合显著性 $F$ 检验。

---

> [!method-fit] 适用判断
> - **适合使用** 所有拟采用双重差分模型识别政策因果效应的多期[[Cohort Study|面板研究]]，用以检验识别前提并展示动态效应。[[Argument_He_Zhang_Wang_2026_EduEcon|(何勤等, 2026)]]
> - **谨慎使用** 政策前观测期极短（仅 1–2 期）时，检验统计功效较低，难以灵敏发现潜在预趋势偏离。
> - **不适合使用** 仅含单期截面数据或所有单元在同一时点全部接受干预的研究设计。

---

> [!method-limits] 方法局限
> - **低功效问题** 事前系数不显著并不自动等同于平行趋势完全成立，在小样本或高噪声数据中可能出现[[Type I and Type II Errors|第二类错误]]。
> - **无法观测事后反事实** 检验只能核查政策前历史趋势，不能直接验证政策后未受干预的潜在轨迹。
> - **补救方式** 结合趋势敏感性分析、[[Placebo Test|安慰剂检验]]、控制并发政策及[[Propensity Score Matching|倾向得分匹配]]双重差分等方法交叉核验。

---

> [!entry-map] 相关条目
>
> | 条目 | 类型 | 关系 |
> |:-----|:-----|:-----|
> | [[Difference-in-Differences]] | 主体方法 | 平行趋势检验是双重差分估计有效性的核心前提检验。 |
> | [[Confidence Interval]] | 辅助统计量 | 事件研究图通过绘制各期置信区间是否跨越零轴判定[[Statistical Significance\|统计显著性]]。 |
> | [[Placebo Test]] | 互补方法 | 配合排查政策效应是否源自随机巧合。 |
> | [[Strengthening Basic Disciplines Program]] | Fact (Program) | [[Argument_He_Zhang_Wang_2026_EduEcon\|何勤等 (2026)]] 绘制 2016–2023 年动态事件研究图的政策对象。 |

---

> [!evidence-grid-a] 相关研究索引
> - [[Argument_He_Zhang_Wang_2026_EduEcon|何勤等 (2026)]] — 以 2019 年为基期对[[Strengthening Basic Disciplines Program|强基计划]]开展平行趋势检验，显示 2016–2018 年系数置信区间均跨越零轴，而 2020–2023 年系数转正且逐年上升，支持平行趋势假定与累积效应特征。
