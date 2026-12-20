---
title: Education Index Conversion Factor
aliases:
  - 锚定测试公约折换率
  - 国际测试分数校准法
  - 测试公约折换率
summary: "利用锚定测试与参考测试在共同轮次、科目与学业水平上的均值比率计算公约折换率，将多项国际与区域学生成绩测试分数换算至统一可比尺度的校准方法。"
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
  - theme/educational-assessment
  - theme/comparative-education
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

> [!def] Education Index Conversion Factor
> 锚定测试公约折换率（Education Index Conversion Factor）是参照 Hanushek and Woessmann (2008) 与 Angrist et al. (2021) 提出的跨国学生成绩校准方法。该方法利用锚定测试与参考测试在共同轮次、科目和学业水平上的均值比计算固定折换率，将多个国际与区域测评项目的原始分数统一折算到同一尺度，从而构建可跨国比较的教育质量代理指标。[[Argument_Liu_Qiu_2026_JECNUES|(刘骥和丘霖, 2026)]]

> [!method-scope] 方法范围
> - **测量或估计对象** 不同国际与区域测评项目下的学生[[Learning Outcomes|学习结果]]与国家或地区教育质量代理变量（教育指数）。
> - **问题类型** 跨测评尺度对齐、跨国教育质量指标整合与宏观面板数据库构建。
> - **分析单位** 国家或地区（按年份、轮次、科目与学业水平汇总）。
> - **输入数据** 8 项国际与区域学生成绩测试分数：[[TIMSS]]、[[PIRLS]]、[[PISA]]、[[SACMEQ]]、[[PASEC]]、[[LLECE]]、[[PILNA]] 与低年级阅读评估项目（Early Grade Reading Assessment, EGRA）。
> - **输出形式** 统一口径后的对数化教育指数连续值。

---

> [!formula-step] 步骤一　计算公约折换率与校准后教育指数
> $$d_{sl} = \frac{1}{r}\sum_{r=1}^{r}\frac{\mu(X_{rsl})}{\mu(Y_{rsl})}, \qquad Edu_j = \frac{X_{jyrsl}}{d_{sl}}$$
>
> **这个公式在做什么** 左式计算锚定测试 $X$ 与参考测试 $Y$ 在同一科目 $s$、同一学业水平 $l$ 下跨 $r$ 个测试轮次的平均均值比，得到固定公约折换率 $d_{sl}$；右式用观察分数除以 $d_{sl}$ 得到国家或地区 $j$ 统一尺度后的教育指数 $Edu_j$。[[Argument_Liu_Qiu_2026_JECNUES|(刘骥和丘霖, 2026)]]
>
> **符号说明** $d_{sl}$ 为公约折换率；$r$ 为测试轮次；$s$ 为测试科目；$l$ 为学业水平；$j$ 为国家或地区；$y$ 为年份。
>
> **数学直觉** 当锚定测试的平均得分系统性高于或低于参考测试时，除以固定均值比可将不同测试的刻度伸缩至共同参照基准，避免因国家参与不同测评项目而产生不可比偏差。

> [!method-stack] 数据口径
> - **时间窗口** 对 2000 年以来的测试数据建立固定换算系数统一口径。
> - **尺度变换** 计算完成后对教育指数取对数，以降低回归分析中的异方差与伪回归风险。

---

> [!method-fit] 适用判断
> - **适合使用** 需要整合全球与区域多项异质学业测评以扩大发展中国家覆盖面（如 168 个国家或地区）的跨国教育经济学研究。[[Argument_Liu_Qiu_2026_JECNUES|(刘骥和丘霖, 2026)]]
> - **谨慎使用** 仅依靠均值比率对齐假定不同测评在分布离散度与底层素养构念上近似可通约。

---

> [!method-limits] 方法局限
> - **构念等价假设** 不同测评项目在考核目标、年龄段与课程锚定程度上存在差异（如 [[PISA]] 侧重应用素养而 [[TIMSS]] 侧重课程知识），均值比率折换无法消除深层构念差异。
> - **固定系数刚性** 跨轮次采用固定换算系数假设各项目随时间推移未发生评分标准漂移。

---

> [!entry-map] 相关条目
>
> | 条目 | 类型 | 关系 |
> |:-----|:-----|:-----|
> | [[Learning Outcomes]] | 测量对象 | 该校准方法将多源测评分数转化为统一的学习结果代理指标。 |
> | [[PISA]] | 数据来源 | 纳入统一校准的国际大规模测评项目之一。 |
> | [[TIMSS]] | 数据来源 | 纳入统一校准的国际大规模测评项目之一。 |
> | [[PIRLS]] | 数据来源 | 纳入统一校准的国际大规模测评项目之一。 |

---

> [!evidence-grid-a] 相关研究索引
> - [[Argument_Liu_Qiu_2026_JECNUES|刘骥和丘霖 (2026)]] — 整合 TIMSS、PIRLS、PISA、SACMEQ、PASEC、LLECE、PILNA 与 EGRA 八项测试，以锚定测试公约折换率构建 168 个国家或地区的统一教育指数。
