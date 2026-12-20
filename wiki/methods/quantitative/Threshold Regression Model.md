---
title: Threshold Regression Model
aliases:
  - 门槛回归
  - 门槛回归模型
  - 门槛效应模型
  - Threshold Effect Model
  - Hansen Threshold Model
summary: "以门槛变量划分样本区制的分段线性计量模型，通过自助抽样检验门槛个数并利用似然比函数确定门槛值及置信区间，识别解释变量对结果变量的非线性跃变与加速效应。"
type: method
method_type: quantitative
method_family: "quantitative"
method_related_count: 8
method_related_level: 0
method_related_stars: "☆"
method_related_color: "#dcfce7"
cssclasses:
  - method-manual
tags:
  - method/quantitative
  - method/model
  - method/econometrics
related_concepts:
  - "[[Dependent Variable]]"
  - "[[Independent Variable]]"
  - "[[Heterogeneity]]"
  - "[[Creativity]]"
related_theories: []
related_methods:
  - "[[Ordinary Least Squares]]"
  - "[[Quantile Regression]]"
  - "[[Multiple Regression]]"
  - "[[Moderator Analysis]]"
related_instruments: []
related_persons: []
related_facts: []
related_arguments: []
confidence: medium
status: draft
created: 2026-12-20
updated: 2026-12-20
---

---

> [!def] Threshold Regression Model
> **门槛回归模型（Threshold Regression Model，又称门槛效应模型）** 是一种以某个连续门槛变量 $M_i$ 将样本内生划分为两个或多个区制的分段线性回归模型。该模型无需研究者主观设定分组断点，通过网格搜索最小化残差平方和估计门槛值 $\gamma$，再用自助抽样法检验门槛效应显著性，从而识别解释变量在不同门槛区间内斜率的非线性变化。[[Argument_Qian_Cao_2026_EDR|(钱佳和曹义兰, 2026)]]

> [!method-scope] 方法范围
> - **测量或估计对象** 解释变量在不同门槛区制下的条件斜率以及内生门槛位置 $\gamma$。
> - **问题类型** 非线性门槛检验、基础素养先决条件识别、区制转换与加速效应刻画。
> - **分析单位** 个体、地区、学校或面板单元。
> - **输入数据** 连续型因变量、核心解释变量、连续门槛变量及控制变量集合。
> - **输出形式** 门槛个数（单一、双重等）、$F$ 统计量与临界值、门槛值 $\hat{\gamma}$ 及其 95% 置信区间、似然比函数（LR）图以及各区制回归系数。

---

> [!method-position] 方法定位
> - **构念效度** 能检验某一核心解释变量发挥作用是否以另一基础变量的最低达标水平为前提，避免主观二分法带来的断点偏差。
> - **研究者判断** 需指定候选门槛变量、最大检验门槛数、自助抽样（Bootstrap）次数以及修剪比例（trimming）。
> - **有效性标准** Bootstrap 门槛存在性检验显著、似然比函数（LR）图中门槛值对应统计量低于 5% 临界值 7.35、区制内样本充足。
> - **不声称回答的问题** 门槛变量与解释变量若存在内生性，模型识别的是统计意义上的非线性区制关联，不等同于严格因果断点效应。

> [!method-stack] 方法层级
> - **上位方法** 非线性回归与分段回归模型家族。
> - **前置步骤** 变量归一化与[[Ordinary Least Squares|OLS]]基准线性回归。
> - **变体与扩展** 单一门槛模型、双重门槛模型、三重门槛模型及面板门槛回归模型。

---

> [!formula-step] 步骤一　单一门槛回归模型与指示函数设定
> $$Y_i = \beta_0 + \beta_1 X_i \cdot \mathbf{I}(M_i \le \gamma) + \beta_2 X_i \cdot \mathbf{I}(M_i > \gamma) + \boldsymbol{\theta}'\mathbf{Z}_i + \varepsilon_i$$
>
> **这个公式在做什么** 以门槛变量 $M_i$ 与待估阈值 $\gamma$ 的大小关系将样本分为两个互斥区制，分别估计核心解释变量 $X_i$ 在门槛以下与门槛以上的斜率 $\beta_1$ 与 $\beta_2$。[[Argument_Qian_Cao_2026_EDR|(钱佳和曹义兰, 2026)]]
>
> **符号说明** $Y_i$ 为因变量；$X_i$ 为核心解释变量；$M_i$ 为门槛变量；$\gamma$ 为待估门槛值；$\mathbf{I}(\cdot)$ 为指示函数（括号内条件成立取 1，否则取 0）；$\mathbf{Z}_i$ 为控制变量向量。
>
> **数学直觉** 该设定将线性斜率“分段解锁”：对每个候选门槛值 $\gamma$ 执行最小二乘估计并记录残差平方和 $S_1(\gamma)$，使 $S_1(\gamma)$ 最小化的取值即为门槛估计值 $\hat{\gamma}$。若扩展为双重门槛（$\gamma_1 < \gamma_2$），则将样本进一步切分为三段区制。
>
> > [!formula-reading] 结果解读与注意事项
> > | 类型 | 要点 | 说明 |
> > |---|---|---|
> > | 读法 | 区制斜率对比 | 若 $M_i \le \gamma$ 时 $\beta_1$ 不显著、$M_i > \gamma$ 时 $\beta_2$ 显著为正，表明存在起效门槛；若双重门槛下系数逐段增大，则呈现加速门槛效应。 |
> > | 注意 | LR 检验与置信区间 | 门槛值真实性通过似然比统计量 $LR(\gamma)$ 核验；在 95% 置信水平下，LR 最低点及置信区间应低于临界值 7.35。过宽的 95% 置信区间提示门槛位置估计不确定性较高。 |

> [!software-impl] 软件实现
> - **数据来源** 横截面调查数据或平衡面板数据。
> - **核心包或命令** Stata（`threshold`、`xthreg`）、R（`chngpt`、`np`）。
> - **实现流程** 估计门槛值 $\gamma$ 与参数 $\beta$ → 用自助抽样（如 Bootstrap 300 次）检验门槛效应显著性 → 绘制 95% 置信区间下的似然比函数 LR 图检验门槛值真实性 → 输出分区制回归参数。
> - **报告标准** 完整报告门槛个数、$F$ 值及 1%/5%/10% 临界值、门槛值、95% 置信区间、Bootstrap 次数与各区制系数及 $t$ 值。

> [!method-stack] 变量与诊断
> - **数据结构** 连续门槛变量分布覆盖足够广的横截面或面板数据。
> - **变量** 因变量、核心解释变量、候选门槛变量及控制变量。
> - **识别假设** 门槛变量外生或至少不存在严重的同时性偏误，各区制内样本占比满足最小修剪比例。
> - **诊断与检验** 单一/双重/三重门槛顺序 Bootstrap 检验与 LR 置信区间图检查。

---

> [!method-fit] 适用判断
> - **适合使用** 检验某一学科成绩或能力发挥作用是否受制于阅读、数学等基础素养的最低水平门槛。[[Argument_Qian_Cao_2026_EDR|(钱佳和曹义兰, 2026)]]
> - **谨慎使用** 当门槛值 95% 置信区间极宽（例如横跨接近全量程）时，应谨慎解释具体点估计阈值，不宜将小数点数值机械当作政策划断线。
> - **不适合使用** 关系平滑无突变、或门槛变量取值高度集中且离散的情形。

---

> [!method-limits] 方法局限
> - **置信区间宽度风险** 样本异质性强或非线性拐点较为平缓时，门槛估计值的 95% 置信区间可能非常宽泛，导致精确断点定位稳定性受限。
> - **可比边界** 门槛值高度依赖变量归一化刻度与样本分布范围，不可直接外推至不同量纲或不同地区群体。
> - **误用风险** 将单一横截面样本中估计出的分数门槛视为普遍适用的固定及格线或因果阈值。
> - **补救方式** 报告完整 95% 置信区间与 LR 函数曲线，结合多样本复验与连续非线性模型稳健性核查。

---

> [!entry-map] 相关条目
>
> | 条目 | 类型 | 关系 |
> |:-----|:-----|:-----|
> | [[Creativity]] | 测量对象 | 实证研究检验科学成绩促进创新能力时，将其作为被门槛调节的结果变量。 |
> | [[Heterogeneity]] | 概念 | 门槛回归刻画的是沿第三变量水平发生区制转换的非线性异质性。 |
> | [[Ordinary Least Squares]] | 前置方法 | 门槛模型在给定门槛值后对各区制参数执行最小二乘估计。 |
> | [[Moderator Analysis]] | 替代方法 | 常规交互项假设线性调节斜率，门槛回归允许斜率在阈值处发生分段跃变。 |
> | [[Quantile Regression]] | 互补方法 | 分位数回归沿因变量分布检验异质性，门槛回归沿第三变量区间检验非线性跃变。 |

---

> [!evidence-grid-a] 相关研究索引
> - [[Argument_Qian_Cao_2026_EDR|钱佳和曹义兰 (2026)]] — 分别以阅读和数学成绩为门槛变量（Bootstrap 300 次），识别出阅读单一门槛（47.873 分）与数学双重门槛（49.074 分与 74.537 分）的起效与加速特征，并用 LR 图（临界值 7.35）核验门槛有效性。
