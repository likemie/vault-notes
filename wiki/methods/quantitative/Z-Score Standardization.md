---
title: Z-Score Standardization
aliases:
  - Z-score 标准化
  - Z-score
  - Z 分数标准化
  - 标准分数标准化
summary: "通过减去均值并除以标准差将数据转化为无量纲标准分数的预处理方法，用于消除不同综合指数在主题数量或量纲上的差异以支持横向省域比较。"
type: method
method_type: quantitative
method_family: "quantitative"
method_related_count: 0
method_related_level: 0
method_related_stars: "☆"
method_related_color: "#dcfce7"
cssclasses:
  - method-manual
tags:
  - method/quantitative
  - method/statistical
  - theme/policy-analysis
confidence: medium
status: draft
created: 2026-12-20
updated: 2026-12-20
---

---

> [!def] Z-Score Standardization
> Z-score 标准化（Z-Score Standardization）是一种常用的数据无量纲化预处理方法。它通过消除不同指标在主题数量、量级或单位上的差异，使多项综合指数在同一相对尺度下具备横向可比性。[[Argument_Wei_2026_JSHE|(魏韵等, 2026)]]

> [!method-scope] 方法范围
> - **测量或估计对象** 各观察单元在某项指标上相对样本均值的偏离位置。
> - **问题类型** 数据预处理与跨维度可比化。
> - **输入数据** 具有均值与正标准差的定量序列。
> - **输出形式** 均值为 0、标准差为 1 的标准分数序列。

---

> [!method-fit] 适用判断
> - **适合使用** 多维度综合指数横向比较（例如不同维度所含主题数不等时的省域比较）。[[Argument_Wei_2026_JSHE|(魏韵等, 2026)]]
> - **不适合使用** 需要保留指标间绝对差异信息或计算[[Coefficient of Variation|变异系数]]（分母为均值）的环节；此类测算应保留原始指数值。

---

> [!entry-map] 相关条目
>
> | 条目 | 类型 | 关系 |
> |:-----|:-----|:-----|
> | [[Coefficient of Variation]] | 配套方法 | 省域比较采用 Z-score 标准化值，均衡度计算则保留原始值以免破坏变异系数分母定义。 |
> | [[Descriptive Analysis]] | 上位方法 | 属于定量描述与比较分析中的常用标准化步骤。 |

---

> [!evidence-grid-a] 相关研究索引
> - [[Argument_Wei_2026_JSHE|魏韵等 (2026)]] — 在省级“十五五”规划六大维度指数的省域比较中采用 Z-score 标准化以消除主题数量差异，而在均衡度计算中保留三项原始指数以维持绝对差异信息。
