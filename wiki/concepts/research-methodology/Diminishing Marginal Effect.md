---
title: Diminishing Marginal Effect
aliases:
  - 边际递减效应
  - 边际回报递减
  - Diminishing Marginal Returns
summary: "指随着投入或结果分布位置不断升高，单位解释变量带来的新增产出或正向预测效应逐步减弱乃至趋近于零的非线性规律；在科学教育研究中表现为科学成绩对低创新能力群体增益更明显，对高分位群体促益乏力。"
type: concept
domain: "research-methodology"
related_count: 8
related_level: 0
related_stars: "☆"
related_color: "#e5e7eb"
tags:
  - theme/creativity
  - subject/science-education
  - method/quantitative
related_concepts:
  - "[[Creativity]]"
  - "[[Academic Achievement]]"
  - "[[Heterogeneity]]"
  - "[[Examination-Oriented Education]]"
related_theories:
  - "[[Ecological Systems Theory]]"
related_methods:
  - "[[Quantile Regression]]"
  - "[[Ordinary Least Squares]]"
  - "[[Threshold Regression Model]]"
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

> [!def] Diminishing Marginal Effect
> **边际递减效应（Diminishing Marginal Effect）** 是指在其他条件不变时，随着自变量投入增加或[[Dependent Variable|因变量]]所处分位点升高，新增一单位投入或知识积累带来的边际增益不断下降的非线性特征。在科学教育与[[Creativity|创造力]]研究中，它体现为科学成绩对初始创新能力较弱的学生具有较强的补偿性正向预测作用，而对高创新能力学生的进一步提升效力逐渐减弱乃至不再显著。[[Argument_Qian_Cao_2026_EDR|(钱佳和曹义兰, 2026)]]

> [!concept-lens|notitle] 概念透镜
> - **含义** 反映教育投入或学业成绩的回报随学生发展水平升高逐步衰减，呈非线性特征。
> - **用途** 揭示平均回归系数掩盖的能力分化现象，解释为何“筑基”有效但“拔尖”乏力。
> - **边界** 区别于完全无效或全群体负效应，也不同于跨第三变量门槛才起效的非线性加速效应。

> [!citation-card|notitle] 科学成绩向创新能力转化的边际递减特征
> 科学成绩对学生创新能力的正向影响存在边际递减效应，随着学生创新能力的提高，科学成绩的影响逐渐减弱；当科学知识增加到一定水平时，知识的增加并不必然意味着学生创新能力的提高，即高成绩不等于高创新。[[Argument_Qian_Cao_2026_EDR|(钱佳和曹义兰, 2026)]]
>
> *The positive effect of science scores on students' innovation capabilities exhibits diminishing marginal returns: as innovation capability rises, the marginal effect weakens, and beyond a certain level additional knowledge does not automatically yield greater innovation.*

> [!boundary]- 概念边界
> - 不等于 整体负效应 — 边际递减描述的是正向斜率沿能力分布或投入水平逐步收窄至趋零；只有在高中等应试挤压更强的特定子样本中才可能转为显著负效应。
> - 区别于 门槛效应 — 门槛效应刻画的是低于阈值不起效、突破阈值后开始生效或加速增强的转折；边际递减则刻画高端增益逐步放缓。

---

> [!feature] 核心要素
> - **低端补偿性收益** 对初始创新能力较弱的群体，系统知识传授能有效补齐认知图式，带来较高的边际促进回报。
> - **高端饱和与衰减** 当学生创新能力或学业知识达到较高位置时，常规标准化知识积累难以再激发出同比例的创新增量。
> - **应试挤出风险** 若高成绩的获取高度依赖重复训练和唯一标准答案强化，则会进一步削弱求异思维与不确定性容忍度，强化边际递减。[[Argument_Qian_Cao_2026_EDR|(钱佳和曹义兰, 2026)]]

---

> [!concept-proposition] 命题一｜单一知识积累对创新能力呈现筑基强、拔尖弱的边际递减规律
> **非线性回报分化机制** 创新能力需要扎实知识作为起点，但高阶创新无法靠线性堆砌学科成绩持续获得；识别边际递减有助于确立面向不同能力水平的差异化培养策略。

> [!claim] 钱佳和曹义兰
> **分位数下行与结构性拔尖困境** 在控制背景变量后，以[[Quantile Regression|条件分位数回归]]检验可见科学成绩对创新能力的预测系数整体沿分位点下行：低中分位获得显著补偿性收益，高分位不再显著。这呼应了国内拔尖创新人才培养中均值高而方差小、最头部学生创造力不足的结构性矛盾。[[Argument_Qian_Cao_2026_EDR|(钱佳和曹义兰, 2026)]]

---

> [!empirical-divider]

> [!ref-table]- 其他实证结果（无效应量）
> <span class="concept-other-empirical-table-marker" aria-hidden="true"></span>
>
> | 研究 | 样本与情境 | 研究设计 | 变量或指标 | 原始统计结果（无效应量） | 不确定性或显著性 | 解释边界 |
> |---|---|---|---|---|---|---|
> | [[Argument_Qian_Cao_2026_EDR\|钱佳和曹义兰 (2026)]] | $N = 2{,}871$ 名中国某省小四、初二、高一学生（43 校 131 班，2024 年） | 整体与分学段[[Quantile Regression\|条件分位数回归]]（10～90 分位） | 科学成绩对学生创新能力各分位点的条件回归系数 | 整体样本在 10～60 分位显著为正，70 分位及以后不显著；义务教育阶段（$N = 2{,}298$）系数全程为正，仅在 10～40 分位显著；高中阶段（$N = 573$）整体为 $-0.122$，负效应集中于 60～70 分位 | 基准 OLS $0.066$（$p < 0.05$）；高中整体 $p < 0.05$ | 反映的是横截面条件分布上的斜率差异，尚需多期面板数据追踪个体层面的动态边际回报 |

---

> [!entry-map] 条目关联
>
> | 条目 | 类型 | 关系 |
> |:-----|:-----|:-----|
> | [[Creativity]] | 概念 | 科学成绩表现出边际递减效应的核心结果构念。 |
> | [[Academic Achievement]] | 概念 | 作为知识储备指标呈现低分位强预测、高分位衰减的特征。 |
> | [[Heterogeneity]] | 概念 | 边际递减效应是效应沿结果分布呈现异质性的典型表现形式。 |
> | [[Examination-Oriented Education]] | 概念 | 加剧高端创新收益递减与高中中等分位负效应的外部制度背景。 |
> | [[Quantile Regression]] | 方法 | 刻画各条件分位点斜率逐步下行特征的核心计量工具。 |
> | [[Threshold Regression Model]] | 方法 | 与边际递减形成互补的非线性模型，用于检验起效与加速门槛。 |

---

> [!evidence-grid-a|notitle] 相关研究索引
> - [[Argument_Qian_Cao_2026_EDR|钱佳和曹义兰 (2026)]] — 运用整体与分学段条件分位数回归，证实科学成绩对学生创新能力的正向影响呈边际递减效应（10～60 分位显著为正，70 分位及以后不再显著）。
