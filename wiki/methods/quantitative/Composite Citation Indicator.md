---
title: Composite Citation Indicator
aliases:
  - 复合引文指标
  - c-score
  - 复合引用指标
summary: "整合总引用数、h 指数、修正 h 指数以及独著、第一作者、最后作者被引数的六维复合引文测度方法，通过剔除自引、对数最大值归一化与几何平均缓解单一引文指标与合著规模带来的评价偏误。"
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
  - method/indicator
  - theme/scientometrics
  - theme/research-evaluation
related_concepts: []
related_theories: []
related_methods: []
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

> [!def] Composite Citation Indicator
> 复合引文指标（Composite Citation Indicator）是参照 Ioannidis et al. (2016) 构造的多维学者学术贡献测度指标。该方法在剔除自引后，将学者总引用数、[[h-Index|h 指数]]、[[hm-Index|修正 h 指数]]以及不同署名位置（独著、第一作者、最后作者）的被引次数统一做对数最大值归一化，再汇总并取几何平均，从而在跨学科大样本中更均衡地反映学者的独立贡献与合著影响力。[[Argument_Liu_Qiu_2026_JECNUES|(刘骥和丘霖, 2026)]]

> [!method-scope] 方法范围
> - **测量或估计对象** 科学家个体的综合学术影响力与学术贡献（用于汇总构建国家或地区层面的人才指数）。
> - **问题类型** 学术评价、跨合著模式比较与跨国科研人才规模测度。
> - **分析单位** 单个科学家个体（亦可按国家或队列聚合）。
> - **输入数据** 剔除自引后的引文数据库记录（如 [[Scopus]]、[[Google Scholar]]、[[Web of Science]] 等）。
> - **输出形式** 无量纲连续型复合得分。

---

> [!method-position] 方法定位
> - **构念效度** 兼顾引文总量、分布稳健性（$H$）、合著规模校正（$H_m$）以及核心署名角色（独著／首尾位置被引），克服单一引文或单一 h 指数的片面性。
> - **研究者判断** 统计时间窗（如 1996—2022 年）、自引剔除口径、学科范围划分及汇总方式（求和或几何平均）由研究者确定。
> - **不声称回答的问题** 不能直接度量教学质量、社会服务或尚未进入引用周期的突破性原创成果。

> [!method-stack] 方法层级
> - **上位方法** [[Bibliometric Analysis]]。
> - **子指标构成** 总引用数（$NC$）、[[h-Index]]（$H$）、[[hm-Index]]（$H_m$）、独著被引数（$NCS$）、独著或第一作者被引数（$NCSF$）、独著或第一作者或最后作者被引数（$NCSFL$）。

---

> [!formula-step] 步骤一　六项无自引子指标的对数最大值归一化求和
> $$TI = \frac{\log(NC+1)}{\log(NC_{\max}+1)} + \frac{\log(H+1)}{\log(H_{\max}+1)} + \frac{\log(H_m+1)}{\log(H_{m,\max}+1)} + \frac{\log(NCS+1)}{\log(NCS_{\max}+1)} + \frac{\log(NCSF+1)}{\log(NCSF_{\max}+1)} + \frac{\log(NCSFL+1)}{\log(NCSFL_{\max}+1)}$$
>
> **这个公式在做什么** 将跨度悬殊的六项无自引引文指标各自加 1 取对数并除以样本最大值对应对数，映射至 $[0, 1]$ 区间后合成复合得分，再在此基础上取几何平均值用于估计人才指数。[[Argument_Liu_Qiu_2026_JECNUES|(刘骥和丘霖, 2026)]]
>
> **符号说明** $NC$ 为 1996—2022 年总引用数；$NCS$ 为独著被引数；$NCSF$ 为独著或第一作者被引数；$NCSFL$ 为独著或第一作者或最后作者被引数；$H$ 为 h 指数；$H_m$ 为修正 h 指数；带下标 $\max$ 者为样本内对应指标最大值。
>
> **数学直觉** 加 1 后取对数可以避免零值无法取对数，同时压缩极端高被引离群值对总分的主导效应；除以最大值对数后，六项量纲不同的指标位于同一可比区间。

> [!method-stack] 数据口径
> - **自引剔除** 为减少大规模自引造成的虚高偏误，计算前统一排除自引记录。
> - **学科覆盖** 覆盖应用科学、艺术与人文科学、经济与社会科学、健康科学与自然科学五大领域。

---

> [!method-fit] 适用判断
> - **适合使用** 大规模跨学科、跨队列与跨国科学家数据库构建，需要平衡总量、稳健性与署名贡献的情形。[[Argument_Liu_Qiu_2026_JECNUES|(刘骥和丘霖, 2026)]]
> - **谨慎使用** 对刚刚起步的青年科学家队列（如首次发表后不足十至二十年），引用累积尚未充分显现，复合得分容易偏低。
> - **不适合使用** 样本量极小、学科署名惯例截然不同且未做学科归一化的单人聘任或晋升决策。

---

> [!method-limits] 方法局限
> - **引用时滞效应** 引文指标反映累积性影响，对青年学者存在天然滞后，难以即时评估近期前沿成果价值。
> - **最大值敏感性** 分母采用样本内最大值，若存在极个别超级高被引学者，会压缩其余样本的归一化区间。
> - **数据库差异** 不同引文数据库在收录范围与年限上存在差异，混用时需注意口径对齐。

---

> [!entry-map] 相关条目
>
> | 条目 | 类型 | 关系 |
> |:-----|:-----|:-----|
> | [[h-Index]] | 子指标 | 六项核心构成之一，反映产出数量与被引门槛。 |
> | [[hm-Index]] | 子指标 | 六项核心构成之一，校正多合著造成的贡献高估。 |
> | [[Bibliometric Analysis]] | 上位方法 | 该复合指标属于文献计量评价方法体系。 |
> | [[Jorge E. Hirsch]] | 人物 | h 指数提出者，是复合指标的核心基础之一。 |

---

> [!evidence-grid-a] 相关研究索引
> - [[Argument_Liu_Qiu_2026_JECNUES|刘骥和丘霖 (2026)]] — 依据 Ioannidis et al. (2016) 构建剔除自引的六维复合引文指标，测算五大领域 204,643 名科学家的人才指数并开展队列与核密度分析。
