---
title: hm-Index
aliases:
  - 修正h指数
  - hm指数
  - Schreiber hm-index
summary: "由施赖伯提出的合著校正版 h 指数，通过按作者数量对每篇论文的被引次数进行分数计数后再计算 h 指数，缓解大规模合著导致的个人学术贡献高估。"
type: method
method_type: quantitative
method_family: "quantitative"
method_related_count: 5
method_related_level: 0
method_related_stars: "☆"
method_related_color: "#dcfce7"
cssclasses:
  - method-manual
tags:
  - method/quantitative
  - method/indicator
related_concepts:
  - "[[Unit of Analysis]]"
  - "[[Big Science]]"
related_theories: []
related_methods:
  - "[[h-Index]]"
related_instruments: []
related_persons:
  - "[[Jorge E. Hirsch]]"
related_facts: []
related_arguments:
  - "[[Argument_Liu_Qiu_2026_JECNUES]]"
confidence: medium
status: draft
created: 2026-12-20
updated: 2026-12-20
---

---

> [!def] hm-Index
> 修正 h 指数（$h_m$-index，由 Michael Schreiber 于 2008 年提出）是对传统 h 指数的合著校正指标。该方法依据论文的作者总数对被引或论文计数进行分数分配，再求解满足累计有效分数阈值的最大整数或有效等级，以减少多作者合作论文中个人贡献被重复完整计算造成的膨胀（Schreiber, 2008）。[[Argument_Liu_Qiu_2026_JECNUES|(刘骥和丘霖, 2026)]]

> [!method-scope] 方法范围
> - **测量或估计对象** 考虑合著规模校正后的学者个体累积学术产出与引用影响力。
> - **问题类型** 学者绩效测度、跨合著模式比较与复合引文指标构建。
> - **[[Unit of Analysis|分析单位]]** 单个科研人员及其发表论文集合。
> - **输入数据** 学者每篇论文的被引次数及该论文的作者数量。
> - **输出形式** 实数型修正 h 指数值（作为复合人才指数的核心子指标之一）。

---

> [!method-stack] 方法层级
> - **前置指标** [[h-Index]]（由 [[Jorge E. Hirsch|Jorge E. Hirsch]] 于 2005 年提出）。
> - **下游应用** 可与总引用数、独著被引数、第一作者被引数、最后作者被引数及原始 h 指数共同纳入 Ioannidis et al. (2016) 复合引文指标，进一步计算学者或国家层面的人才指数。[[Argument_Liu_Qiu_2026_JECNUES|(刘骥和丘霖, 2026)]]

---

> [!method-fit] 适用判断
> - **适合使用** [[Big Science|大科学]]时代多作者合作普遍、需要避免将百人合作论文的全部引文等同归功于单一学者的评价场景。[[Argument_Liu_Qiu_2026_JECNUES|(刘骥和丘霖, 2026)]]
> - **谨慎使用** 不同学科的署名惯例与作者排序规则差异显著，跨学科比较仍需辅以标准化或复合指标。

---

> [!method-limits] 方法局限
> - **等额分摊假设** 简单按作者人数均分无法区分第一作者、通讯作者与其他参与者的实际智力贡献差异，故常与独著及首尾作者引文指标联合使用。[[Argument_Liu_Qiu_2026_JECNUES|(刘骥和丘霖, 2026)]]

---

> [!entry-map] 相关条目
>
> | 条目 | 类型 | 关系 |
> |:-----|:-----|:-----|
> | [[h-Index]] | 前置指标 | $h_m$ 指数是对传统 h 指数的合著人数修正版。 |
> | [[Jorge E. Hirsch]] | 人物 | 传统 h 指数的提出者。 |

---

> [!evidence-grid-a] 相关研究索引
> - [[Argument_Liu_Qiu_2026_JECNUES|刘骥和丘霖 (2026)]] — 参考 Ioannidis et al. (2016) 将修正 h 指数（$H_m$）纳入基于 204,643 名科学家引文数据的复合人才指数测算（排除自引）。
