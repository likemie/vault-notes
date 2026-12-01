---
title: Order Effects
aliases:
  - 顺序效应
  - carry-over effect
  - 延续效应
  - practice effect
  - 练习效应
  - sequence effect
summary: "重复测量设计中因干预呈现顺序而非干预本身导致结果差异的混淆效应，主要包括延续效应和早期优势效应，可通过拉丁方排列或随机化顺序来均衡"
type: concept
domain: "research-methodology"
related_count: 16
related_level: 1
related_stars: "⭐"
related_color: "#bfdbfe"
tags:
  - subject/research-methodology
  - experiment
  - bias-control
related_concepts:
  - "[[Internal Validity]]"
  - "[[Variable]]"
  - "[[Champ]]"
  - "[[Lecturing]]"
  - "[[Flipped Classrooms]]"
  - "[[Reliability]]"
related_methods:
  - "[[Repeated Measures Design]]"
  - "[[Questionnaire]]"
  - "[[Random Assignment]]"
  - "[[Pilot Testing]]"
  - "[[Experimental Research]]"
  - "[[Rating Scale]]"
  - "[[Telephone Interview]]"
  - "[[Contingency Questions]]"
related_arguments:
  - "[[Argument_Cohen_Manion_Morrison_2011_Routledge_Ch16]]"
  - "[[Argument_Cohen_Manion_Morrison_2011_Routledge]]"
status: draft
created: 2026-07-12
updated: 2026-12-01
---

---

> [!def] Order Effects
> 顺序效应（Order Effects）是[[Repeated Measures Design|重复测量设计]]中的核心威胁，指因干预或实验条件的呈现顺序本身导致的结果差异。当同一组参与者依次接受多种实验条件时，先接受的条件可能影响后续条件的表现，使得组内比较结果同时掺杂条件本身的效应与呈现位置带来的系统偏差。在[[Questionnaire|问卷]]设计中，顺序效应进一步体现为受访者受选项排列与前置题项语境影响而产生的系统性作答偏移。[[Argument_Cohen_Manion_Morrison_2011_Routledge_Ch16|(Cohen et al., 2011, Ch. 16, pp. 325–326)]]; [[Argument_Cohen_Manion_Morrison_2011_Routledge_Ch20|(Cohen et al., 2011, Ch. 20, pp. 122–124, 150–153, 163–166)]]

> [!concept-lens|notitle] 概念透镜
> - **含义** 顺序效应是重复测量设计与问卷编排中特有的[[Internal Validity|内部效度]]威胁，混淆了干预本身的净效应与条件或题项的呈现位置效应。
> - **用途** 识别顺序效应有助于研究者在实验设计中通过拉丁方排列与顺序随机化均衡偏差，并在问卷编排中遵循心理排序与视觉显著性原则以提升数据质量。
> - **边界** 实验意义上的顺序效应仅存在于同一组参与者接受多个条件的重复测量设计中，组间独立设计不存在此问题；作为顺序偏差的测量干扰，它也不同于教学干预本身追求的学习积累效果。

> [!citation-card] 重复测量设计的结构性代价
> 让完全相同的人接受所有条件，彻底消除了个体差异混淆，统计检验力更高；其代价在于引入了顺序效应，先接受的条件可能影响后续条件的表现。[[Argument_Cohen_Manion_Morrison_2011_Routledge_Ch16|(Cohen et al., 2011, Ch. 16, p. 325)]]
>
> *Having the same people in each condition removes the confounding [[Variable]] of individual differences, giving greater statistical power. The cost is the introduction of order effects.*

> [!boundary]- 概念边界
> - 不等于 练习效应（Practice Effect） — 练习效应指参与者因重复完成相似任务而自然熟悉格式或提升熟练度；顺序效应范围更广，涵盖延续效应、疲劳与动机变化等位置偏差来源。
> - 不等于 疲劳效应（Fatigue Effect） — 疲劳效应特指任务后期因精力下降导致的表现恶化，只是顺序效应的机制之一，尚不包括前序条件残留带来的正向延续效应。
> - 不等于 回答定势（Response Set） — 回答定势指受访者在矩阵量表中机械勾选同一列以简化作答的策略（Baker, 1994, p. 181），属于作答形式简化而非实验条件排序混淆。[[Argument_Cohen_Manion_Morrison_2011_Routledge_Ch20|(Cohen et al., 2011, Ch. 20, pp. 150–151)]]
> - 不等于 情境效应（Context Effects） — 情境效应属于更上位的概念，指问卷中任何题项（甚至后续预先浏览到的问题）通过建立特定思维定式对其他题项作答产生的影响，首因效应与顺序效应均属其子类（Friedman & Amoo, 1999, p. 122）。[[Argument_Cohen_Manion_Morrison_2011_Routledge_Ch20|(Cohen et al., 2011, Ch. 20, pp. 122–124)]]

---

> [!contrast-table|notitle] 概念辨析
> | 维度 | 顺序效应 | 练习效应 | 疲劳效应 | 回答定势 | 情境效应 |
> |---|---|---|---|---|---|
> | **核心机制** | 条件呈现顺序导致结果差异 | 重复练习导致能力提升 | 精力下降导致表现变差 | 机械性简化作答策略 | 题项语境框定回答思维 |
> | **产生条件** | 同一组参与者接受多个条件 | 多次重复相同或相似任务 | 任务耗时过长 | 大量相同格式题项（如矩阵） | 前题措辞创建思维定式 |
> | **控制方式** | 拉丁方排列、[[Random Assignment\|随机化]]顺序、洗脱期 | 充分练习至稳定基线、对照组比较 | 缩短任务长度、提供休息 | 混入反向题、检查回答模式 | [[Pilot Testing\|预测试]]、调整题项顺序 |
> | **主要发生[[Champ\|场域]]** | [[Experimental Research\|实验设计]] | 实验与测验 | 实验与[[Questionnaire\|问卷]] | 问卷（矩阵题） | 问卷 |
> | **典型来源** | [[Argument_Cohen_Manion_Morrison_2011_Routledge_Ch16\|Ch. 16 (pp. 325–326)]] | 实验心理学 | 实验心理学 | [[Argument_Cohen_Manion_Morrison_2011_Routledge_Ch20\|Ch. 20 (pp. 150–151)]] | [[Argument_Cohen_Manion_Morrison_2011_Routledge_Ch20\|Ch. 20 (pp. 122–124, 163–166)]] |

---

> [!feature] 核心要素
> - **延续效应（Carry-over Effect）** 第一次干预的影响持续残留至第二次干预的测量时段（如先习得的记忆策略在后续策略测试中继续发挥作用），使后续条件的净效应难以独立剥离。[[Argument_Cohen_Manion_Morrison_2011_Routledge_Ch16|(Cohen et al., 2011, Ch. 16, pp. 325–326)]]
> - **早期优势效应** 研究初期的干预因参与者更投入、专注且未疲劳而呈现更大效应，后期优势则随疲劳累积而衰减。
> - **拉丁方排列的均衡逻辑** 在三条件重复测量中系统排列六种序列，使每种条件出现在每个位置的概率相等，从而使顺序效应在各条件间取得统计均衡；随机化排序亦可使用，但不保证序列完全平衡。[[Argument_Cohen_Manion_Morrison_2011_Routledge_Ch16|(Cohen et al., 2011, Ch. 16, pp. 325–326)]]
> - **问卷中的首因效应与情境效应** 受访者倾向优先选择列表中靠前的选项，且网球与足球兴趣反转实验（Dillman et al., 2003, p. 6）表明早期选项权重更大；网络问卷中首因效应尤为突出，且先见题项或预先浏览的问题会构建思维定式影响作答。[[Argument_Cohen_Manion_Morrison_2011_Routledge_Ch20|(Cohen et al., 2011, Ch. 20, pp. 122–124)]]
> - **分支指令的位置效应与视觉显著性** Redline et al.（2002）发现受访者易遗漏或误读复杂分支指令（短期记忆上限约为七项，尤须关注[[Telephone Interview|电话访谈]]）：回答类别越多出错率越高，置于页面底部的题项不回答率升高，夹在非[[Contingency Questions|分支题]]之间的指令易被跳过，而将指令紧邻末尾选项或文本右侧并辅以加粗大写可提升遵循率。[[Argument_Cohen_Manion_Morrison_2011_Routledge_Ch20|(Cohen et al., 2011, Ch. 20, pp. 151–153)]]

> [!logic-map]- 拉丁方排列的均衡逻辑
> ```mermaid
> flowchart LR
>     A["延续效应<br/>前次干预残留"]
>     B["早期优势效应<br/>后期动机/精力下降"]
>     C["拉丁方排列<br/>六种序列"]
>     D["每种干预出现在<br/>每个位置概率相等"]
>     E["顺序效应被均衡<br/>不再系统性偏向任一干预"]
>     A --> C
>     B --> C
>     C --> D
>     D --> E
> ```

> [!ref-table] 三干预拉丁方排列的六种序列
> | 组别 | 序列 |
> |---|---|
> | 组 1 | 干预 1 → 干预 2 → 干预 3 |
> | 组 2 | 干预 2 → 干预 3 → 干预 1 |
> | 组 3 | 干预 3 → 干预 1 → 干预 2 |
> | 组 4 | 干预 1 → 干预 3 → 干预 2 |
> | 组 5 | 干预 2 → 干预 1 → 干预 3 |
> | 组 6 | 干预 3 → 干预 2 → 干预 1 |
>
> 也可通过[[Random Assignment\|随机化]]干预顺序并将参与者随机分配至不同序列，但这不保证平衡序列（[[Argument_Cohen_Manion_Morrison_2011_Routledge_Ch16\|Cohen et al., 2011, Ch. 16, pp. 325–326]]）。

> [!proc] 问卷心理排序与分区内排列模式
> 填写问卷可视作受访者逐步熟悉任务的学习过程，整体编排依次遵循“客观事实 → 主观态度与意见 → 理由论证 → 敏感个性化信息”的方向，并结合分区内排序技巧推进（[[Argument_Cohen_Manion_Morrison_2011_Routledge_Ch20|Cohen et al., 2011, Ch. 20, pp. 164–165]]）：
>
> 1. **从无威胁的事实性问题起步** 先询问一般性客观事实以建立信心和作答动机，避免过早引入敏感题项引发抵触情绪；许多问卷把个人敏感详情放在末尾。
> 2. **过渡到封闭式态度与观点题** 使用二分类、多选、[[Rating Scale|评定量表]]或固定总和题收集意见与感知，并在分区内运用漏斗技术（Funnelling，由一般语境递进至具体要点）与过滤器（Filter，依作答筛选受访者并指引跳转路径；Oppenheim, 1992, Ch. 7）。
> 3. **推进至开放式论证与敏感信息** 通过开放题或与封闭题穿插询问观点依据及个人化敏感数据。

> [!case] 反馈类型的重复测量研究
> 同一组学生在三次写作任务后分别收到即时反馈、延迟反馈和无反馈，比较三次修改稿的质量差异。若所有学生均按“即时→延迟→无反馈”顺序接受条件，即时反馈的后续写作迁移会借由延续效应放大后续表现，延迟反馈则可能受疲劳影响。采用拉丁方排列将样本均分至六种序列，可使顺序效应在三种反馈条件间达到统计均衡。

> [!case] 教学方法的重复测量比较
> 同一批学生在三个单元分别接受[[Lecturing|讲授法]]、讨论法和[[Flipped Classrooms|翻转课堂]]教学。若全部按“讲授→讨论→翻转”推进，居于末位的翻转课堂同时承受疲劳劣势与知识积累优势，两种方向相反的顺序偏差会混淆净效果判断；借助拉丁方排列均衡各方法在单元位置上的分布，方可保障比较公平性。[[Argument_Cohen_Manion_Morrison_2011_Routledge_Ch16|(Cohen et al., 2011, Ch. 16, pp. 325–326)]]

---

> [!concept-proposition] 命题一｜顺序效应是[[Repeated Measures Design|重复测量设计]]引入的结构性混淆代价且在问卷中受心理排序中介
> **顺序效应的方法论位置** 顺序效应伴随组内重复测量消除个体差异混淆而必然产生，而在调查工具中则涉及逻辑顺序与受访者心理体验之间的协调权衡。

> [!claim] [[Argument_Cohen_Manion_Morrison_2011_Routledge_Ch16|Cohen et al. (2011)]]
> **消除个体差异与均衡顺序效应的权衡** 重复测量设计让同一批参与者接受全部实验条件，以消除个体差异混淆并提高统计检验力，其固有代价是先接受的条件可能影响后续表现。既然顺序偏差源于设计选择本身，在重复测量中便难以彻底抹除，研究者的核心任务在于借助拉丁方排列使位置偏差在各条件之间均衡分配。[[Argument_Cohen_Manion_Morrison_2011_Routledge_Ch16|(Cohen et al., 2011, Ch. 16, pp. 325–326)]]

> [!claim] Oppenheim, A. N. / [[Argument_Cohen_Manion_Morrison_2011_Routledge_Ch20|Cohen et al. (2011)]]
> **[[Questionnaire|问卷]]设计中的心理顺序优先性** 早期题项会为后续作答设定情绪基调，若问卷开篇引发受访者恼怒或不适（涉及年龄、收入、宗教等表面看似中立却具社会文化敏感性的话题），消极情绪在后续题项中往往难以消退。因此，问卷的逻辑结构必须经由心理排序加以中介，从受访者视角和研究者视角共同审视题项顺序。[[Argument_Cohen_Manion_Morrison_2011_Routledge_Ch20|(Oppenheim, 1992, p. 121; Cohen et al., 2011, Ch. 20, pp. 164–165)]]

---

> [!concept-proposition] 命题二｜问卷中的选项、分支与题项位置系统性地塑造受访者的作答倾向
> **位置作为测量偏差来源** 多选题选项先后、矩阵布局及分支指令的版面位置本身即构成影响应答质量的自变量，通过框定认知起点与注意分配改变结果分布。

> [!claim] Dillman et al. / [[Argument_Cohen_Manion_Morrison_2011_Routledge_Ch20|Cohen et al. (2011)]]
> **首因效应的稳健性** 受访者普遍倾向选择列表中较早出现的选项，该首因效应在网络问卷中表现尤为稳定且难以单纯依靠措辞微调消除。先后选项评比反转实验表明，受访者倾向以后继选项对照并评判先期选项，从而赋予先呈现选项更高的认知权重。[[Argument_Cohen_Manion_Morrison_2011_Routledge_Ch20|(Dillman et al., 2003, pp. 6, 22; Cohen et al., 2011, Ch. 20, pp. 122–124)]]

> [!claim] Redline et al. / [[Argument_Cohen_Manion_Morrison_2011_Routledge_Ch20|Cohen et al. (2011)]]
> **分支指令版面位置对遵循率的决定作用** 调整分支指令的字数、选项位置与视觉排版会显著影响受访者的阅读和跳答正确率。位置效应、夹层效应与页面底部遗漏现象说明，问卷布局本身即为影响测量数据质量的活跃变量，而不仅仅是被动承载文字的容器。[[Argument_Cohen_Manion_Morrison_2011_Routledge_Ch20|(Redline et al., 2002; Cohen et al., 2011, Ch. 20, pp. 151–153)]]

---

> [!contrast-table] 所有命题归纳
> | 命题类型 | 核心指向 | 适用情境 | 代表学者 |
> |---|---|---|---|
> | **结构性代价与心理排序** | 重复测量以拉丁方排列均衡固有顺序偏差；问卷逻辑排列须由心理排序中介 | 组内重复测量实验设计、调查问卷结构编排 | [[Argument_Cohen_Manion_Morrison_2011_Routledge_Ch16\|Cohen et al. (2011, Ch. 16)]]; Oppenheim (1992) |
> | **位置偏差与版面效应** | 选项先期呈现产生首因效应，分支指令版面位置直接制约跳答遵循率 | 网络问卷、多选题选项设计、复杂跳答问卷 | Dillman et al. (2003); Redline et al. (2002) |

---

> [!tension] 反向措辞题项能否控制回答定势
> - **传统立场（反向题有效）** 在矩阵量表中混入反向措辞题项可以打破受访者的机械作答定势，促使其逐题阅读并审慎判断，是控制回答定势的常用手段（Baker, 1994, p. 181）。
> - **质疑立场（反向题损害效度与信度）** 在同一量表内混合正向与负向措辞题项时，两者测量的底层构念可能出现偏移；受访者更倾向否定负向题项、阅读更不仔细，导致负向题项[[Reliability|信度]]偏低且未回答率升高，从而同时损害量表信度与效度（Weems et al., 2003）。[[Argument_Cohen_Manion_Morrison_2011_Routledge_Ch20|(Cohen et al., 2011, Ch. 20, pp. 150–151)]]

> [!warning|limits] 适用局限
> 采用[[Repeated Measures Design|重复测量设计]]控制个体差异时，顺序效应可被有效控制的前提包括三点：干预效应在撤除后能够消退（具备可逆性）；各条件之间不存在不可逆的学习或迁移累积；可通过拉丁方排列或随机化顺序均衡残余顺序偏差。[[Argument_Cohen_Manion_Morrison_2011_Routledge_Ch16|(Cohen et al., 2011, Ch. 16, p. 326)]]

---

> [!entry-map] 条目关联
>
> | 条目 | 类型 | 关系 |
> |:-----|:-----|:-----|
> | [[Internal Validity]] | 概念 | 顺序效应是重复测量实验设计中混淆条件净效应的主要内部效度威胁。 |
> | [[Reliability]] | 概念 | 矩阵回答定势与混用反向措辞题项会降低量表题项的测量信度。 |
> | [[Variable]] | 概念 | 问卷版面与呈现位置本身即构成影响作答行为的混淆变量。 |
> | [[Repeated Measures Design]] | 方法 | 让同一组参与者接受多个实验条件的设计形态，是实验顺序效应的直接来源。 |
> | [[Questionnaire]] | 方法 | 首因效应、情境效应与分支指令位置效应集中出现的调查工具载体。 |
> | [[Random Assignment]] | 方法 | 通过随机分配干预顺序削弱位置偏向的辅助实验控制手段。 |
> | [[Pilot Testing]] | 方法 | 预先排查题项情境效应、心理抵触顺序及分支跳转失误的实证检验程序。 |
> | [[Contingency Questions]] | 方法 | 易因版面位置与夹层排版引发跳答遗漏与误读的问卷结构。 |

---

> [!evidence-grid-a|notitle] 相关研究索引
> - [[Argument_Cohen_Manion_Morrison_2011_Routledge_Ch16|Cohen et al. (2011, Ch. 16)]] — 阐述[[Repeated Measures Design|重复测量设计]]中的延续效应、适用条件与六序列拉丁方排列均衡逻辑（pp. 325–326）。
> - [[Argument_Cohen_Manion_Morrison_2011_Routledge_Ch20|Cohen et al. (2011, Ch. 20)]] — 系统分析[[Questionnaire|问卷]]中的首因效应、情境效应、心理排序、矩阵回答定势及分支指令位置效应（pp. 122–124, 150–153, 163–166）。
