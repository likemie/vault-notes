---
title: Kernel Density Estimation
aliases:
  - 核密度估计
  - KDE
summary: "利用核函数平滑样本观测点以估计随机变量概率密度曲线的非参数统计方法，常用于观察群体分布位置、峰度、拖尾与多极分化趋势。"
type: method
method_type: quantitative
method_family: "quantitative"
method_related_count: 6
method_related_level: 0
method_related_stars: "☆"
method_related_color: "#dcfce7"
cssclasses:
  - method-manual
tags:
  - method/quantitative
  - method/statistical
related_concepts:
  - "[[Variable]]"
  - "[[Unit of Analysis]]"
related_theories: []
related_methods:
  - "[[Sample Size Determination]]"
  - "[[Violin Plot]]"
  - "[[Cohort Study]]"
related_instruments: []
related_persons: []
related_facts: []
related_arguments:
  - "[[Argument_Liu_Qiu_2026_JECNUES]]"
confidence: medium
status: draft
created: 2026-12-20
updated: 2026-12-20
---

---

> [!def] Kernel Density Estimation
> 核密度估计（Kernel Density Estimation, KDE）是一种用于估计随机[[Variable|变量]]未知概率密度函数的非参数统计方法。该方法以每个样本点为中心放置平滑核函数（如伊番科尼可夫核函数 Epanechnikov kernel），按带宽参数加权叠加生成连续的密度分布曲线，具有稳健性高与模型依赖程度低的特点（Okabe et al., 2009）。[[Argument_Liu_Qiu_2026_JECNUES|(刘骥和丘霖, 2026)]]

> [!method-scope] 方法范围
> - **测量或估计对象** 连续型随机变量在特定时间截面的分布位置、形态宽度、拖尾延展性与波峰极化结构。
> - **问题类型** 分布描述、跨国或跨群体动态演进比较、差异缩窄与极化趋势识别。
> - **[[Unit of Analysis|分析单位]]** 国家、地区、队列或个体观测值。
> - **输入数据** 一维或多维连续型数值变量样本。
> - **输出形式** 连续概率密度估计曲线及相应带宽参数。

---

> [!formula-step] 关键公式　一维核密度估计函数
> $$\hat{f}_h(x) = \frac{1}{n h} \sum_{i=1}^{n} K\left(\frac{x - x_i}{h}\right)$$
>
> **这个公式在做什么** 以样本点 $x_i$ 为中心，使用核函数 $K(\cdot)$ 与带宽 $h$ 对局部观测频度进行平滑加权，得到位置 $x$ 处的估计概率密度。[[Argument_Liu_Qiu_2026_JECNUES|(刘骥和丘霖, 2026)]]
>
> **符号说明** $n$ 为样本观测总数，$h > 0$ 为带宽（bandwidth），$K(\cdot)$ 为满足非负与积分为 1 的核函数（如 Epanechnikov 核函数 $K(u) = \frac{3}{4}(1-u^2)\mathbf{1}_{|u|\le 1}$）。

---

> [!method-fit] 适用判断
> - **适合使用** 无需预设正态等参数分布假设时，用于描绘大样本的偏态、双峰或多峰结构以及跨期演变动态。[[Argument_Liu_Qiu_2026_JECNUES|(刘骥和丘霖, 2026)]]
> - **谨慎使用** [[Sample Size Determination|样本量]]过小或带宽选取不当时，曲线可能过度平滑或出现虚假毛刺。
> - **不适合使用** 需要进行参数假设检验或因果效应识别的情形。

---

> [!method-limits] 方法局限
> - **带宽依赖性** 带宽过大易掩盖双峰等真实极化特征，带宽过小易放大局部噪声。
> - **边界偏误** 在变量有明确上下界时，标准核密度曲线可能在边界附近产生概率泄漏。

---

> [!entry-map] 相关条目
>
> | 条目 | 类型 | 关系 |
> |:-----|:-----|:-----|
> | [[Violin Plot]] | 可视化呈现 | 小提琴图常以核密度估计曲线直观展示分组分布形态。 |
> | [[Cohort Study]] | 搭配设计 | 分队列绘制核密度曲线可揭示不同时期群体分布的历时演进。 |

---

> [!evidence-grid-a] 相关研究索引
> - [[Argument_Liu_Qiu_2026_JECNUES|刘骥和丘霖 (2026)]] — 选用 Epanechnikov 核函数对七国集团与中国 150,049 名科学家（1930—2019 年九个队列）的人才指数实施核密度估计，刻画绝对差异缩窄及双峰向单峰演变趋势。
