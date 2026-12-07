---
title: Delayed Treatment Control Group
aliases:
  - 延迟处理对照组
  - 延迟处理对照组设计
  - 等候名单对照设计
summary: "在随机对照试验中令所有志愿参与者最终均获得免费干预、仅随机分配启动时间先后，并由后启动组在前期充当对照组，以化解学校和家长抵触并消除选择偏差的实验设计。"
type: method
method_type: quantitative
method_family: "quantitative"
method_related_count: 8
method_related_level: 0
method_related_stars: "☆"
method_related_color: "#dcfce7"
cssclasses:
  - method-manual
tags:
  - method/quantitative
  - method/experimental-design
related_concepts:
  - "[[Selection Bias]]"
  - "[[After-school Programs]]"
  - "[[Summer School]]"
related_theories: []
related_methods:
  - "[[Randomised Controlled Trials]]"
  - "[[Random Assignment]]"
  - "[[Matching]]"
related_instruments: []
related_persons:
  - "[[Robert Slavin]]"
related_facts: []
related_arguments:
  - "[[Argument_Slavin_2002_ER]]"
confidence: medium
status: active
created: 2026-12-07
updated: 2026-12-07
---

---

> [!def] Delayed Treatment Control Group
> 一种应用于教育项目随机评估的[[Random Assignment|随机分配]]变体设计：所有符合条件且自愿参与的学校、班级或学生最终均能获得完整干预服务，研究仅随机决定各参与者进入项目的先后批次，使较晚启动的一组在前期对比窗口内充当对照组。[[Argument_Slavin_2002_ER|(Slavin, 2002, pp. 17–18)]]

> [!method-scope] 方法范围
> - **研究对象** 存在招募阻力、伦理顾虑或高实施成本的教育干预项目，包括全校学前改革模型、课后辅导与暑期学校项目。[[Argument_Slavin_2002_ER|(Slavin, 2002, pp. 17–18)]]
> - **问题类型** 因果识别与可复制项目的实效评估。
> - **分析单位** 整所学校、学段或个体学生。
> - **输出形式** 干预组（先启动组）与延迟对照组（后启动组）在对比期结束时的学业或发展结果差异估计。

> [!citation-card] 免费供给与延迟启动降低招募阻力
> 我们免费向学校提供该项目，分别于 2002–2003 学年或 2003–2004 学年启动（随机分配两个起始日期），后一学年启动组在第一学年充当对照组。这种不向学校收取费用的延迟处理对照组设计易于被学校接受，我们在招募上没有遇到严重困难。[[Argument_Slavin_2002_ER|(Slavin, 2002, p. 18)]]
>
> *We offered schools the program for free, either in 2002–2003 or 2003–2004 (with random assignment to the two start dates). The 2003–2004 group would have served as the control group in 2002–2003. This delayed treatment control group design involving no cost to schools was easy for schools to accept, and we did not have serious recruiting problems.*

---

> [!method-position] 认识论与方法定位
> - **知识观** 基于反事实因果推断逻辑，在确保各方最终受益的条件下保留组间随机等价性，从而在真实教育场景中实现无偏估计。
> - **研究者角色** 负责确定符合条件的志愿参与者池、设计随机分批规则与免费供给机制，并在前期干预窗口结束后向对照组兑现完整干预。
> - **有效性标准** 组间基线等价性、志愿池内部低流失率，以及对比窗口期内对照组未提前接触同类干预的处理隔离度。
> - **不声称回答的问题** 当所有对照组在后续周期均转为处理组后，单一延迟设计无法直接提供跨越多个学年的长期纯粹空白对照追踪结果。

> [!method-stack] 方法层级
> - **研究设计** [[Randomised Controlled Trials|随机对照试验]]（Randomised Controlled Trial, RCT）的实施与分组变体。
> - **分组机制** 志愿参与者池内[[Random Assignment|随机分配]]启动时间（如第一学年对比第二学年、春季学期对比秋季学期、即刻参与对比延后参与）。
> - **配套激励** 对参与学校或家庭免除项目采购与实施费用。

---

> [!proc] 通用程序
> 1. 界定目标项目与适用群体，面向学校或家长公开招募自愿参与者，明确承诺所有入选者均将获得该项目服务。
> 2. 在志愿参与者池内执行随机分配，将其划分为即刻启动的处理组与延后启动的对照组。
> 3. 在第一阶段干预窗口期内，仅对先启动组实施项目，后启动组维持常规教学或等待状态作为对照。
> 4. 在第一阶段结束时采集两组同一测量指标的后测数据，估计项目净效应。
> 5. 对比窗口结束后，向延迟对照组提供相同的免费项目实施，完成伦理与招募承诺。

> [!method-stack] 数据与变量
> - **数据结构** 对比窗口期内的双组前测-后测嵌套或个体实验数据。
> - **样本与单位** 可在学校层分配（如学前项目 2002–2003 对 2003–2004 学年），亦可在经家长同意的学生个体层分配（如一年级课后辅导春季对秋季、暑期学校即刻对延后）。[[Argument_Slavin_2002_ER|(Slavin, 2002, p. 18)]]
> - **变量或测量** 基线前测成绩、干预阶段统一结果测验，以及各批次依从性记录。

---

> [!method-fit] 适用判断
> - **适合使用** 学校不愿承担多年落入纯对照组风险，或家长希望孩子最终都能接受课后辅导、[[Summer School|暑期学校]]及学前支持服务的项目评估场景。[[Argument_Slavin_2002_ER|(Slavin, 2002, pp. 17–18)]]
> - **谨慎使用** 需要评估多年持续干预累积效应的项目，需评估对比窗口期是否足以显现完整教学效果。
> - **不适合使用** 需观察超长周期自然对照演化且研究方无法保障对照组最终免费接续实施的项目。

---

> [!method-limits] 方法局限
> - **长期对照窗口受限** 一旦延迟对照组按承诺启动干预，研究便失去持续多学年的未处理对照参照系。
> - **经费保障依赖** 研究方通常须承担免费向全部志愿学校或学生提供项目的成本，若资金不足（如未获资助的学前方案），设计便难以落地。[[Argument_Slavin_2002_ER|(Slavin, 2002, p. 18)]]
> - **补救方式** 可将整校项目按学段交叉分配（例如随机分配校内 K–2 年级与 3–5 年级分担实验与对照角色），在每校均有受益的同时保留更长对比周期。[[Argument_Slavin_2002_ER|(Slavin, 2002, p. 18)]]

---

> [!entry-map] 相关理论与方法
>
> | 条目 | 类型 | 关系 |
> |:-----|:-----|:-----|
> | [[Selection Bias]] | 概念 | 延迟处理对照组通过从志愿池内随机分批，直接消除学生或学校层面的自选择偏差。 |
> | [[Random Assignment]] | 前置方法 | 延迟处理对照组以志愿池内的随机分配为前提，仅随机决定启动先后而非是否给予干预。 |
> | [[Randomised Controlled Trials]] | 上位方法 | 属于随机对照试验在教育现场化解招募阻力与伦理障碍的具体设计方案。 |
> | [[Matching]] | 替代方法 | 当政策或经费完全无法实施随机分批时，严格匹配设计作为次优替代方案使用。 |

---

> [!evidence-grid-a] 相关研究索引
> - [[Argument_Slavin_2002_ER|Slavin (2002)]]：通过贝蒂·钱伯斯（Bette Chambers）好奇角学前模型、托克斯·法绍拉（Toks Fashola）一年级课后辅导与杰夫·博尔曼（Geoff Borman）暑期学校三项案例，论证免费供给下的延迟处理对照组设计可显著降低招募阻力并支撑多领域随机评估（pp. 17–18）。
