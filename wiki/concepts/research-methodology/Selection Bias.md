---
title: Selection Bias
aliases:
  - 选择偏差
  - 选择性偏倚
  - 自选择偏差
summary: "在非随机对比研究中，因参与者自愿报名、机构筛选或项目分配机制导致处理组与对照组在未测量先在特征上存在系统性差异，从而混淆干预净效应的因果偏误机制。"
type: concept
domain: "research-methodology"
related_count: 15
related_level: 1
related_stars: "⭐"
related_color: "#bfdbfe"
tags:
  - method/causality
  - method/experimental-design
  - theme/evidence-standards
related_concepts:
  - "[[Causality]]"
  - "[[External Validity]]"
  - "[[Pre-test and Post-test]]"
  - "[[Student Motivation]]"
  - "[[Variable]]"
  - "[[After-school Programs]]"
  - "[[Summer School]]"
  - "[[Cooperative Learning]]"
related_theories: []
related_methods:
  - "[[Random Assignment]]"
  - "[[Randomised Controlled Trials]]"
  - "[[Matching]]"
  - "[[Quasi-Experimental Designs]]"
related_instruments: []
related_persons:
  - "[[Robert Slavin]]"
related_facts:
  - "[[Comprehensive School Reform Program]]"
related_arguments:
  - "[[Argument_Slavin_2002_ER]]"
confidence: medium
status: active
created: 2026-12-07
updated: 2026-12-23
---

---

> [!def] Selection Bias
> 在项目评估与准实验比较中，由于学生自愿报名、行政分班筛选，或教师、学校自主决定是否实施某一干预方案，使处理组与对照组在干预开始前即存在系统性差异，进而令观测到的结果差异混杂了先在特征而非纯粹源自项目效应的因果偏差。[[Argument_Slavin_2002_ER|(Slavin, 2002, p. 17)]]

> [!concept-lens|notitle] 概念透镜
> - **含义** 干预组与对照组之间的非等价性源于进入处理的筛选或自选择机制，且关键混杂特征往往未被测验或人口学变量捕获。
> - **用途** 帮助研究者和政策制定者判定何时必须采用[[Random Assignment|随机分配]]，何时可在控制前测与人口学特征后采用严格[[Matching|匹配]]设计作为补充。[[Argument_Slavin_2002_ER|(Slavin, 2002, pp. 17–18)]]
> - **边界** 针对学生层面的自选择或分班筛选，事后控制前测难以消除未测差异；针对志愿教师或学校的匹配比较，即使控制了校级前测，其[[External Validity|外部效度]]仍受限于愿意主动参与的群体。[[Argument_Slavin_2002_ER|(Slavin, 2002, p. 17)]]

> [!citation-card|notitle] 匹配实验中的两类选择偏差来源
> 在匹配实验中，观察到的差异始终有可能由处理之外的因素所致，即一组学校或教师愿意实施某项处理而另一组不愿，或者一组学生自愿选择或被选入该处理而其他学生没有。[[Argument_Slavin_2002_ER|(Slavin, 2002, p. 17)]]
>
> *In a matched experiment, it is always possible that observed differences are due not to treatments but to the fact that one set of schools or teachers was willing to implement a given treatment while another was not, or that a given set of students selected themselves or were selected into a given treatment while others were not.*

> [!boundary]- 概念边界
> - 区别于可观测基线差异 — 仅凭[[Pre-test and Post-test|前测]]分数与人口学特征匹配的对比组仍可能遗漏[[Student Motivation|学习动机]]、家长支持或尽责性等未测量甚至不可测量的先在因素。[[Argument_Slavin_2002_ER|(Slavin, 2002, p. 17)]]
> - 区别于[[External Validity|外部效度]]局限 — 选择偏差首先威胁内部因果归因；但在学校或教师志愿参与的匹配研究中，即便汇总前测消除了大部分内部偏差，推论范围仍限定在志愿学校或教师群体。[[Argument_Slavin_2002_ER|(Slavin, 2002, p. 17)]]

---

> [!contrast-table|notitle] 学生层面与学校/教师层面选择偏差辨析
> | 维度 | 学生层面选择偏差 | 学校/教师层面选择偏差 |
> |---|---|---|
> | **典型场景** | 课后辅导（[[After-school Programs]]）、[[Summer School\|暑期学校]]、资优教育或特殊教育项目。 | 采用[[Cooperative Learning\|合作学习]]的班级或实施[[Comprehensive School Reform Program\|综合学校改革]]模型的学校。 |
> | **混杂来源** | 学生主动参与或筛选者基于未测特征（动机、家长教育支持、尽责性）分班。 | 志愿实施改革的教师或学校团队在教学积极性与能力上可能原本优于非志愿者。 |
> | **前测控制效力** | 前测与人口学匹配难以消除未测心理与家庭支持差异；两名同为智商 130 的儿童入选资优项目与否仍存在分班者知晓但测验未测的差异。 | 全校汇总前测成绩已反映既有师资迄今的整体教学效能，因此控制校级前测与人口学[[Variable\|变量]]可去除大部分师资积极性偏差。 |
> | **设计要求** | 从符合条件的候选池中实施[[Random Assignment\|随机分配]]几乎没有替代方案。 | 随机分配志愿教师或学校仍最优；严格匹配实验偏差属中等程度，适用范围限于志愿群体。 |

---

> [!feature] 选择偏差的核心要素与识别层级
> - **学生自选择与行政筛选** 当干预面向自愿报名或经推荐入选的个体学生时，进入处理组的学生往往具备更高动机或更强家庭支持，前测等价无法保证组间可比性。[[Argument_Slavin_2002_ER|(Slavin, 2002, p. 17)]]
> - **教师与学校志愿参与效应** 主动承担新课程或全校改革的教职员工可能比未参与者更具改革意愿，但学校长期积累的汇总前测成绩吸收了部分既有师资效能差异。[[Argument_Slavin_2002_ER|(Slavin, 2002, p. 17)]]
> - **事前设计与事后对照的分野** 科学评估要求事先周密规划以压缩选择偏差，给予[[Null Hypothesis|零假设]]充分检验机会；事后拼凑对照组或单组前后测设计极少能控制选择偏差。[[Argument_Slavin_2002_ER|(Slavin, 2002, p. 18)]]

---

> [!concept-proposition] 命题一｜选择偏差的发生层级决定了随机分配的不可替代程度
> **分层控制机制** 教育项目评估中不同主体的选择机制决定了未测量混杂的强度，从而划定了随机实验与严格匹配实验的分工边界。

> [!claim] Slavin, R. E.
> **学生层面必用随机化与学校层面适度匹配** [[Robert Slavin|罗伯特·斯莱文]]（Robert E. Slavin）指出，在课后辅导、暑期学校及资优或特殊教育等由学生自选或经筛选入组的项目中，动机、家长支持与尽责性等未测因素会系统性驱动入组结果，使前测匹配失效，唯有在符合条件的候选池内实施随机分配方能确立因果效力；而在全班或全校实施干预的项目中，汇总前测成绩已部分捕捉既有教师团队的累积效能，因此事前严格控制前测与人口学变量的匹配研究可将偏差控制在中等水平，虽仍次于随机实验，但可与随机实验形成互补配置。[[Argument_Slavin_2002_ER|(Slavin, 2002, pp. 17–18)]]

---

> [!concept-proposition] 命题二｜择校与[[School Vouchers|教育券]]项目中的家长自选择在申请与放弃环节形成系统性选择偏差
> **双阶段家庭自选择机制** 揭示面向弱势群体的政策干预即使设定了资格门槛，仍会在申请报名与中签使用两个环节因家庭资源与背景差异产生系统性筛选。

> [!claim] Zhao, Y.
> **教育券申请与弃权环节的多重家庭自选择** [[Yong Zhao|赵勇]]综合美国多城市教育券追踪研究指出，家长自选择在项目进入与留存两端持续制造选择偏差：在密尔沃基项目中，主动申请教育券的家长在教育期望、参与度及对原校不满程度上均显著区别于未申请群体（Witte, 2001）；在多城市随机抽签中，即便获得教育券资格，低收入、非裔及母亲受教育程度较低的家庭放弃使用的比例仍明显偏高（Howell & Peterson, 2006）；而在夏洛特项目中，实际使用教育券入学者显著偏向大学学历家长与双亲家庭（Cowen, 2008）。这一双阶段自选择意味着，择校与教育券项目在制度设计上天然筛选出资源相对占优的参与家庭，既混淆了项目净效应归因，也削弱了惠及最弱势群体的政策初衷。[[Argument_Zhao_2018_TeachersCollegePress_Ch06|(Zhao, 2018, pp. 139–140)]]

---

> [!entry-map] 条目关联
>
> | 条目 | 类型 | 关系 |
> |:-----|:-----|:-----|
> | [[Causality]] | 概念 | 选择偏差是干预评估中最核心的内部效度与因果归因威胁。 |
> | [[External Validity]] | 概念 | 在志愿学校或教师参与的匹配研究中，控制前测后主要剩余限制转为外部效度适用边界。 |
> | [[Pre-test and Post-test]] | 概念 | 汇总前测在学校/教师层面可吸收部分既有效能差异，但在学生层面不足以替代随机分配。 |
> | [[Student Motivation]] | 概念 | 典型的未测量学生先在差异，是课后辅导与资优项目产生选择偏差的关键混杂源。 |
> | [[After-school Programs]] | 概念 | 学生自愿参与特征使其成为学生层面选择偏差的典型高发场景。 |
> | [[Summer School]] | 概念 | 志愿报名机制要求通过随机分配（如延迟处理对照）消除学生层面选择偏差。 |
> | [[School Choice]] | 概念 | 家长主动择校实践在申请与信息获取环节系统放大家庭背景自选择偏差。 |
> | [[School Vouchers]] | 概念 | 教育券项目在申请报名与中签使用两阶段均呈现显著的家长自选择偏差。 |
> | [[Random Assignment]] | 方法 | 从候选池中随机分配是消除学生层面与机构层面选择偏差的根本方法。 |
> | [[Randomised Controlled Trials]] | 方法 | 依托随机分配在样本量充足时排除选择偏差与其他外部混杂因素。 |
> | [[Matching]] | 方法 | 严格匹配设计可在学校/教师层面适度控制可测前测与人口学变量，但通常高估效应量。 |
> | [[Quasi-Experimental Designs]] | 方法 | 在无法随机分配时控制选择偏差的主要替代研究设计类别。 |

---

> [!evidence-grid-a|notitle] 相关研究索引
> - [[Argument_Slavin_2002_ER|Slavin (2002)]]：按学生层面与学校/教师层面拆解选择偏差的混杂机制，论证学生个体自选择项目必须采用随机分配，而全校/全班干预在经费受限时可用多地重复的严格匹配研究作为补充（pp. 17–18）。
> - [[Argument_Zhao_2018_TeachersCollegePress_Ch06|Zhao (2018, Ch. 6)]]：综合密尔沃基、夏洛特及多城市教育券追踪证据，揭示家长在申请与弃权环节的双阶段系统性自选择偏差（pp. 139–140）。
