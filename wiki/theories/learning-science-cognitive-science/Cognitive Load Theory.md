---
title: Cognitive Load Theory
aliases:
  - 认知负荷理论
  - 认知负荷论
  - Sweller's Cognitive Load Theory
summary: "由 John Sweller 于 1988 年创立的经典学习与教学设计理论，以人类工作记忆容量有限与长时记忆图式无限为核心架构，解构内在负荷、外在负荷与关联负荷，主张通过减少外在负荷、优化内在负荷以促进图式建构和自动化。"
type: theory
theory_field: "learning-science-cognitive-science"
theory_related_count: 59
theory_related_level: 5
theory_related_stars: "💎⭐⭐"
theory_related_color: "#ffedd5"
tags:
  - theory/learning-science
  - theory/cognitive-psychology
  - theory/instructional-design
  - field/educational-technology
related_concepts:
  - "[[Human Cognitive Architecture]]"
  - "[[Task Structure]]"
  - "[[Working Memory]]"
  - "[[Instructional Design]]"
  - "[[Generative Artificial Intelligence]]"
  - "[[Man-Computer Symbiosis]]"
  - "[[Automaticity]]"
  - "[[Scaffolding]]"
  - "[[Epistemic Friction]]"
  - "[[Construct]]"
  - "[[Problem Solving]]"
  - "[[Paradigm]]"
  - "[[Worked Examples]]"
  - "[[Document]]"
  - "[[Modality Effect]]"
  - "[[Expertise Reversal Effect]]"
  - "[[Constructivist Paradigm]]"
  - "[[Inquiry-Based Learning]]"
  - "[[Direct Instruction]]"
  - "[[Productive Failure]]"
  - "[[Interaction Effect]]"
  - "[[Epistemic Agency]]"
  - "[[Control of Variables Strategy]]"
  - "[[Variable]]"
  - "[[Computer Simulation]]"
  - "[[Dependent Variable]]"
  - "[[Metacognition]]"
  - "[[Cognitive Offloading]]"
  - "[[Higher-Order Thinking Skills]]"
  - "[[Literature Review]]"
  - "[[Argument Mapping]]"
  - "[[Externalization]]"
  - "[[Critical Thinking]]"
  - "[[Research Question]]"
  - "[[Graphic Organizer]]"
  - "[[Scientific Reasoning]]"
  - "[[Positivism]]"
  - "[[Initial Teacher Training]]"
  - "[[Policy Network]]"
  - "[[Procedural Knowledge]]"
  - "[[Structured Teaching]]"
  - "[[AI Agent in Education]]"
  - "[[Procedural Skill]]"
  - "[[Alienation]]"
related_theories:
  - "[[Bounded Rationality]]"
related_methods:
  - "[[Pre-test and Post-test]]"
  - "[[Questionnaire]]"
  - "[[Meta-analysis]]"
  - "[[Effect Size]]"
related_persons:
  - "[[John Sweller]]"
  - "[[Richard E. Mayer]]"
  - "[[Herbert A. Simon]]"
related_facts: []
related_arguments:
  - "[[Argument_Li_2026_CEAI]]"
  - "[[Argument_DeJong_2023_ERR]]"
  - "[[Argument_Lei_Ding_Chiu_2026_ERR]]"
  - "[[Argument_Zhang_2022_EPR]]"
  - "[[Argument_Skourdoumbis_2024_AER]]"
  - "[[Argument_Lazonder_2016_RER]]"
  - "[[Argument_Liu_2026_CHBR]]"
confidence: high
status: active
created: 2026-06-06
updated: 2026-12-12
---

---

> [!theory-position] 理论定位
> - **解释对象** [[Human Cognitive Architecture|人类认知架构]]在处理新信息与复杂任务时的心智负荷分配机制，以及教学信息呈现与[[Task Structure\|任务结构]]对知识内化效能的影响。
> - **理论问题** 传统教学往往忽视人类[[Working Memory\|工作记忆]]的物理容量限制，导致学习者面临认知超载（Cognitive Overload）；探究式自由探索如何影响初学者的认知建构；智能生成技术如何重塑心智负荷再分配。
> - **理论类型** 认知心理学解释理论、学习科学机制模型与微观[[Instructional Design|教学设计]]规范框架。
> - **知识位置** 由澳大利亚认知心理学家 [[John Sweller]] 于 1988 年创立，后与 Fred Paas、Jeroen van Merriënboer 及 [[Richard E. Mayer]] 的多媒体学习理论深度融合，并在当代[[Generative Artificial Intelligence\|生成式人工智能]]（Artificial Intelligence, AI）[[Man-Computer Symbiosis|人机协同]]（[[Argument_Li_2026_CEAI\|Li et al., 2026]]）与科学探究教学论辩（[[Argument_DeJong_2023_ERR\|De Jong et al., 2023]]）中获得持续检验与理论拓展。

> [!claim] 核心判断
> 人类认知架构的核心特征是狭窄有限的工作记忆（Working Memory, WM）与容量庞大持久的长时记忆（Long-Term Memory, LTM）之间的结构性不对称；教学设计的最优目标在于通过精细解构教学任务，消除不必要的外在认知负荷（Extraneous Load），优化由元素交互性决定的内在认知负荷（Intrinsic Load），并释放有限的心智资源转化为关联认知负荷（Germane Load），以促进长时记忆中知识图式（Schemas）的建构与[[Automaticity|自动化]]提取。在复杂教学与数字化环境中，[[Scaffolding\|教学支架]]必须精准平衡认知负荷，防止将关键的[[Epistemic Friction\|认识论摩擦]]（Epistemic Friction）有害外包，或因缺乏支架导致盲目试错超载。[[Argument_Lei_Ding_Chiu_2026_ERR\|(Lei et al., 2026, pp. 1–3)]]; [[Argument_Li_2026_CEAI\|(Li et al., 2026, pp. 2–3, 10–11)]]; [[Argument_DeJong_2023_ERR\|(De Jong et al., 2023, pp. 1–3)]]

> [!citation-card] 关键表述：工作记忆限制与图式建构
> 认知负荷理论将人类认知架构作为教学设计的出发点。其基本前提是：在处理新信息时，工作记忆在广度和持续时间上均受到严格限制；而长时记忆则储存着大量在复杂度与数量上均无上限的图式单元。学习的实质就是将多个离散信息元素组织为单一高级图式，并在反复演练中达到自动化运作。（Sweller, 1988, 1998, 2021）
>
> *Cognitive Load Theory is based on a cognitive architecture that consists of a limited working memory and an unlimited long-term memory. The central purpose of instructional design is to manipulate the extraneous and intrinsic cognitive loads so that working memory capacity is freed to [[Construct]] and automate cognitive schemas in long-term memory.*

---

> [!theory-origin] 提出者如何形成理论
> - **提出者与原始文本** 澳大利亚心理学家 [[John Sweller]] 于 1988 年在《认知科学》（*Cognitive Science*）发表早期代表作《[[Problem Solving\|问题解决]]中的认知负荷：对教学设计的影响》（*Cognitive load during problem solving: Effects on learning*），正式确立理论雏形。
> - **原初问题** 当时传统认知心理学普遍将无指导的解题探索（如手段—目的分析 Means-Ends Analysis）视为培养通用问题解决能力的黄金[[Paradigm\|范式]]。然而实验观察表明，初学者在面对复杂物理或数学难题时，往往耗费大量时间盲目试错却并未真正习得底层解题原理。
> - **理论资源与材料** 借鉴 [[Herbert A. Simon]] 等人的[[Bounded Rationality\|有限理性]]（Bounded Rationality）假说与人类问题空间搜索理论，结合 George A. Miller 的[[Working Memory\|工作记忆]]容量限制研究，以及 Chase & Simon 关于国际象棋大师长时记忆图式组块（Chunking）的经典实验。
> - **形成路径** Sweller 通过严格受控的几何与代数解题实验，对比无目标问题（Goal-Free Problems）、工作样例（[[Worked Examples]]）与传统常规解题组的学习表现，发现手段—目的分析占用了初学者全部注意力通道，剥离了图式建构所需的认知资源，从而推导出工作记忆负荷直接制约学习效能的因果解释机制。

> [!dev-timeline] 理论版本与贡献
> - **1988 — 理论提出与初创阶段** Sweller 提出手段—目的分析引发工作记忆超载，确立工作样例效应优于盲目解题的实验范式。
> - **1990 年代 — 三维负荷模型与主观测量标准化** Paas 与 van Merriënboer 提出内在负荷（Intrinsic）、外在负荷（Extraneous）与关联负荷（Germane）的三维负荷结构，并开发 9 点李克特主观心智负荷量表。
> - **1998 — 经典综合与教学效应群确立** Sweller、van Merriënboer 与 Paas 联合发表经典[[Document|文献]]，系统总结分心效应、[[Modality Effect|通道效应]]、冗余效应与专业反转效应（[[Expertise Reversal Effect]]）。
> - **2006 — 最小指导批判与教学论争** Kirschner、Sweller 与 Clark 发表争议文章，断言未加指导的[[Constructivist Paradigm\|建构主义]]与[[Inquiry-Based Learning\|探究学习]]因引发工作记忆超载而彻底无效，主张回归[[Direct Instruction\|显性直接教学]]（Direct Instruction, DI）。
> - **2011 — 进化心理学基础整合** Sweller 结合 David C. Geary 进化心理学，提出生物初级知识与生物次级知识划分，论证次级学科知识必须依赖显性指导教学。
> - **2023 — 学习科学边界审视与时序协同拓展** [[Argument_DeJong_2023_ERR\|De Jong et al. (2023)]] 系统反驳将探究等同于极简指导的狭隘解读，指出辅以支架的指导式探究能有效管理认知负荷，且探究前置（如[[Productive Failure\|生产性失败]]）能激活图式、提高后续讲授的认知接受度。
> - **2026 — 生成式 AI 时代：负荷双向分化与[[Epistemic Friction\|认识论摩擦]]机制** [[Argument_Li_2026_CEAI\|Li et al. (2026)]] 揭示大语言模型（Large Language Model, LLM）在结构化设计中释放外在负荷赋能高阶探究，而在非结构化使用中切除关联负荷（认识论摩擦）导致认知侵蚀的双向分化机制。

---

> [!entry-map] 关键概念与理论构件
> | 理论构件 | 构件类型 | 在理论中的功能与分析含义 |
> |---|---|---|
> | **[[Working Memory\|工作记忆（Working Memory, WM）]]** | 认知结构 | 意识加工与即时信息处理的核心瓶颈，未加工新信息的瞬时容量仅为 $4 \pm 1$ 个离散元素，持续时间仅数秒。 |
> | **长时记忆（Long-Term Memory, LTM）** | 认知结构 | 永久性知识库，以网状层次结构储存海量认知图式，在实践中容量与保存时长近乎无上限。 |
> | **知识图式（Schemas）** | 知识表征 | 将多个低阶信息元素压缩归并为单一认知意义单元的心理结构；提取时仅占用工作记忆的一个加工槽位。 |
> | **内在认知负荷（Intrinsic Load）** | 负荷维度 | 由学习材料本身的内在复杂度与元素交互性（Element Interactivity）所决定的基础负荷，取决于任务难度与学习者先验知识。 |
> | **外在认知负荷（Extraneous Load）** | 负荷维度 | 由不良教学设计、混乱信息呈现或无效认知搜索导致的额外无益负荷，对图式建构无助益，教学设计应尽可能消除。 |
> | **关联认知负荷（Germane Load）** | 负荷维度 | 学习者将释放出的工作记忆资源主动投入到图式建构、组织整合与深度反思等深层认知加工中所消耗的有效负荷。 |
> | **元素交互性（Element Interactivity）** | 结构特征 | 衡量任务中各知识元素间相互依赖程度的指标；高交互性任务必须在工作记忆中同时激活多个元素，心智负荷极高。 |
> | **生物初级与次级知识（Primary vs. Secondary Knowledge）** | 进化划分 | 初级知识（如母语口语、人脸识别）依托人类进化机制自发习得；次级知识（如阅读、高等数学、科学探究）缺乏进化适应回路，必须依赖系统显性教学。 |
> | **专业反转效应（Expertise Reversal Effect）** | [[Interaction Effect\|交互效应]] | 对新手高度高效的详尽指导与步骤[[Scaffolding\|脚手架]]，在面对已有高水平图式的专家时反而会转化为冗余的外在负荷。 |
> | **[[Epistemic Friction\|认识论摩擦（Epistemic Friction）]]** | 拓展机制 | 在数字化与生成式技术环境中，维持高阶认知图式重组所必需的生产性认知挣扎；若被外部工具完全代劳则诱发认知退化。[[Argument_Li_2026_CEAI\|(Li et al., 2026, p. 10)]] |

---

## 核心命题

---

> [!theory-proposition] 命题一｜[[Human Cognitive Architecture|人类认知架构]]的狭窄[[Working Memory\|工作记忆]]容量直接决定了新知识习得必须依赖图式建构与[[Automaticity|自动化]]
> 新信息的意识加工必须经过工作记忆通道，而工作记忆的瞬时注意力资源极其受限，在无先验图式支持时只能处理极少离散元素；长时记忆则通过构建图式将多重复杂信息压缩打包为一个心理单元，一旦达到自动化提取，在执行时几乎不占用工作记忆资源。因此，[[Instructional Design|教学设计]]的首要使命是防范初学者在图式建构前遭遇工作记忆超载。（Sweller, 1988, 1998）

> [!example|notitle]
> 在初中代数教学中，初学者计算二元一次方程组时必须同时监控消元规则、正负号法则和乘除算理（高元素交互性）；通过反复针对性分步练习促使基础算理自动化后，学生在解决复杂应用题时便能将全部工作记忆释放给方程建模本身。

---

> [!theory-proposition] 命题二｜教学设计的核心原则是通过优化教学呈现消除外在负荷并调控内在负荷
> 学习者在特定时刻的总认知负荷等于内在负荷、外在负荷与关联负荷之和（$\text{Total Load} = \text{Intrinsic} + \text{Extraneous} + \text{Germane} \le \text{WM Capacity}$）。教学设计通过提供完整工作样例（样例效应）、整合空间割裂信息（分心效应）、协调视听双通道（[[Modality Effect|通道效应]]）以及剔除重复冗余解说（冗余效应），能够最小化无关的外在负荷，使认知资源全部聚焦于图式建构。[[Argument_Lei_Ding_Chiu_2026_ERR\|(Lei et al., 2026, pp. 1–3)]]

> [!example|notitle]
> 在物理电路教学中，传统课本将电路图印在左页、文字解释印在右页（引发分心效应），学生视线反复切换造成外在负荷；教学改进将元器件功能直接标注在电路图对应节点旁，并配以语音同步解说，显著降低了学生的瞬时心智负荷。

---

> [!theory-proposition] 命题三｜生物次级知识的获取高度依赖显性指导教学与结构化支架以防止认知超载
> 科学、数学等学科知识属于文化创造的生物次级知识，缺乏进化自发习得机制。对于缺乏领域先验知识的新手，若直接置身于无指导的纯发现或极简指导环境中，有限的工作记忆会瞬间被随机试错搜索所占满，导致深层图式建构失败（Sweller, 2021）。然而，在提供合理[[Scaffolding\|脚手架]]（如过程约束、概念提示或数字化模拟支持）的[[Inquiry-Based Learning\|指导式探究]]中，支架能够动态分担外在负荷，既保护工作记忆不发生过载，又赋予学生深层概念理解所需的[[Epistemic Agency\|认识能动性]]。[[Argument_DeJong_2023_ERR\|(De Jong et al., 2023, pp. 2–5)]]

> [!example|notitle]
> 在小学科学[[Control of Variables Strategy\|变量控制策略]]（Control of [[Variable\|variables]] Strategy, CVS）教学中，若让学生在完全无指导的情况下自主摸索斜坡小球实验，学生往往同时变动坡度与球重导致实验失效；而在[[Computer Simulation\|虚拟仿真]]实验中嵌入变量控制提示模板与即时纠错反馈（指导式探究），学生既能体验科学探索，又不会[[Dependent Variable\|因变量]]繁杂而超载。

---

> [!theory-proposition] 命题四｜技术赋能[[Man-Computer Symbiosis|人机协同]]中认知负荷呈现结构化赋能与非结构化侵蚀的双向分化
> 生成式 AI 等智能技术具备极高的即时语义模式生成能力，能够高效代劳机械性文字重排与浅层信息汇编。若在教学中提供明确量规与反思提示（结构化路径），AI 能有效剥离机械外在负荷，促使学生将释放出的心智资源投入[[Metacognition\|元认知监控]]与深度概念审订；若缺乏结构化规制（非结构化路径），AI 的高流畅度会诱发破坏性[[Cognitive Offloading\|认知卸载]]，直接切除图式重组所必需的关联认知负荷（[[Epistemic Friction\|认识论摩擦]]），导致[[Higher-Order Thinking Skills\|高阶思维]]退化。[[Argument_Li_2026_CEAI\|(Li et al., 2026, pp. 9–11)]]

> [!example|notitle]
> 在大学学术[[Literature Review|文献综述]]写作中，若学生仅指令 AI 生成整篇[[Literature Review\|文献综述]]并直接提交，深层比较不同学术观点的反思过程被完全切除；而在设计了“[[Argument Mapping\|论证图]]谱[[Externalization\|外化]] + AI 寻找反例 + 人工辩驳审定”的结构化任务中，AI 代劳检索排版负荷，学生专注于权衡对立理论，达成了[[Critical Thinking\|批判性思维]]的显著增益。

---

> [!theory-use] 框架入口
> - **[[Research Question\|研究问题]]** 教学材料、人机交互系统或课堂教学流程如何分配学习者的认知负荷；是否存在引发认知超载的外在设计缺陷；数字化工具是在促进还是在损害图式建构。
> - **分析对象与单位** 学习者个体或小组在特定教学任务中的微观认知加工过程、眼动注视行为、任务完成时延与主观负荷报告。
> - **需要的材料** 教学界面设计文本/多媒体素材、任务操作日志、主观李克特心智负荷量表数据、眼动瞳孔测量数据及前[[Pre-test and Post-test\|后测]]知识迁移成绩。
> - **解释目标** 诊断教学干预对内在负荷、外在负荷与关联负荷的调节机制，优化[[Man-Computer Symbiosis|人机协同]]界面与教学时序编排。

> [!theory-framework] 命题如何转化为分析维度
>
> | 理论依据 | 分析维度与提问 | 可观察线索与材料 | 判读规则与边界 |
> |:---|:---|:---|:---|
> | **命题一：工作记忆限制与图式自动化**<br>(Sweller, 1988) | **任务内在负荷与先验知识匹配度**<br>当前学习任务包含多少个必须同时加工的独立元素？学习者是否已具备前置图式？ | 任务步骤拆解清单；先验知识前测试卷；高交互性核心知识点数量。 | 元素数量显著超过学习者当前[[Working Memory\|工作记忆]]加工跨度且无前置图式时，预判将发生认知超载；需补充先行组织支架。 |
> | **命题二：教学效应群与外在负荷消除**<br>([[Argument_Lei_Ding_Chiu_2026_ERR\|Lei et al., 2026]]; Sweller, 1998) | **界面呈现与信息组织的外在负荷**<br>是否存在图文分离、视听冲突或非必要冗余？是否提供了工作样例或结构化图谱？ | 教材排版拓扑；课件解说同步性；多模态通道配置；双重任务反应时。 | 存在视线频繁往返切换或视听完全重复字幕时，判定存在显著外在负荷；引入[[Graphic Organizer\|图形组织器]]或整合标注可有效消除。 |
> | **命题三：指导式探究的支架负荷平衡**<br>([[Argument_DeJong_2023_ERR\|De Jong et al., 2023]]) | **探究指导支架的适切度**<br>教学是在提供无指导纯发现，还是在嵌入过程提示、即时反馈与模型约束？ | 探究任务指导手册；虚拟实验提示触发机制；教师课堂干预频次。 | 纯无指导易导致盲目搜索试误；辅以自适应支架时，探究行为保持高聚焦且工作记忆负荷维持在舒适区间。 |
> | **命题四：生成式智能负荷双向分化**<br>([[Argument_Li_2026_CEAI\|Li et al., 2026]]) | **技术介入路径与认识论摩擦保持度**<br>AI 是在承担机械外在操作，还是代劳了核心因果推论与概念反思？ | 提示词交互记录；人机协同任务指令量规；学生反思日志与闭卷迁移测验。 | 缺乏反思要求的自由使用导致有害[[Cognitive Offloading\|认知卸载]]与反思退化；嵌入认知冲突审订与论证检验的任务实现双向协同增益。 |

---

> [!theory-boundary] 局限性与适用边界
> - **适合分析** 结构良构的学科概念学习、数学推理、计算机程序设计、多媒体微观课件排版评估，以及自适应教学系统与生成式 AI 交互界面设计。
> - **成立条件** 适用于以知识内化、技能自动化与[[Problem Solving\|问题解决]]图式建构为首要目标的实证研究情境；依赖对任务元素交互性与学习者先验知识的基线测量。
> - **解释不足** 理论长期立足于心智计算主义立场，对学习者的社会文化互动、同伴协商、情感归属感、身份认同及宏观教育不平等机制缺乏解释力。
> - **转化困难** 内在负荷、外在负荷与关联负荷三者在微观生理测量中往往高度交织，主观[[Questionnaire\|问卷]]测量容易受任务绩效后见之明偏误影响，难以完全做到纯净的独立分离。
> - **不能直接推出** 不能由[[Working Memory\|工作记忆]]有限性直接推导出必须永远采用教师单一单向讲授；不能将[[Inquiry-Based Learning\|探究式教学]]一概污名化为无指导超载，忽视高支架指导式探究在深层概念理解与长周期保持上的循证优势。[[Argument_DeJong_2023_ERR\|(De Jong et al., 2023, pp. 8–10)]]

---

> [!debates] 理论争议
>
> > [!axis] [[Direct Instruction\|显性直接教学]]绝对论 vs [[Inquiry-Based Learning\|指导式探究]]的负荷协同论
> > 学界对初学者是否在任何情况下都不适宜开展探究式学习存在长期对立。
> >
> > - **认知负荷派（Sweller, Kirschner, Clark, Zhang）** 坚称人类[[Working Memory\|工作记忆]]瓶颈决定了任何缺乏显性示范的教学都是低效的，指责倡导探究的政策制定者引发了教育实证危机。[[Argument_Zhang_2022_EPR\|(L. Zhang et al., 2022)]]; [[Argument_DeJong_2023_ERR\|(De Jong et al., 2023, pp. 1–2)]]
> > - **学习科学与探究派（De Jong, Hmelo-Silver, Chinn）** 指出 Sweller 制造了纯发现假想敌；配备有效支架的指导式探究不仅不会超载，反而在深层概念建构、[[Scientific Reasoning|科学思维]]与长期记忆保持上显著超越单一直接教学；二者最优[[Paradigm\|范式]]在于时序互补（如[[Productive Failure\|生产性失败]]）。[[Argument_DeJong_2023_ERR\|(De Jong et al., 2023, pp. 2–6)]]
>
> > [!axis] 智能工具[[Cognitive Offloading\|认知卸载]]：是释放心智资源还是切除深度反思？
> > 争论外部技术媒介究竟是优化了心智资源配置，还是消解了图式建构必需的认知挣扎。
> >
> > - **扩展心智论立场（Clark & Chalmers）** 将低阶记忆与计算卸载给外部媒介能实现分布式认知系统的效能倍增。
> > - **负荷双向分化立场（[[Argument_Li_2026_CEAI\|Li et al., 2026]]）** 证实若无教学结构化引导，AI 的高流畅度会直接切除关键的关联认知负荷（[[Epistemic Friction\|认识论摩擦]]），引发虚假精熟错觉与思维能力萎缩。
>
> > [!axis] 认知架构普适主义 vs 批判教育政策社会学
> > 争论微观心理学实验参数是否足以成为评判一切宏观课程政策与教师培养准则的唯一法庭。
> >
> > - **[[Positivism\|实证主义]]立场（Sweller）** 坚信脑神经认知规律超越文化差异，必须作为强制性[[Initial Teacher Training\|初始教师培训]]与课程设置的实证标准。
> > - **批判政策社会学立场（Skourdoumbis & Rowe）** 批评其理论将生动的社会教育过程约化为机械的实验室数据，其非同行评审的智库报告被[[Policy Network\|政策网络]]强制推销，存在生物还原主义风险并压制了教师的专业自主反思。[[Argument_Skourdoumbis_2024_AER\|(Skourdoumbis & Rowe, 2024, pp. 8–11)]]

> [!critique] 批评索引
> - [[Argument_DeJong_2023_ERR\|De Jong et al. (2023)]] — 系统批评了认知负荷理论学者在 2022 年反探究文章中的[[Document|文献]]选择性偏差，确证辅以支架的探究教学不仅能有效调控负荷，而且在概念理解与跨情境迁移上显著优于单一直接讲授。
> - [[Argument_Skourdoumbis_2024_AER\|Skourdoumbis and Rowe (2024)]] — 批评认知负荷理论在澳大利亚教师教育改革中被保守智库工具化，指出其将学生学习差异简单还原为工作记忆负荷，屏蔽了教育的社会历史与文化关系维度。

---

> [!evidence-grid-a] 相关研究索引
> - **[[Argument_DeJong_2023_ERR\|De Jong et al. (2023)]]** — 检验并修正认知负荷理论在科学教育中的推论，确立辅以支架的[[Inquiry-Based Learning\|指导式探究]]能够有效管理[[Working Memory\|工作记忆]]负荷，并提出探究与[[Direct Instruction\|直接教学]]时序协同的动态整合模型。
> - **[[Argument_Zhang_2022_EPR|L. Zhang et al. (2022)]]** — 依据人类进化获取信息偏好与[[Working Memory|工作记忆]]容量限制，论证复杂科学概念与[[Procedural Knowledge|程序知识]]不能依赖无显性指导的探究活动习得。
> - **[[Argument_Lazonder_2016_RER\|Lazonder and Harmsen (2016)]]** — [[Meta-analysis|元分析]]发现高具体性工作样例与中具体性过程工作表均能有效促学，提示减轻[[Working Memory\|工作记忆]]负荷未必依赖高具体性指导。
> - **[[Argument_Li_2026_CEAI\|Li et al. (2026)]]** — 将认知负荷理论拓展至生成式 AI 时代，系统揭示大语言模型在[[Structured Teaching\|结构化教学]]中释放外在负荷、在非结构化使用中切除关联负荷（[[Epistemic Friction\|认识论摩擦]]）的双向分化机制。
> - **[[Argument_Lei_Ding_Chiu_2026_ERR\|Lei et al. (2026)]]** — 依托认知负荷理论[[Argument Mapping\|论证图]]形组织器如何通过空间拓扑[[Externalization\|外化]]概念关系、降低瞬时工作记忆负荷，并证实其对[[Higher-Order Thinking Skills\|高阶思维]]的大[[Effect Size\|效应量]]促进（$g = 0.778$）。
> - **[[Argument_Liu_2026_CHBR\|Liu et al. (2026)]]** — 借助认知负荷理论解释自适应 AI [[AI Agent in Education\|智能体]]对[[Procedural Skill\|程序技能]]（$g = 0.391$）与高阶思维（$g = 0.540$）的差[[Alienation|异化]]赋能机制。
> - **[[Argument_Skourdoumbis_2024_AER\|Skourdoumbis and Rowe (2024)]]** — 从批判政策社会学视角剖析认知负荷理论如何被澳大利亚保守智库 CIS 包装并强制嵌入[[Initial Teacher Training\|初始教师教育]]国家标准。
