---
summary: "界定人工智能作为教育心理学认知模型的准入门槛，系统构建由八项效度标准、四类模型设计权衡、三步机制检验流程与五项学校伦理要求组成的评估框架，用以区分解释性理论工具与单纯的预测系统。"
type: argument
authors:
  - "Wang, P."
  - "Viberg, O."
  - "Law, E. L.-C."
  - "Greiff, S."
source_language: en
citation: "Wang, P., Viberg, O., Law, E. L.-C., & Greiff, S. (2026). When can AI models explain learning? Validity criteria for AI as cognitive models in education. Educational Psychology Review, 38, 106. https://doi.org/10.1007/s10648-026-10202-y"
year: 2026
doi: "https://doi.org/10.1007/s10648-026-10202-y"
citation_aliases:
  - "Wang et al., 2026"
  - "Wang et al. (2026)"
isbn: ""
tags:
  - argument
  - cognitive-modeling
  - artificial-intelligence
  - educational-psychology
  - construct-validity
  - ecological-validity
related_concepts:
  - "[[Verbal Theory]]"
  - "[[Falsification]]"
  - "[[Construct Validity]]"
  - "[[Ecological Validity]]"
  - "[[AI as Cognitive Models]]"
  - "[[AI Agent in Education]]"
  - "[[Problem Solving]]"
  - "[[Construct]]"
  - "[[Human Cognitive Architecture]]"
  - "[[Working Memory]]"
  - "[[Metacognition]]"
  - "[[Self-Regulated Learning]]"
  - "[[Document]]"
  - "[[Operationalization]]"
  - "[[Scaffolding]]"
  - "[[Concept Mapping]]"
  - "[[Necessary and Sufficient Conditions]]"
  - "[[Academic Achievement]]"
  - "[[Intelligent Tutoring Systems]]"
  - "[[Variable]]"
  - "[[Counterfactual]]"
  - "[[Scaling Up]]"
  - "[[Emergence]]"
  - "[[Language Skills]]"
  - "[[Learning Strategies]]"
  - "[[Sense of Shame]]"
  - "[[Self Explanation]]"
  - "[[Learning Gain]]"
  - "[[Spaced Practice]]"
  - "[[Heterogeneity]]"
  - "[[Cumulative Innovation]]"
  - "[[Cognitive Offloading]]"
  - "[[Order Effects]]"
  - "[[Paradigm]]"
related_theories:
  - "[[Cognitive Load Theory]]"
  - "[[ACT-R]]"
related_methods:
  - "[[Reinforcement Learning]]"
  - "[[Representation Analysis]]"
  - "[[Ablation Study]]"
  - "[[Knowledge Tracing]]"
  - "[[Experimental Research]]"
  - "[[Chain-of-Thought Prompting]]"
related_instruments: []
related_persons: []
related_facts: []
related_arguments: []
sources:
  - "[[sources/Wang_2026_EPR/Wang_2026_EPR|Wang_2026_EPR]]"
part_of:
status: active
created: 2026-12-12
updated: 2026-12-12
subtype: journal-article
publication_type: journal-article
title: "Argument_Wang_2026_EPR"
argument_key: "Argument_Wang_2026_EPR"
argument_display_title: "When can AI models explain learning? Validity criteria for AI as cognitive models in education"
argument_kind: "journal-article"
argument_related_count: 42
argument_related_level: 4
argument_related_stars: "💎⭐"
argument_related_color: "#dbeafe"
journal: "Educational Psychology Review"
book_title: ""
publication_place: ""
publisher: ""
issuing_organization: ""
---

---

> [!question]
> 教育心理学中的传统[[Verbal Theory|自然语言理论]]往往缺乏分步因果与动态机制细节，难以导出可[[Falsification|证伪]]的过程预测并指导精准教学干预；人工智能（Artificial Intelligence, AI）系统究竟满足什么条件，才能被看作解释人类学习机制的认知模型，从而与单纯的预测工具或教学软件区分开来？

> [!claim] 核心主张
> 评价 AI 系统是否构成教育心理学中的认知模型，核心问题在于确立其获得认知模型地位的效度门槛：唯有当模型满足理论基础、[[Construct Validity|构念效度]]、机制透明度、人类学习轨迹对齐、错误特征匹配、因果干预检验、[[Ecological Validity|生态效度]]与教学有用性这八项标准，并通过内部表征、消融干预与人类过程数据的多方印证证据加以验证时，AI 才能从预测工具转化为精确、可检验且具备教学指导价值的解释性理论工具。

> [!concept-lens] 阅读透镜
> - **对象** 作为学习者认知模型（“[[AI as Cognitive Models|虚拟学习者]]”）的四类 AI 模型：联结主义神经网络、[[Reinforcement Learning|强化学习]][[AI Agent in Education|智能体]]、符号／混合认知架构与大语言模型。
> - **张力** 现代 AI 在任务广度与数据拟合能力上的扩展，与其内部黑箱化、虚假捷径依赖、欠识别及非人错误模式之间的根本冲突。
> - **贡献** 提出跨模型类型的八项效度标准、三步机制检验流程与学校伦理要求，并以数学焦虑与多步[[Problem Solving|问题解决]]作为贯穿案例，演示理论检验与教学干预的双向验证路径。

---

## 理论框架

> [!framework-table] 理论工具箱
> | 理论工具 | 解释功能 |
> |---|---|
> | **作为认知模型的 AI**<br>[[AI as Cognitive Models]] | 将算法界定为受理论约束的可运行计算代理（虚拟学习者／受限数字孪生），用于实例化并检验学习心理机制。 |
> | **言语理论**<br>[[Verbal Theory]] | 界定传统教育心理学自然语言理论在分步机制、时间动态与[[Falsification\|可证伪性]]上的结构性缺口，确立计算建模的理论起点。 |
> | **构念效度**<br>[[Construct Validity]] | 检验模型内部状态是否真正实现心理[[Construct\|构念]]的典型功能特征（如容量限制与负荷敏感性），防范“空标签”与构念漂移。 |
> | **生态效度**<br>[[Ecological Validity]] | 约束模型训练环境贴近真实学习者的有限暴露、含噪反馈与多样题型，排除脱离人类学习条件的数据捷径。 |
> | **人类认知架构与工作记忆**<br>[[Human Cognitive Architecture]] | 提供容量受限、加工瓶颈与长时记忆衰减等经典认知约束标准，作为检验神经网络与大语言模型解释力的参照基准。 |

> [!warrant]- 理论如何支撑论证
> 传统言语理论虽然积累了[[Working Memory|工作记忆]]、[[Metacognition|元认知]]、[[Self-Regulated Learning|自我调节学习]]与学习情绪等丰富构念，但因缺乏显式的分步运行规则，因果链条一直难以直接检验。借助人类认知架构与构念效度理论，“虚拟学习者”成为受理论约束的检验载体，必须在声明解释力之前接受过程对齐、内部表征与因果干预的多重检验。

---

## 研究方法

> [!method-panel] 研究设计
> | 模块 | 材料与处理方式 |
> |---|---|
> | **领域综合与规范建构**<br>Theoretical Synthesis | 系统梳理教育心理学、认知科学与机器学习交叉[[Document\|文献]]，提炼确立认知模型地位的八项效度标准与五类失效风险。 |
> | **跨模型比较映射**<br>Cross-Family Comparative Mapping | 沿学习灵活性与规模、机制透明度与[[Construct\|构念]]对齐双维度比较神经网络、[[Reinforcement Learning\|强化学习]]、认知架构与大语言模型的权衡。 |
> | **机制检验流程建构**<br>Mechanistic Evaluation Pipeline | 整合[[Representation Analysis\|表征分析]]、[[Ablation Study\|消融实验]]与人类轨迹／错误特征对齐，形成跨类型通用的因果检验流程。 |
> | **贯穿案例推演**<br>Running Exemplar Analysis | 以数学焦虑与多步[[Problem Solving\|问题解决]]为贯穿案例，演示从构念[[Operationalization\|操作化]]、机制[[Falsification\|证伪]]到[[Scaffolding\|脚手架]]教学验证的完整判准应用。 |

---

## 论证结构

> [!logic-map]- 核心论证逻辑链
> ```mermaid
> flowchart LR
>     A["言语理论缺乏分步机制与动态细节"] --> B["AI 作为受限虚拟学习者提供可执行理论"]
>     B --> C["现代 AI 带来黑箱、捷径与欠识别风险"]
>     C --> D["确立八项效度标准作为准入门槛"]
>     D --> E["沿双维度定位四类 AI 模型权衡"]
>     E --> F["以表征分析、消融与轨迹/错误对齐构成检验流程"]
>     F --> G["防范五类失效风险并落实学校伦理要求"]
> ```

---

> [!claim|step] 论证步骤一　AI 模型需通过八项效度检验，才能用于解释人类学习
> 传统教育心理学理论多以自然语言描述[[Construct|构念]]关系，难以说明心智加工的时序机制；将 AI 系统建构为受理论约束的“[[AI as Cognitive Models|虚拟学习者]]”可以补足过程细节，但必须依据八项效度标准把它与单纯的预测工具区分开来。

> [!sub-claim] 1. [[Verbal Theory|自然语言理论]]难以刻画实时的认知加工与动态累积过程

> [!chain-link] 为什么传统[[Verbal Theory|言语理论]]难以直接导出可[[Falsification|证伪]]过程预测与精准干预
> - **前提：言语理论停留在定性[[Construct|构念]]与[[Concept Mapping|概念图]]描述**
>   传统[[Verbal Theory|言语理论]]主要以自然语言散文陈述[[Working Memory|工作记忆]]、[[Metacognition|元认知]]、[[Self-Regulated Learning|自我调节学习]]与学习情绪之间的定性关联，缺乏显式的分步计算规则（Van Rooij & Blokpoel, 2020; Sun, 2008）。
> - **中间推论：分步运作机制与时间累积过程被隐去**
>   因为没有规定各因素在学习过程中如何一步步交互，短期状态波动如何随时间累积为长期学习轨迹便无从推演，研究往往只能依赖思辨论证或相关分析。
> - **机制：缺乏过程约束导致同一理论容许多种互不相容的内部解释**
>   当内部因果链条未加明示时，不同机制假设均可宣称符合同一宏观相关模式，难以找到决定性反例（Gigerenzer, 1998）。
> - **结论：编译为可执行理论是实现精准检验与教学转化的[[Necessary and Sufficient Conditions|必要条件]]**
>   将假设转化为可运行的计算代理（可执行理论），会迫使研究者显式规定状态转移与容量边界，从而暴露理论缺口并生成可检验的干预预测。

> [!case] 情绪与学习轨迹：言语框架的机制留白
> 常见学习情绪理论指出焦虑、厌倦与愉悦会影响课堂投入度与[[Academic Achievement|学业成就]]（Dewaele et al., 2023），但传统文字表述往往未明示评价、情绪调节、注意转移与策略选择在解题过程中实时展开的精确序列，也难以解释单次情绪波动如何累积为跨周或跨学期的学习轨迹分化（Lowie & Verspoor, 2022）。

> [!sub-claim] 2. 教学应用工具与认知解释模型遵循不同的评价标准

> [!tension] 两种 AI 教育研究取向的分化
> - **教育中的人工智能（AI in Education, AIED）** 侧重开发[[Intelligent Tutoring Systems|智能辅导系统]]与预测分析工具以优化教学支持，评判标准在于预测准确率与教学应用成效；例如[[Knowledge Tracing|知识追踪]]模型仅用于预测下一题作答或安排练习。
> - **作为认知模型的 AI** 将算法视为心理学理论的显性代理（即“[[AI as Cognitive Models|虚拟学习者]]”或受限意义上的“数字孪生”），要求知识追踪等模型的内部状态映射至特定技能、迷思概念或记忆动态，并接受机制检验与因果操纵。

> [!figure]- 图1：从静态言语理论到教育中的 AI 认知模型
> ![](https://img.mylikemie.icu/sources/Wang_2026_EPR/figures/Wang_2026_EPR_Fig1_Verbal_Theory_to_AI_Cognitive_Models.jpg)
>
> *From static verbal theory to AI as cognitive models in education: verbal cognitive theories are compiled into runnable "virtual learners", evaluated on human-comparable tasks, and subjected to mechanistic tests.*

> [!sub-claim] 3. 认知模型必须同时满足八项效度要求

> [!feature] 认知模型准入的八项效度标准
> - **理论基础** 模型架构、容量限制与学习规则须源于明确的心理学或学习科学理论，而非纯粹的数据拟合。
> - **[[Construct Validity|构念效度]]** 内部[[Variable|变量]]须展现目标心理构念的典型功能特征，如工作记忆的容量边界、衰减与负荷干扰，杜绝空洞命名。
> - **机制透明度** 权重、激活、记忆缓冲或产生式规则能够被检查并翻译为可检验的心理学变量。
> - **学习轨迹对齐** 模型的练习曲线、平台期、策略突变（如 U 形发展曲线）及反应时分布须契合人类学习动态。
> - **错误特征匹配** 评估不仅看总体错误率，还须考察模型是否产生与学生一致的系统性错误与迷思概念。
> - **因果干预检验** 通过禁用或扰动内部组件证实假设机制对行为的因果驱动力。
> - **[[Ecological Validity|生态效度]]** 训练数据量、反馈噪声与题型变化贴近真实教学环境，避免依赖海量无噪训练。
> - **教学有用性** 基于模型机制推演的教学干预在真实学生身上产生预期教学增益。

> [!case] 贯穿案例一：数学焦虑与多步[[Problem Solving|问题解决]]的构念[[Operationalization|操作化]]
> 传统教育心理学通过相关或[[Experimental Research|实验设计]]表明高特质焦虑预测较低解题准确率，且焦虑消耗工作记忆资源。作为认知模型，研究需将数学焦虑操作化为模型内部显式机制（如在多步计算中窄化注意或抢占工作记忆缓冲的焦虑信号），并以难度与时间压力升高时的错误轨迹及典型错误特征作为基准；若模型仅复现总体准确率差距却依赖与注意或工作记忆无关的表征，则构成对认知模型地位的证伪。

---

> [!claim|step] 论证步骤二　四类 AI 模型各有局限，解释力取决于理论约束
> 神经网络、[[Reinforcement Learning|强化学习]]、认知架构与大语言模型各自适合解释不同的学习现象；决定模型能否说明学习机制的关键，在于施加了多少理论约束与检验，与算法类别本身没有必然关系。

> [!sub-claim] 1. 模型的任务灵活性与机制透明度往往此消彼长

> [!figure]- 图2：教育心理学中 AI 认知模型的设计空间
> ![](https://img.mylikemie.icu/sources/Wang_2026_EPR/figures/Wang_2026_EPR_Fig2_Design_Space_AI_Cognitive_Models.jpg)
>
> *Design space of AI as cognitive models along learning flexibility/scale (vertical axis) and mechanistic transparency/construct alignment (horizontal axis).*

> [!sub-claim] 2. 四类模型分别擅长不同学习现象，也各有失效风险

> [!row-contrast] 四类 AI 模型作为认知模型的比较
> | 模型类别 | 最佳适用现象 | 内部变量 | 解释优势 | 关键局限与风险 | 优先效度检验（对应标准） |
> |---|---|---|---|---|---|
> | **神经网络（联结主义）** | 学习曲线；练习与间隔；干扰；个体差异；结构化错误模式 | 分布式权重／嵌入向量；隐层状态动态；习得潜变量 | 经验驱动的技能习得；从日志数据拟合丰富轨迹 | 除非显式约束，否则缺少容量限制与工作／长时记忆区分；常难解释 | 构念效度（表征探测）；轨迹对齐（拟合学习曲线）；错误匹配（结构化错误）；因果检验（消融／[[Counterfactual\|反事实]]与容量约束） |
> | **[[Reinforcement Learning\|强化学习]]（Reinforcement Learning, RL）智能体** | 策略选择与转变；求助行为；努力分配；练习排程；激励效应 | 策略／价值函数；奖赏信号；状态表征（常需外加记忆／元认知模块） | 反馈下的序列决策；通过奖赏函数形式化动机 | 马尔可夫假设与情景记忆缺口；除非显式添加，否则缺乏自我调节与元认知 | 构念效度（奖赏／策略映射）；轨迹对齐（对比学生行动模式）；错误匹配（成本驱动选择）；因果检验（扰动奖赏／成本与消融记忆模块） |
> | **认知架构（符号／混合）** | [[Cognitive Load Theory\|认知负荷]]与工作记忆限制；注意约束；程序性策略；系统性错误规则；反应时特征 | 显式缓冲／模块；产生式规则；激活与衰减参数 | 高透明度；内置容量限制；可追踪的分步机制与策略切换 | 难以[[Scaling Up\|规模化]]；知识工程负担重；领域特定且泛化有限 | 构念效度（参数对比容量／衰减／干扰特征）；轨迹对齐（反应时与学习曲线）；错误匹配（错误规则）；因果检验（消融缓冲／规则） |
> | **大语言模型（Large Language Models, LLMs）／基础模型** | 语言介导的学习；解释；对话；反馈；阅读与推理 | 高维激活；注意力模式；[[Emergence\|涌现]]特征；事后可解释线索 | 广泛的[[Language Skills\|语言能力]]；适合检验行为对齐主张的边界 | 机制不透明；行为匹配不等同于过程匹配；非人失败模式；若不经微调，较少随学习过程持续演化 | 构念效度（可解释线索）；轨迹对齐（受限，须测在线／持续学习变体）；错误匹配（定性模式）；因果检验（干预内部状态与反事实输入） |

> [!sub-claim] 3. 结合理论约束与混合架构，才能兼顾广度与可解释性

> [!case] 神经网络：U 形习得曲线、个性化数学困难与注意瓶颈模拟
> - **U 形学习轨迹与表征检查** Rumelhart and McClelland (1985) 的过去时态习得模型不仅复现了儿童初始成功、过度泛化再到恢复的 U 形曲线，还允许研究者直接检视规则与例外在权重中的编码方式。
> - **小规模循环网络与个性化日志拟合** 极小型循环神经网络可从序列行为中恢复可解释的[[Learning Strategies|认知策略]]（Ji-An et al., 2025）；拟合学生个体练习日志的深度网络则用于揭示持续性结构化数学错误背后的潜在机制（Strock et al., 2025），多[[AI Agent in Education|智能体]]网络则可模拟同伴学习与群体规范的形成（Jiang et al., 2026）。
> - **受限注意力与“走神”动态** 标准 Transformer 的注意力机制默认可全局分散且无稀缺性限制；通过限制层规模、压缩注意力头或在负荷下施加噪声惩罚，网络开始呈现类似人类认知超载与走神（Mind Wandering）的行为特征，包括作答变慢、遗漏爆发与偏离任务转换（Goyal & Bengio, 2020; Lindsay, 2020）。

> [!case] 强化学习与认知架构：动机形式化、策略成本与充分性检验
> - **复合奖赏与“刷系统（Gaming the System）”** 教育强化学习将奖赏函数设为正确率与情感／社会成本（愉悦、挫败、自信或求助[[Sense of Shame|羞耻感]]）的复合体。学生利用提示迅速过关的“刷系统”行为可解释为智能体优化了错误设定的短期奖赏（获得提示或即时成功）而偏离长期掌握目标（Baker et al., 2008）；智能体在反复失败后才求助的策略则对应于对认知成本与收益的理性适应（Aleven et al., 2006; Roll et al., 2011）。
> - **[[ACT-R|自适应控制思维-理性架构]]（Adaptive Control of Thought—Rational, [[ACT-R]]）代数解题与理论充分性检验** ACT-R 求解代数题时从陈述性记忆提取公式并执行产生式规则，提取成功率受随时间衰减的激活值控制（Ritter et al., 2007）。若模型只有在显式加入自我监控规则、提取核查或组块化策略后才能复现学生数据，这一结果便构成对原理论缺口的严格充分性证明（Laird et al., 2017）。

> [!case] 大语言模型：作为行为基准试金石与非人失败对照
> LLMs 在阅读时间预测（Wilcox et al., 2020）、推理启发式与分步[[Chain-of-Thought Prompting|思维链提示]]（Wei et al., 2022）上展现出与人类分析性推理局部对齐的特征，并因暴露于人类文化语料而出现类似偏差（Dasgupta et al., 2024）。与此同时，LLMs 亦暴露出流利编造（Ji et al., 2023）、长链推理不一致（Dziri et al., 2023）、依赖统计关联缺乏真实理解以及缺乏内在动机与情感等非人失败模式，因此最适合作为双重参照：一方面充当模拟复杂语言教学任务的工具，另一方面充当检验基准，迫使研究者界定真正的机制解释，避免把表面相似误认作心理机制（Frank, 2023）。

---

> [!claim|step] 论证步骤三　内部表征、[[Ablation Study|消融实验]]与人类数据相互印证，才能确认认知机制
> 能看到模型内部参数只是起点；确认某项机制确实起作用，需要依次检验内部是否编码了目标构念、删掉对应组件后行为是否改变，以及结果是否符合真实学生的学习过程。

> [!sub-claim] 1. 机制检验需要结合[[Representation Analysis|表征分析]]、消融实验与人类学习轨迹对照

> [!figure]- 图3：使用人类可比任务与学习者数据对 AI 认知模型进行机制评估
> ![](https://img.mylikemie.icu/sources/Wang_2026_EPR/figures/Wang_2026_EPR_Fig3_Mechanistic_Evaluation_Pipeline.jpg)
>
> *Mechanistic evaluation pipeline: aligning learning trajectories and error signatures with human data, analyzing internal representations, and conducting causal ablation and counterfactual tests.*

> [!proc] 跨模型类型的三步机制检验流程
> 1. **检视内部表征结构** 运用[[Representation Analysis|表征分析]]（隐层激活降维、聚类、探针或符号激活轨迹）核查理论构念是否实际编码于内部状态，并揭露高准确率下隐藏的理论错配。
> 2. **实施因果干预检验** 运用[[Ablation Study|消融实验]]（置零注意力头、移除产生式规则或元认知监控模块）与反事实输入，证明候选组件在生成特定学习行为中的因果必要性，排查表面统计捷径。
> 3. **对齐人类轨迹与错误特征** 在人类可比任务上比对平台期、策略突变、反应时分布与典型迷思错误；唯有三步证据彼此印证且预测的教学干预在真实课堂生效时，模型才具解释力。

> [!case] 机制检验流程典型诊断案例：错配识别、捷径排查与[[Self Explanation|自我解释]]消融
> - **深度知识追踪（Deep Knowledge Tracing, DKT）的技能混同诊断** Piech et al. (2015) 的 DKT 模型在作答预测上准确率很高，但表征分析显示其隐层状态未能区分具体学科技能，表明它仅捕捉了总体熟练度而非教育理论假设的结构化能力（Diedrichsen & Kriegeskorte, 2017）。与之相对，算术模型内部若形成按概念类别聚类的嵌入结构，则能为练习部分题项促进相关题项迁移提供机制解释。
> - **物理文字题的概念线索与表面捷径** 归因分析可检验模型解题究竟依赖力与守恒关系等物理概念线索，还是利用文本表面统计特征（Geirhos et al., 2020）；错误特征对齐则考察模型是否复现学生混淆速度与加速度的系统性迷思（Hestenes et al., 1992）。
> - **自我解释机制消融** 在构建包含显式自我解释操作的模型与匹配的无自我解释对照模型后，若只有前者复现人类[[Learning Gain|学习增益]]与迁移特征，该对照便为自我解释教学假说提供了机制性因果支撑；若两者表现趋同，则迫使研究者修正操作化实现或理论边界条件（Aleven & Koedinger, 2002; Chi et al., 1994）。
> - **贯穿案例二（数学焦虑）的机制验证** 表征分析核查焦虑信号是否实际编码；消融移除该信号后检验特定错误轨迹是否随之消失；最终通过向真实学生提供模型预测的减负支架并验证其课堂增益，完成理论到教学的实证双向检验。

---

> [!claim|step] 论证步骤四　认知建模在校园落地前，需防范五类方法陷阱并落实伦理要求
> 即使模型通过机制验证，仍可能受限于欠识别、空标签与生态失真等问题；一旦涉及学生情绪与动机评估，在学校应用时必须确立明确的数据与伦理边界。

> [!sub-claim] 1. 只拟合平均水平或依赖数据捷径，会导致五类建模失效

> [!challenges] 认知模型面临的五类典型失效条件
> 1. **欠识别（Underidentification）** 多种内部结构截然不同的模型均可同等地拟合同一外显行为数据，单一行为拟合无法锁定真实机制。
> 2. **事后解释（Post-hoc Interpretation）** 在模型拟合完成后才从高维激活中寻找与行为相关的模式并强行读入心理学机制（解释性过拟合）。
> 3. **数据污染** 基准测评题目或其标准解答已进入预训练语料，使表面高分掩盖真实推理能力缺失。
> 4. **构念漂移与空标签（Construct Slippage）** 将未展现容量限制、衰减或负荷敏感性的网络模块直接命名为工作记忆或认知负荷，内部变量实际只追踪全局难度。
> 5. **生态失真** 模型从数百万条无噪样本与完美一致反馈中习得人类学习者无法获得的策略，缺乏[[Spaced Practice|间隔效应]]、干扰效应与真实迷思分布检验。

> [!warrant] 个人化建模与遗漏变量偏误的纠偏要求
> 单一平均学习者模型会掩盖群体[[Heterogeneity|异质性]]并放大教育不公（Rose, 2016; Wang & Cheng, 2024）。若模型未纳入语言门槛或文化熟悉度等参数，就可能把外在情境限制误判为学生能力不足（即遗漏变量偏误）。因此，模型应引入容量、先验知识、焦虑敏感度与语言限制等可解释个体差异参数，并与独立外部测评对照验证。

> [!sub-claim] 2. 涉及情绪与动机的模型进入学校，必须保障师生知情与覆核权

> [!feature] 未成年人与学校情境的五项伦理要求
> - **数据最小化** 仅收集特定建模问题所必需的学习者数据，避免默认全量留存敏感个人记录。
> - **自主退出机制** 确保学生或监护人在拒绝纳入认知建模时仍能正常获得同等教学资源。
> - **研究与部署隔离** 严格区分探索性认知模型与真实教育技术决策系统，防止未经验证的研究代理被静默用于学生评估。
> - **人类监督与覆核** 凡是影响学生学习安排的模型判断（如诊断迷思概念或分配练习），都必须向教师说明依据（例如指出具体的典型错误模式），并允许教师随时推翻。
> - **跨群体公平性验证** 在部署前检验模型在不同背景学生群体中的误差分布，防止平均表现掩盖针对特定人群的系统性失灵。

> [!sub-claim] 3. [[Cumulative Innovation|后续研究]]需要补齐元认知、多模态与共享基准等六个方向

> [!pathways] 教育 AI 认知建模的六大前沿方向
> - **强化 AI 学习者的元认知监控** 构建显式不确定性估计与自我监控模块（如神经网络信心评估输出头或 RL 元级策略），以检验何时求助、切换策略与分配复习时间的理论预测。
> - **区分内置认知限制与资源压力涌现** 在同一任务上对比硬编码容量上限与施加记忆／计算／时间成本的模型变体，检验哪些人类局限属结构性约束、哪些属稀缺下的适应性优化。
> - **检验结构化表征对迁移与泛化的作用** 对比强制结构化表征（混合神经符号系统、模块化网络）与无约束端到端学习者在近迁移与远迁移任务上的表现差异。
> - **拓展至多模态与具身学习情境** 构建能在仿真环境中操纵图表、手势与空间物体的多模态智能体，检验[[Cognitive Offloading|认知卸载]]假说并提升课堂生态效度。
> - **基于个体差异的可验证参数化** 围绕有稳定外部相关指标的理论维度实施受控个人化，在防止过度拟合随机噪声的前提下开展假设条件下的（What-if）教学干预仿真。
> - **建立面向典型学习现象的公共评测基准** 设计涵盖遗忘曲线、间隔与交叉[[Order Effects|练习效应]]、双任务干扰、典型迷思、策略转变与迁移梯度的公共基准，以现象覆盖度而非单一准确率评判模型。

---

## 主要发现

> [!finding-cards] 核心发现
> 1. **界定核心准入问题** 判断 AI 能否作为教育心理学认知模型，关键在于其是否满足理论基础、[[Construct Validity|构念效度]]、机制透明度、轨迹对齐、错误匹配、因果干预、[[Ecological Validity|生态效度]]与教学有用性八项效度标准，高预测准确率本身不足以赋予解释地位。
> 2. **确立模型互补定位** 神经网络擅长经验驱动的轨迹拟合，[[Reinforcement Learning|强化学习]]长于形式化反馈决策与动机奖赏，认知架构提供内置容量瓶颈与高透明度，大语言模型拓展语言介导任务；混合架构与理论约束是提升解释力的主要路径。
> 3. **构建多层次检验流程** 结合[[Representation Analysis|表征分析]]、[[Ablation Study|消融实验]]与[[Counterfactual|反事实]]检验的三步评估流程，能够有效诊断模型是否依靠正确机制取得高准确率，并区分真实机制模拟与表面统计捷径。
> 4. **规划六大前沿议程** 领域后续发展亟需推进 AI 学习者的[[Metacognition|元认知监控]]能力、资源约束与内置限制的比较实验、结构化表征迁移机制、多模态具身学习、基于个体差异的可验证参数化以及面向典型学习现象的公共评测基准。

---

## 关键引用

> [!citation-card] 认知模型与教育中 AI 的本质区分
> 作为认知模型的 AI 将算法确立为可实现、可检查且可进行实验操纵的认知过程显性代理。在操作层面上，教育中的 AI 主要关注应用 AI 支持教学实践并以教学结果评判；而作为认知模型的 AI 则将模型拟合于人类行为并深入剖析其内部加工过程，以揭示人类学习机制。
>
> *Unlike the broader "AI in Education" agenda... this [[Paradigm|paradigm]] treats AI as a theoretical instrument: algorithms become explicit proxies for cognitive processes that can be implemented, inspected, and experimentally manipulated. Operationally, the two enterprises differ in their target.*

> [!citation-card] [[Construct Validity|构念效度]]与“空标签”陷阱
> 将模型组件与心理[[Construct|构念]]相联系应被视为一项有待检验的科学主张，而非方便的标签。常见陷阱是使用“空标签”，即将[[Working Memory|工作记忆]]、注意或[[Metacognition|元认知]]等术语贴附于模型部件，却未证明这些部件真正实现了相应构念的功能特征。
>
> *Any link between a model component and a psychological construct should be treated as a claim to be tested, not a convenient label. A common pitfall is the use of "empty labels," where terms like working memory, attention, or metacognition are attached to model parts without demonstrating that those parts actually realize the construct's functional signature.*

> [!citation-card] 模型类别本身不单独决定解释价值
> 决定模型解释价值的最终因素是它如何受到理论约束、检验并与人类学习数据相联系，而非其名义上所属的模型类别。只要对神经网络施加刻意约束（如引入容量限制或记忆瓶颈），它就能向更高的构念对齐度靠近；混合神经符号系统也能够把习得组件的灵活性与显式结构的透明度结合起来。
>
> *What ultimately determines a model's explanatory value is therefore not its nominal family but how it is theoretically constrained, tested, and linked to human learning data.*

---

## 自述局限

> [!warning] 自述局限
> - 该框架属于领域反思与方法论建构，未依托新的实证数据集或独立实验结果（数学焦虑与[[Problem Solving|问题解决]]仅作说明性贯穿案例），八项效度标准与跨模型检验流程的实操化仍有待后续实证研究与公共评测基准检验。
> - 现代 AI（尤其是大语言模型）目前多依赖大规模静态预训练，缺乏人类在有限数据与含噪反馈下的持续在线学习轨迹，且在情感、动机与自我调节等[[Construct|构念]]上尚未形成稳固的机制化表征。
> - 认知建模中仍普遍存在多解性（欠识别）难题，即便通过[[Representation Analysis|表征分析]]与[[Ablation Study|消融实验]]，若缺乏神经影像或精细过程数据（如眼动、出声思维、反应时）的外部印证证据，单一计算模型仍可能对应多种竞争性心理学解释。

---

## 来源

- [[sources/Wang_2026_EPR/Wang_2026_EPR|Wang_2026_EPR]]
