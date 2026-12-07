---
title: Sociometry
aliases:
  - 社会计量学
  - 社会测量法
summary: "Moreno 发展的社会关系强度测量方法，通过社会图呈现群体中选择与被选择的模式，区分明星、对偶、三人组、孤立者等关系结构。"
type: method
method_type: quantitative
method_family: "quantitative"
method_related_count: 6
method_related_level: 0
method_related_stars: "☆"
method_related_color: "#dcfce7"
cssclasses:
  - method-manual
tags:
  - method/quantitative
  - data-collection
  - theme/social-relations
related_concepts:
  - "[[Unit of Analysis]]"
  - "[[Epistemology]]"
related_methods:
  - "[[Network Analysis]]"
  - "[[Qualitative Interview]]"
  - "[[Accounts]]"
related_arguments:
  - "[[Argument_Cohen_Manion_Morrison_2011_Routledge_Ch22]]"
confidence: medium
status: active
created: 2026-07-22
updated: 2026-12-02
---

---

> [!def] Sociometry
> 社会计量学（Sociometry）是由莫雷诺（Moreno, 1934, 1960）发展的社会关系强度测量方法。它通过系统收集群体成员之间“谁选择谁”的定向选择数据，以社会图（sociogram）的形式图示化呈现群体内部的关系结构，从而识别明星、对偶、三人组、幽灵、孤立者与关系链等角色和模式，构成现代社会[[Network Analysis|网络分析]]的早期方法学基础。[[Argument_Cohen_Manion_Morrison_2011_Routledge_Ch22|(Cohen et al., 2011, Ch. 22)]]

> [!method-scope] 方法范围
> - **研究对象** 小群体成员之间的选择与被选择关系，包括友谊、合作、信息寻求与人际影响力等。
> - **问题类型** 适合回答群体中谁受欢迎、谁被孤立、哪些成员形成互惠配对以及群体内存在何种关系链等结构描述问题。
> - **[[Unit of Analysis|分析单位]]** 个体（在群体关系网络中的位置）、对偶（互选配对）、三人组（互选三人）以及群体整体。
> - **输出形式** 社会图（sociogram，以节点与有向连线呈现关系结构）以及选择频次、互选数、群体密度等基础定量指标。

> [!citation-card] Moreno 的社会计量学核心概念定位
> 社会计量学通过记录群体成员之间的定向选择并将之绘制为社会图，直观呈现群体内部的吸引、排斥、互惠与孤立格局。（Moreno, 1934, 1960）[[Argument_Cohen_Manion_Morrison_2011_Routledge_Ch22|(Cohen et al., 2011, Ch. 22)]]
>
> *Sociometry measures the strength and direction of social relationships within a group, displaying patterns of choice and rejection visually in a sociogram.*

---

> [!method-position] [[Epistemology|认识论]]与方法定位
> - **知识观** 认为群体内部的人际关系具有可测量的客观结构，这些结构能够经由系统化的选择数据加以揭示，并进一步影响群体功能与个体行为。
> - **研究者角色** 负责界定群体边界、设计清晰的选择题项（如“你最想和谁一起完成小组项目？”）、严格维护数据保密性，并绘制和量化分析社会图。
> - **有效性标准** 取决于群体边界界定的清晰度、选择问题表述的准确性以及参与者在保密保障下的诚实作答。
> - **不声称回答的问题** 仅揭示外显的选择模式，本身不解释某些个体成为明星或孤立者的深层原因，须结合质性方法追问动机与意义。

> [!method-stack] 方法层级
> - **研究设计** 群体关系横截面测度设计，亦可在教学或团队干预前后进行纵向重复测量以追踪关系演变。
> - **数据收集** 标准化社会计量选择问卷（限定或不限定选择人数，可含正向或负向选择）。
> - **分析方法** 社会图绘制、角色类型识别（明星、对偶、三人组、幽灵、孤立者、链）、选择频数与网络密度计算。
> - **辅助技术** 匿名编码保密管理、有向图可视化工具、后续[[Qualitative Interview|质性访谈]]与[[Accounts|陈述法]]补充。

---

> [!proc] 通用程序
> 1. **界定群体边界** 明确纳入测量的封闭群体范围，例如单个班级或特定工作团队。
> 2. **设计选择问题** 围绕具体互动情境编制清晰题项（如“你最想和谁一起完成项目？”），确定允许选择的数量以及是否包含负向选择。
> 3. **保密收集选择数据** 收集每位成员的定向选择结果，严格确保匿名与保密以降低社会期望干扰与人际伤害风险。
> 4. **绘制社会图** 用节点图形表示个体，用单向或双向箭头表示成员间的选择关系。
> 5. **识别角色与计算指标** 辨别明星、对偶、三人组、幽灵、孤立者与关系链，计算被选频次、互选数和群体密度等定量指标。

> [!method-stack] 数据与变量
> - **数据结构** 群体成员间的有向邻接矩阵（选择者 × 被选择者），记录单向、双向或负向选择关系。
> - **样本与单位** 边界明确的封闭小群体（全员普查），分析单位覆盖个体节点、二元/三元子结构及整体群体。
> - **变量或测量** 关键指标包括入度（被选择次数）、出度（选择他人次数）、互惠配对比例、孤立节点比例及群体连接密度。

---

> [!feature] 社会计量学的六类基本角色概念（Moreno, 1934, 1960）
> - **明星（stars）** 被许多成员选为理想朋友或合作伙伴的高人气节点。
> - **对偶（dyads）** 互相选择的两人配对，构成双向互惠关系。
> - **三人组（triads）** 彼此互相选择的三人组合，构成三向互惠结构。
> - **幽灵（ghosts）** 既不选择他人也不被任何人选择、游离于关系网络之外的成员。
> - **孤立者（isolates）** 选择他人但不被任何人选择、处于单向寻求被拒状态的成员。
> - **链（chains）** 成员依次选择他人形成的单向传递序列，节点间未必存在互惠关系。

---

> [!method-fit] 适用判断
> - **适合使用** 分析班级、教研组或工作团队等小群体的社会关系结构；识别被排斥或孤立的学生；评估群体凝聚力与小团体格局；为后续[[Qualitative Interview|质性访谈]]提供抽样与追问依据。[[Argument_Cohen_Manion_Morrison_2011_Routledge_Ch22|(Cohen et al., 2011, Ch. 22)]]
> - **谨慎使用** 群体边界松散模糊的情境；选择题项措辞可能引导特定作答时；涉及负向选择（如“你最不想和谁一起工作”）且存在人际伦理风险的场合。
> - **不适合使用** 大规模群体或开放性复杂网络（此时社会[[Network Analysis|网络分析]]更合适）；需要直接揭示人际选择背后心理动机与文化意义的研究。

---

> [!method-limits] 方法局限
> - **偏误来源** 参与者受社会期望影响未真实作答；硬性限制选择人数（如限选 3 人）可能扭曲真实关系格局；群体边界划定差异直接改变指标结果。
> - **适用边界** 社会图反映特定时间点的静态快照，无法自动呈现关系动态演变，且在规模较大或边界开放的网络中难以手工清晰呈现。
> - **误用风险** 将社会图中的被选频次简单等同于绝对的“受欢迎”或“不受欢迎”标签，忽视选择背后的复杂情境；不当泄露负向选择数据可能伤害参与者。
> - **补救方式** 结合[[Qualitative Interview|质性访谈]]或[[Accounts|陈述法]]追问选择原因；通过纵向多波次重复测量捕捉关系演变；严格执行保密与伦理保护规范。

---

> [!entry-map] 相关理论与方法
>
> | 条目 | 类型 | 关系 |
> |:-----|:-----|:-----|
> | [[Network Analysis]] | 替代方法 | 社会网络分析在社会计量学基础上发展为更全面、可处理大规模网络的定量结构方法 |
> | [[Accounts]] | 补充方法 | 陈述法可补充揭示社会计量选择背后的参与者意图与主观意义 |
> | [[Qualitative Interview]] | 补充方法 | 质性访谈用于深入解释明星、孤立者等关系位置形成的具体原因 |

---

> [!evidence-grid-a] 相关研究索引
> - [[Argument_Cohen_Manion_Morrison_2011_Routledge_Ch22|Cohen et al. (2011, Ch. 22)]] — 将社会计量学作为[[Network Analysis|网络分析]]的早期基础引入，系统介绍 Moreno 的六类关系角色与社会图绘制方法。
