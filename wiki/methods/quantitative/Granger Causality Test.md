---
title: Granger Causality Test
aliases:
  - 格兰杰因果检验
  - 格兰杰因果分析
  - Granger Causality
summary: "基于时间序列预测增量的统计检验方法，通过检验变量的滞后项是否显著提升对另一变量当前值的预测能力，评估时间先后关系与动态滞后稳健性。"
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
  - method/econometrics
related_concepts:
  - "[[Causality]]"
  - "[[Variable]]"
  - "[[Unit of Analysis]]"
  - "[[Counterfactual]]"
related_theories: []
related_methods:
  - "[[Statistical Significance]]"
  - "[[Ordinary Least Squares]]"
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

> [!def] Granger Causality Test
> 格兰杰因果检验（Granger [[Causality]] Test）是一种针对时间序列或带时序滞后结构面板数据的预测性因果检验方法。该方法通过检验[[Variable|变量]] $X$ 的滞后值在控制变量 $Y$ 自身滞后信息后能否显著改善对 $Y$ 当前值的预测，判断是否存在统计意义上的格兰杰领先关系，并常用于在基准回归存在时序惯性与双向关联风险时检验参数估计的稳健性。[[Argument_Liu_Qiu_2026_JECNUES|(刘骥和丘霖, 2026)]]

> [!method-scope] 方法范围
> - **测量或估计对象** 变量之间在时间维度上的先后预测关系与滞后影响系数。
> - **问题类型** 时序领先关系检验、内生性与双向因果风险排查、基准回归稳健性检验。
> - **[[Unit of Analysis|分析单位]]** 国家、地区或系统在多期时间序列中的观测值。
> - **输入数据** 平稳时间序列或通过单位根检验确认平稳性后的面板数据。
> - **输出形式** 滞后项联合[[Statistical Significance|显著性检验]]统计量（$F$ 或 Wald 统计量）、$p$ 值及滞后期回归系数。

---

> [!method-stack] 变量与诊断
> - **前置检验** 须先执行单位根检验（Unit Root Test），防止非平稳序列引发伪回归。
> - **滞后阶数** 依据信息准则（如 AIC、BIC）或理论时滞特征选择合适滞后阶数。
> - **稳健性对照** 比较滞后期估计系数与基准 [[Ordinary Least Squares|OLS]] 回归系数的符号、量级与显著性差异。[[Argument_Liu_Qiu_2026_JECNUES|(刘骥和丘霖, 2026)]]

---

> [!method-fit] 适用判断
> - **适合使用** 核心解释变量存在明显时序惯性与效果滞后（如人才培养对经济、教育与科技产出的延迟效应），需要排查双向因果干扰。[[Argument_Liu_Qiu_2026_JECNUES|(刘骥和丘霖, 2026)]]
> - **不适合使用** 纯横截面无时间顺序数据，或直接将其结果等同于结构意义上的绝对因果证明。

---

> [!method-limits] 方法局限
> - **预测关系不等同于真实因果** 若存在未观测到的共同驱动因子，时间先后关系仍可能产生虚假的格兰杰显著性。
> - **滞后阶数敏感性** 不同滞后阶数选择可能导致检验结论发生变化。

---

> [!entry-map] 相关条目
>
> | 条目 | 类型 | 关系 |
> |:-----|:-----|:-----|
> | [[Ordinary Least Squares]] | 配合方法 | 基准 OLS 回归后常以滞后期模型与格兰杰因果检验核验内生性稳健程度。 |
> | [[Causality]] | 概念 | 格兰杰因果检验刻画统计预测意义上的时序领先，不等同于[[Counterfactual\|反事实]]结构因果。 |

---

> [!evidence-grid-a] 相关研究索引
> - [[Argument_Liu_Qiu_2026_JECNUES|刘骥和丘霖 (2026)]] — 在基准回归外进行单位根检验与格兰杰因果检验，考察滞后一期人才指数对人均 GDP、教育指数与科技指数的效应，结果与基准回归仅差 0.07–0.15 个百分点，验证估计稳健。
