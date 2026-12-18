---
title: Regression to the Mean
aliases:
  - 回归均值
  - 回归均数
  - 均值回归
  - 统计回归
  - Statistical Regression
summary: "因测验包含随机测量误差，依据前测极端高分或低分筛选的群体在重测时得分自发向总体均值靠拢的统计现象；在教育干预评估中若缺乏同水平对照组，会系统虚增低分组效应量并压低高分组效应量"
type: concept
domain: "research-methodology"
related_count: 17
related_level: 1
related_stars: "⭐"
related_color: "#bfdbfe"
tags:
  - concept/research-methodology
  - statistics/measurement-error
  - theme/internal-validity
  - theme/effect-size
related_concepts:
  - "[[Internal Validity]]"
  - "[[Reliability]]"
  - "[[Fade-out Effect]]"
  - "[[Scaling Up]]"
  - "[[Floor and Ceiling Effects]]"
  - "[[Implementation Fidelity]]"
  - "[[Standardized Tests]]"
  - "[[Variable]]"
related_theories: []
related_methods:
  - "[[Intervention Research]]"
  - "[[Meta-analysis]]"
  - "[[Effect Size]]"
  - "[[Pre-test and Post-test]]"
  - "[[Quantitative Research]]"
  - "[[Accounts]]"
  - "[[Random Assignment]]"
  - "[[Quasi-Experimental Designs]]"
related_instruments: []
related_persons: []
related_facts: []
related_arguments:
  - "[[Argument_Higgins_2016_IJRME]]"
confidence: high
status: active
created: 2026-12-09
updated: 2026-12-18
---

---

> [!def] Regression to the Mean
> 回归均值（Regression to the Mean，亦称回归均数或统计回归）指在存在不完全可靠测量（即测验分数包含随机误差）的重复测量情境中，依据首次测验极端低分或极端高分筛选出的群体，在第二次测验中得分往往自发向总体平均水平靠拢的统计规律。在教育[[Intervention Research|干预研究]]与跨[[Meta-analysis|元分析]]比较中，若针对高分或低分学习者群体开展干预评估却未设置同等学业水平对照组，回归均值会系统性虚增低分组观测[[Effect Size|效应量]]并压低高分组观测效应量，构成威胁[[Internal Validity|内部效度]]与跨研究可比性的重要统计偏差（[[Argument_Higgins_2016_IJRME|Higgins & Katsipataki, 2016, p. 248]]）。

> [!concept-lens|notitle] 概念透镜
> - **含义** 由非完美前[[Pre-test and Post-test|后测]]相关（$r < 1$）引发的统计收缩效应：极端初测分数包含较大同向随机误差，重测时该误差消退使分数向总体均值回落。
> - **用途** 帮助研究者与实践者识别补救教学或拔尖项目评估中的虚假增量或虚假衰减，防止将统计测量伪影误判为教学干预效果。
> - **边界** 仅源于极端选样与不完全[[Reliability|信度]]测量的统计机制，有别于真实的干预[[Fade-out Effect|效应衰减]]或学生自然成熟增长。

> [!citation-card|notitle] 希金斯与卡齐帕塔基论极端群体比较中的回归均值偏差
> 针对分布两端（高分或低分学习者）报告效应[[Quantitative Research|量的研究]]，若未与同等学业水平组作对照，很可能受回归均值影响：这会虚增低分学生的效应量（他们在重测时更易取得更高分数），并在将高分学生与“中等”学生比较时压低高分学生的效应量。当前后测相关系数为 0.8 时，回归均值在低分与中等学生前后测差值变异中占比可高达 20%。[[Argument_Higgins_2016_IJRME|(Higgins & Katsipataki, 2016, p. 248)]]
>
> *Finally, studies reporting effect sizes with groups from either end of the distribution (high attaining or low attaining learners) are likely to be affected by regression to the mean if they do not compare similar learning levels (Schagen and Hodgen 2009). This would inflate effect sizes for low attaining pupils (who are more likely to get higher marks on re-test) and depress effect sizes for high performing students when they are compared with ‘average’ pupils. If the correlation between pre-test and post-test is 0.8, regression to the mean may [[Accounts|account]] for as much as 20% of the variation in the difference between test and retest scores when comparing low and average students.*

> [!boundary]- 概念边界
> - 不等于 [[Fade-out Effect|效应衰减]] — 效应衰减反映真实干预成效随时间推移或[[Scaling Up|规模化推广]]而减弱；回归均值是由随机测量误差与极端选样共同制造的统计伪影。
> - 不适用于 — 通过[[Random Assignment|随机分配]]将同等学业水平的极端群体等概率分入实验组与对照组的设计（此时两组承受相同的回归均值趋势，组间差值可抵消该偏差）。

---

> [!contrast-table|notitle] 概念辨析
> | 维度 | 回归均值（Regression to the Mean） | [[Floor and Ceiling Effects\|天花板与地板效应]] | [[Fade-out Effect\|效应衰减]] |
> |------|--------|----------------|----------------|
> | 发生机制 | 测验信度低于 1 且按极端初测分数选样，重测误差向均值回落 | 测验量尺上下限受限，压缩极端分数段的得分变异空间 | 干预停止或规模化推广后真实学业收益逐步收窄 |
> | 对低分组影响 | 重测自然提分，无同水平对照时虚增观测效应量 | 前测触底或后测受限掩盖真实能力差异 | 长期追踪中早期补救增益减弱 |
> | 核心控制手段 | 同等学业水平随机对照组与高信度测验 | 扩展测验难度梯度与量表区分度 | 长期追踪设计与[[Implementation Fidelity\|实施保真度]]维持 |

---

> [!feature] 核心要素
> - **极端分组选样前提** 当评估对象取自成绩分布两端（如补救辅导中的学业落后生或资优项目中的高分生），且缺乏同等起点的对照组时，偏差风险最高（[[Argument_Higgins_2016_IJRME|Higgins & Katsipataki, 2016, p. 248]]）。
> - **不对称方向扭曲** 在将极端群体与普通/中等学生对比时，低分群体因重测更易提分而产生正向高估，高分群体因重测更易回落而产生负向低估。
> - **前后测相关与信度制约** 测验[[Reliability|信度]]越低、前后测相关系数越小，随机误差在初测极端分数中的占比越大，回归均值效应越强烈。

---

> [!concept-proposition] 命题一｜极端学业群体缺乏同水平对照会通过回归均值系统扭曲效应量方向
> **效应量比较失真机制** 在教育干预评估与二阶综合中，针对极端分数段学生的干预若与普通群体比较，统计回归将直接污染效应量估计与跨策略排序。

> [!claim] Higgins & Katsipataki
> **极端选样下的双向偏差警示** 将回归均值列为跨研究比较效应量的四类统计警示之一，援引 Schagen and Hodgen (2009) 指出，未设同等学业水平对照的低分补救研究易虚增效应量，而与普通学生对照的高分研究则易压低效应量，因此跨元分析比较须审慎核查底层研究的样本分布与对照组设置。[[Argument_Higgins_2016_IJRME|(Higgins & Katsipataki, 2016, p. 248)]]

---

> [!contrast-table] 所有命题归纳
> | 命题类型 | 核心指向 | 适用情境 | 代表学者 |
> |---|---|---|---|
> | **效应量双向扭曲** | 极端群体缺乏同水平对照时虚增低分组效应、压低高分组效应 | 补救干预、资优项目及跨研究效应量比较 | Higgins & Katsipataki |

---

> [!warning|limits] 适用局限
> 仅靠事后统计解读难以彻底消除回归均值，必须依赖研究设计阶段在同等学业水平候选池中实施随机分配或设置严格匹配对照组，并采用高信度[[Standardized Tests|标准化测验]]降低随机测量误差。[[Argument_Higgins_2016_IJRME|(Higgins & Katsipataki, 2016, p. 248)]]

---

> [!empirical-divider]

> [!ref-table]- 其他实证结果（无效应量）
> <span class="concept-other-empirical-table-marker" aria-hidden="true"></span>
>
> | 研究 | 样本与情境 | 研究设计 | [[Variable\|变量]]或指标 | 原始统计结果（无效应量） | 不确定性或显著性 | 解释边界 |
> |---|---|---|---|---|---|---|
> | [[Argument_Higgins_2016_IJRME\|Higgins and Katsipataki (2016)]] | 低分学生与中等学生前后测比较情境（引述 Schagen & Hodgen, 2009） | 统计方法学分析 | 前后测相关系数 $r$；回归均值占测试差值变异比例 | 当 $r = 0.8$ 时，回归均值在低分与中等学生测试差值变异中占比可高达 20%（p. 248） | — | 适用于未设置同等学业水平对照组的前后测比较；若测验信度与前后测相关更低，该占比将进一步上升 |

---

> [!entry-map] 条目关联
>
> | 条目 | 类型 | 关系 |
> |:-----|:-----|:-----|
> | [[Internal Validity]] | 概念 | 回归均值是经典实验与[[Quasi-Experimental Designs\|准实验设计]]中威胁内部效度的核心统计偏误之一。 |
> | [[Reliability]] | 概念 | 测验信度不足与随机测量误差是触发回归均值现象的数理根源。 |
> | [[Floor and Ceiling Effects]] | 概念 | 同属极端分数段常见的测量与统计失真现象，但发生机制有别。 |
> | [[Pre-test and Post-test]] | 方法 | 前后测重复测量是回归均值产生并被观测的直接评估场景。 |
> | [[Effect Size]] | 方法 | 极端群体缺乏同水平对照时，回归均值会系统性虚增或压低标准化效应量估计。 |

---

> [!evidence-grid-a|notitle] 相关研究索引
> - [[Argument_Higgins_2016_IJRME|Higgins and Katsipataki (2016)]] — 将回归均值列为跨研究效应量比较的第四项统计警示，引述 Schagen and Hodgen (2009) 说明前后测相关 0.8 时回归均值可占低分与中等生差值变异的 20%（p. 248）。
