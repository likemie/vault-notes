---
title: Ecological Fallacy
aliases:
  - 生态谬误
  - 生态学谬误
  - 区群谬误
  - ecological inference fallacy
summary: "将群体聚合数据中的统计关系错误推论至个体层面的分析层次混淆，是跨文化比较与国际大规模教育评估中威胁外部效度与政策归因的核心方法论陷阱。"
type: concept
domain: "educational-philosophy"
related_count: 6
related_level: 0
related_stars: "☆"
related_color: "#e5e7eb"
tags:
  - method/research-methods
  - theme/validity
  - theme/cross-cultural
related_facts:
  - "[[PISA]]"
related_arguments:
  - "[[Argument_Cohen_Manion_Morrison_2011_Routledge_Ch10]]"
  - "[[Argument_Sjøberg_2015_EJMSTE]]"
related_concepts:
  - "[[External Validity]]"
  - "[[Critique of PISA]]"
related_methods:
  - "[[Hierarchical Linear Model]]"
status: active
created: 2026-06-24
updated: 2026-12-07
---

---

> [!def] Ecological Fallacy
> 生态谬误（Ecological Fallacy，又称区群谬误）指将聚合数据（如国家均值、学校均值）中发现的统计关系错误假定为同样适用于个体层面，即直接从群体特征推断个体特征（Morrison, 2009, p. 62）。其核心逻辑缺陷在于假定群体中的每个个体都表现出与群体整体相同的趋势，属于一种统计刻板印象，也是跨文化研究与国际大规模教育评估中威胁外部效度与政策归因的关键陷阱。[[Argument_Cohen_Manion_Morrison_2011_Routledge_Ch10|(Cohen et al., 2011, Ch. 10, pp. 181–182)]]; [[Argument_Sjøberg_2015_EJMSTE|(Sjøberg, 2015)]]

> [!concept-lens|notitle] 概念透镜
> - **含义** 本质是分析层次混淆，把在群体聚合层面观察到的统计关联直接归因或外推到个体层面；群体层面的相关性未必在个体层面成立，甚至可能方向相反。
> - **用途** 提醒研究者与政策制定者在解读国家排名、区域均值与校级汇总数据时严格限定推论层次，避免将宏观群体模式误读为微观个体规律。
> - **边界** 仅针对从群体层面推论个体层面的跨层误推；反方向从个体发现直接外推群体规律属于原子谬误（atomistic fallacy）。

> [!boundary]- 概念边界
> - 不等于原子谬误（atomistic fallacy）：原子谬误是将个体层面的关系错误推广至群体层面，与生态谬误方向相反，但二者同属分析层次混淆。
> - 不等于一般抽样误差：即使群体聚合数据基于大样本或全域普查且估计精准，只要跨层次将群体相关直接解释为个体因果或个体差异，仍构成生态谬误。

---

> [!concept-proposition] 命题一｜跨文化与跨国大规模评估使用国家均值进行比较时，极易掩盖组内变异并诱发跨层次推论谬误
> **聚合均值掩盖与跨国比较陷阱** 在跨文化心理测量与国际学生评估项目（[[PISA]]）分析中，国家层面汇总得分往往隐藏巨大的文化与个体异质性，直接据以推断个体特征或教学因果极易产生方向性误判。

> [!claim] [[Argument_Cohen_Manion_Morrison_2011_Routledge_Ch10|Cohen et al. (2011)]]
> **聚合均值与文化维度刻板印象** 路易斯·科恩（Louis Cohen）等指出，教育与跨文化研究常依赖学校或国家均值数据。例如，即便富裕社区学校的平均考试成绩高于贫困社区学校，也无法据此推断富裕家庭的每个孩子成绩都优于贫困家庭孩子，因为社区均值掩盖了个体层面的巨大变异。同理，霍夫斯泰德（Hofstede, 1980）的文化维度研究被批评将国家层面均值差异等同于个体行为差异；松本与柳（Matsumoto & Yoo, 2006）指出，将国家等同于文化、将群体得分直接套用于个体构成典型的生态谬误，而跨文化数据天然具有多层嵌套结构（个体嵌套于群体、群体嵌套于文化），需要通过多水平建模（multilevel modelling）区分不同层次的效应。[[Argument_Cohen_Manion_Morrison_2011_Routledge_Ch10|(Cohen et al., 2011, Ch. 10, pp. 181–182)]]

> [!claim] [[Argument_Sjøberg_2015_EJMSTE|Sjøberg (2015)]]
> **PISA 科学成绩与学生态度关联的跨层次反转** 斯文·舍贝里（Svein Sjøberg）在剖析国际学生评估项目（[[PISA]]）2006 年科学数据时警示，当以国家作为分析单位时，许多科学均分名列前茅的国家（如芬兰与日本）在学生科学兴趣、未来科学学习取向及未来从事科学职业意愿上呈现强烈负相关（Kjærnsli & Lie, 2011）；但当分析单位转为各国内部的个体学生时，部分相关关系反而呈正相关。若直接从国家群体的负相关推论单个学生“科学成绩越高越厌恶科学”，即构成典型的生态谬误。[[Argument_Sjøberg_2015_EJMSTE|(Sjøberg, 2015)]]

---

> [!tension] 聚合数据的政策价值与跨层次误推风险
> - **聚合数据的现实必要性** 在教育政策与跨国比较中，国家均值、区域统计与校级数据往往是唯一可获得的系统性比较基础，能够揭示宏观制度差异，但推论必须严格限定在群体层面。
> - **多水平建模的统计纠偏** 面对个体嵌套于学校与国家的层级数据，唯有采用多水平建模同步估计组间与组内关系，才能避免将群体层面的统计模式错误外推至个体行为。[[Argument_Cohen_Manion_Morrison_2011_Routledge_Ch10|(Cohen et al., 2011, Ch. 10, pp. 181–182)]]

> [!warning|limits] 适用局限
> 跨文化比较（如 [[PISA]] 分数、霍夫斯泰德文化维度分数）高度依赖国家层面聚合均值，研究者在解读此类数据时必须明确分析单位与推论层级，防止将群体差异无条件外推为个体规律或因果机制。[[Argument_Cohen_Manion_Morrison_2011_Routledge_Ch10|(Cohen et al., 2011, Ch. 10, pp. 181–182)]]; [[Argument_Sjøberg_2015_EJMSTE|(Sjøberg, 2015)]]

---

> [!empirical-divider]

> [!ref-table]- 其他实证结果（无效应量）
> <span class="concept-other-empirical-table-marker" aria-hidden="true"></span>
>
> | 研究 | 样本与情境 | 研究设计 | 变量或指标 | 原始统计结果（无效应量） | 不确定性或显著性 | 解释边界 |
> |---|---|---|---|---|---|---|
> | [[Argument_Sjøberg_2015_EJMSTE\|Sjøberg (2015)]]; Kjærnsli & Lie (2011) | [[PISA]] 2006 参测国 15 岁学生跨国科学数据 | 国家层面与各国内部个体层面相关性比对 | PISA 科学均分与未来科学取向、未来科学职业意愿 | 国家层面：科学均分与未来科学取向 $r = -0.83$，与未来科学职业意愿 $r = -0.53$；各国内部个体层面部分呈正相关 | — | 仅凭国家层面负相关直接推论个体层面关系构成生态谬误 |

---

> [!entry-map] 条目关联
>
> | 条目 | 类型 | 关系 |
> |:-----|:-----|:-----|
> | [[External Validity]] | 概念 | 生态谬误是跨文化与量化比较研究中破坏外部效度与跨层次推广的核心威胁。 |
> | [[Critique of PISA]] | 概念 | 剖析 PISA 国家层面负相关悖论时须以生态谬误界定群体与个体推论边界。 |
> | [[Hierarchical Linear Model]] | 方法 | 多水平建模是处理嵌套数据、同步区分组间与组内效应以规避生态谬误的核心统计工具。 |
> | [[PISA]] | 事实 / 项目 | 以国家均值开展跨国排名的代表性大型评估，其数据解读常面临生态谬误风险。 |

---

> [!evidence-grid-a|notitle] 相关研究索引
> - [[Argument_Cohen_Manion_Morrison_2011_Routledge_Ch10|Cohen et al. (2011, Ch. 10)]] — 界定生态谬误的逻辑本质，以社区学业均值与霍夫斯泰德文化维度为例说明分析层次混淆，并指出多水平建模的纠偏作用。
> - [[Argument_Sjøberg_2015_EJMSTE|Sjøberg (2015)]] — 以 PISA 2006 科学均分与学生科学取向在国家层面呈强负相关而个体层面部分呈正相关为例，警示跨国数据解读中的生态谬误。
