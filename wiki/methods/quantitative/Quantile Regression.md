---
title: Quantile Regression
aliases:
  - 分位数回归
  - 条件分位数回归
  - Conditional Quantile Regression
  - QR
summary: "通过最小化非对称绝对误差损失函数来估计解释变量对被解释变量各条件分位数边际效应的半参数回归方法，能够刻画关系在结果分布不同位置上的异质性与边际递减特征。"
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
  - method/model
  - method/regression
related_concepts:
  - "[[Dependent Variable]]"
  - "[[Independent Variable]]"
  - "[[Heterogeneity]]"
  - "[[Creativity]]"
related_theories: []
related_methods:
  - "[[Ordinary Least Squares]]"
  - "[[Multiple Regression]]"
  - "[[Standard Error]]"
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

> [!def] Quantile Regression
> **分位数回归（Quantile Regression，简称 QR）** 是一类估计解释变量对[[Dependent Variable|因变量]]不同条件分位数（如第 10、50、90 分位数）边际影响的统计模型。与[[Ordinary Least Squares|普通最小二乘法]]（OLS）仅估计条件均值不同，分位数回归通过最小化加权绝对误差之和求解参数，能够揭示预测变量在结果分布低端、中端与高端的效应差异。[[Argument_Qian_Cao_2026_EDR|(钱佳和曹义兰, 2026)]]

> [!method-scope] 方法范围
> - **测量或估计对象** 解释变量对连续型结果变量条件分布各分位点（$\tau \in (0,1)$）的条件边际斜率。
> - **问题类型** 分布异质性识别、边际效应递增或递减检验、非正态或含异常值数据的稳健估计。
> - **分析单位** 学生个体、班级、学校或其他连续观测个体。
> - **输入数据** 连续型因变量与一组连续或分类解释变量。
> - **输出形式** 各指定分位点 $\tau$ 上的回归系数向量 $\hat{\beta}(\tau)$、[[Standard Error|标准误]]、显著性检验及分位数系数变化曲线。

---

> [!method-position] 方法定位
> - **构念效度** 能捕捉“平均效应”掩盖的尾部差异，识别干预或预测因素是对低分位群体更具补偿价值，还是对高分位群体存在边际递减。
> - **研究者判断** 需设定分析的分位点网格（如每 10 个百分位）并选择标准误计算方式（渐近或自助抽样法）。
> - **有效性标准** 不同分位点估计的稳定性、分位点间系数差异的统计检验以及与基准 OLS 结果的方向一致性。
> - **不声称回答的问题** 条件分位数回归反映的是给定协变量后结果分布位置的差异，不能自动识别因果关系，也不直接等于个体跨分位的动态跃变。

> [!method-stack] 方法层级
> - **上位方法** 回归分析与[[Multiple Regression|多元回归]]家族。
> - **前置步骤** 变量标准化或归一化、控制变量选择与基准 OLS 估计。
> - **变体与扩展** 无条件分位数回归、面板分位数回归以及分学段或分群体嵌套条件分位数回归。

---

> [!formula-step] 步骤一　条件分位数回归目标函数
> $$\hat{\boldsymbol{\beta}}(\tau) = \arg\min_{\boldsymbol{\beta} \in \mathbb{R}^p} \sum_{i=1}^{n} \rho_\tau\!\left(y_i - \mathbf{x}_i'\boldsymbol{\beta}\right), \quad \rho_\tau(u) = u\bigl(\tau - \mathbf{I}(u < 0)\bigr)$$
>
> **这个公式在做什么** 输入观测值 $(y_i, \mathbf{x}_i)$ 与目标分位数 $\tau$，通过最小化非对称检查函数（check function）加权后的绝对残差总和，输出该分位点上的回归系数估计 $\hat{\boldsymbol{\beta}}(\tau)$。
>
> **符号说明** $\tau$ 为目标分位点（如 $0.1, 0.5, 0.9$）；$y_i$ 为个体 $i$ 的因变量观测值；$\mathbf{x}_i$ 为解释变量向量；$\mathbf{I}(u < 0)$ 为指示函数（残差为负时取 1，否则取 0）。
>
> **数学直觉** 当 $\tau = 0.5$ 时，正负残差权重相等，模型退化为中位数回归（最小绝对偏差）。当 $\tau$ 偏向高端（如 $0.8$）时，正残差获得更大惩罚权重，拟合超平面向上推移以贴合条件分布的高分位位置。
>
> > [!formula-reading] 结果解读与注意事项
> > | 类型 | 要点 | 说明 |
> > |---|---|---|
> > | 读法 | 斜率随分位数变化 | 若系数在低分位（10～40）显著为正、在高分位（70 以上）趋近零或不显著，表明预测变量呈现边际递减特征。 |
> > | 注意 | 异质性与因果边界 | 条件分位数回归识别的是“分布位置上的条件关联差异”，无法消除遗漏变量与反向因果造成的内生性。 |

> [!software-impl] 软件实现
> - **数据来源** 横截面调查匹配数据或面板数据库。
> - **核心包或命令** Stata（`qreg`、`sqreg`）、R（`quantreg::rq`）、Python（`statsmodels.regression.quantile_regression.QuantReg`）。
> - **实现流程** 先运行 OLS 建立均值基准 → 在 10–90 分位点循环估计条件分位数系数 → 可按学段等子样本分别估计 → 绘制分位数系数曲线及置信带。
> - **报告标准** 报告各分位点系数、稳健或自助法标准误、显著性水平以及与 OLS 系数的对比。

> [!method-stack] 变量与诊断
> - **数据结构** 大样本横截面数据或面板数据。
> - **变量** 连续型因变量、核心连续解释变量及背景控制变量。
> - **识别假设** 条件分位数函数关于参数呈线性形式，且误差项在目标分位点处满足条件分位数为零。
> - **诊断与检验** 分位点间斜率相等性 Wald 检验、样本量在极端分位点（如 10 或 90 分位）的稳健性检查。

---

> [!method-fit] 适用判断
> - **适合使用** 需要检验教育投入或学业成绩对低、中、高不同能力群体是否存在补偿效应或边际递减效应的研究。[[Argument_Qian_Cao_2026_EDR|(钱佳和曹义兰, 2026)]]
> - **谨慎使用** 子样本量偏小时，极端分位点（如第 10、90 分位）的估计波动较大，应关注置信区间宽度。
> - **不适合使用** 因变量为高度离散类别变量或样本量极小的情形。

---

> [!method-limits] 方法局限
> - **测量偏误** 存在经典测量误差或样本截断时，分位数系数估计同样会出现衰减偏误。
> - **可比边界** 不同子样本的分位数回归各自基于子样本内的条件分布，跨组系数比较须注意分布位置含义差异。
> - **误用风险** 将条件分位数回归系数误读为个体从低能力升至高能力时的纵向因果弹性。
> - **补救方式** 与分层回归、[[Ordinary Least Squares|OLS]] 及多层模型并行报告，交叉核验整体趋势与分组特征。

---

> [!entry-map] 相关条目
>
> | 条目 | 类型 | 关系 |
> |:-----|:-----|:-----|
> | [[Creativity]] | 测量对象 | 教育实证研究常将其作为因变量，检验学业成绩在不同创造力分位点上的异质性影响。 |
> | [[Heterogeneity]] | 概念 | 分位数回归直接用于刻画变量效应沿结果分布呈现的条件异质性。 |
> | [[Ordinary Least Squares]] | 替代方法 | OLS 估计条件均值效应，分位数回归将其扩展至完整条件分布。 |
> | [[Multiple Regression]] | 上位方法 | 二者同属多元线性参数建模框架，差异在于损失函数设定。 |

---

> [!evidence-grid-a] 相关研究索引
> - [[Argument_Qian_Cao_2026_EDR|钱佳和曹义兰 (2026)]] — 在整体与分学段样本中运用条件分位数回归，证实科学成绩对学生创新能力的正向影响在 10～60 分位显著为正、70 分位及以后不再显著，呈现边际递减特征。
