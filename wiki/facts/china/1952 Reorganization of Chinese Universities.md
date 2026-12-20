---
title: 1952 Reorganization of Chinese Universities
aliases:
  - 1952年院系调整
  - 全国高校院系调整
  - 院系调整
  - 1952 年全国高校院系调整
summary: "1952 年中国参照苏联模式实施的全国高等学校院系重组，强化工科、师范与农医等单科性专门学院建设；在当代实证教育研究中，各省迁入院系数量常被用作识别高校政策效应的外生历史工具变量。"
type: fact
subtype: event
region: china
fact_region: "china"
fact_kind: "event"
fact_related_count: 9
fact_related_level: 0
fact_related_stars: "☆"
fact_related_color: "#fef3c7"
tags:
  - region/china
  - theme/higher-education
  - history/education
  - theme/causal-inference
related_concepts:
  - "[[Variable]]"
  - "[[Null Hypothesis]]"
related_theories: []
related_methods:
  - "[[Instrumental Variables]]"
  - "[[Natural Experiment]]"
  - "[[Ordinary Least Squares]]"
related_instruments: []
related_persons: []
related_facts:
  - "[[Project 985]]"
  - "[[Strengthening Basic Disciplines Program]]"
  - "[[Ministry of Education of the People's Republic of China]]"
related_arguments:
  - "[[Argument_He_Zhang_Wang_2026_EduEcon]]"
confidence: medium
status: active
created: 2026-12-20
updated: 2026-12-20
---

---

> [!claim] 核心定性
> 1952 年全国高校院系调整是新中国成立初期对高等教育布局进行的系统性重组，深刻塑造了此后数十年中国高校的学科结构与省际分布格局；在当代计量研究中，这一历史事件也常被用于构建识别高等教育改革因果效应的外生[[Instrumental Variables|工具变量]]。[[Argument_He_Zhang_Wang_2026_EduEcon|(何勤等, 2026)]]

> [!event-context] 事件背景
> - **时间跨度 / 空间地理** 集中发生于 1952 年，覆盖全国范围的高等学校体系。
> - **核心当事主体** 中央人民政府教育部及全国各省市高等院校。
> - **深层制度与社会背景** 新中国成立后建立中央集权型计划教育管理体制，参照苏联模式强化工科、师范与农医等单科性专门学院建设，形成综合性大学与专门学院分工体系。

---

> [!indicators] 历史影响与当代方法学应用
> - **学科与省际格局重塑** 院系调整形成的优质高校及院系迁入分布，奠定了中国高水平大学（包括后来入选[[Project 985|985 工程]]的高校）的省际空间基础。
> - **[[Natural Experiment|准自然实验]]工具[[Variable|变量]]来源** [[Argument_He_Zhang_Wang_2026_EduEcon|何勤等 (2026)]]参照既有研究做法（Glaeser & Lu, 2018; 郭丛斌和黄诗茜, 2025），将“1952 年院系调整中各省迁入的 985 院系数量”与样本年份国家财政性教育经费对数相乘，构造随时间变化的工具变量以识别[[Strengthening Basic Disciplines Program|强基计划]]对省级教育科技人才一体化的因果效应。

> [!finding-cards] 工具变量有效性检验（[[Argument_He_Zhang_Wang_2026_EduEcon|何勤等, 2026]]）
> - **相关性条件** 强基计划试点多选在 985 高校，故 1952 年迁入 985 院系数量与试点资格正相关；第一阶段回归系数为 0.114（1% 水平显著），F 统计量为 18.37（大于弱工具临界值 16.38）。
> - **排他性论证** 尚无证据表明 1952 年各省迁入 985 院系数量会直接影响 2016–2023 年省级教育科技人才一体化水平；KP rk LM 统计量为 7.583，拒绝识别不足[[Null Hypothesis|原假设]]。
> - **二阶段结果** 经两阶段[[Ordinary Least Squares|最小二乘法]]估计后，强基计划系数为 0.318（1% 水平显著，N = 240），证实基准结论稳健。

---

> [!entry-map] 相关条目网络
>
> | 条目 | 类型 | 关系 |
> |:-----|:-----|:-----|
> | [[Ministry of Education of the People's Republic of China]] | Fact (Organization) | 主导实施 1952 年全国高校院系调整的中央主管机构。 |
> | [[Project 985]] | Fact (Policy) | 其部分入选高校的省际分布基础可追溯至 1952 年院系调整格局。 |
> | [[Strengthening Basic Disciplines Program]] | Fact (Program) | 实证研究中借用 1952 年院系调整迁入 985 院系数量作为工具变量评估的试点项目。 |
> | [[Instrumental Variables]] | Method | 利用该历史事件外生性处理内生性问题的计量识别方法。 |

---

> [!evidence-grid-a|notitle] 相关研究索引
> - [[Argument_He_Zhang_Wang_2026_EduEcon|何勤等 (2026)]] — 利用 1952 年院系调整各省迁入 985 院系数量与国家财政性教育经费对数的交互项作为工具变量，通过两阶段最小二乘法验证强基计划对省级教育科技人才一体化的促进效应。
> - [[Argument_Zong_Fan_Wang_2026_EduEcon|宗晓华等 (2026)]] — 在两阶段最小二乘法估计中以 1953 年高校净搬迁数作为当前省级高等教育生均经费的工具变量（第一阶段系数 $0.011$，$F=16.87$），处理高等教育投入与新质生产力之间的内生性。
