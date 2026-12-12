---
summary: "提出判断人工智能能否作为教育心理学认知模型的八项效度标准，比较四类模型的设计权衡，建立三步机制检验流程，并列出五项学校伦理要求，以区分用于解释学习机制的模型与单纯的预测工具。"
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
> 教育心理学中的传统[[Verbal Theory|自然语言理论]]往往缺少分步加工机制与动态变化细节，难以推导出可[[Falsification|证伪]]的过程预测，也难直接指导教学干预。人工智能（Artificial Intelligence, AI）系统究竟要满足哪些条件，才能用来解释人类学习机制，从而超越单纯的预测工具或教学软件？

> [!claim] 核心主张
> 判断 AI 系统能否作为教育心理学的认知模型，关键在于它能否通过八项效度检验：理论基础、[[Construct Validity|构念效度]]、机制透明度、学习轨迹对齐、错误特征匹配、因果干预检验、[[Ecological Validity|生态效度]]与教学有用性。只有结合内部表征检查、消融干预和人类过程数据，多方印证这些标准，AI 才能成为可检验、可解释且能指导教学的理论工具，而不只是预测模型。

> [!concept-lens] 阅读透镜
> - **对象** 作为学习者认知模型（[[AI as Cognitive Models|虚拟学习者]]）的四类 AI 模型：联结主义神经网络、[[Reinforcement Learning|强化学习]][[AI Agent in Education|智能体]]、符号／混合认知架构与大语言模型。
> - **张力** 现代 AI 的任务范围更广、拟合能力更强，但同时带来内部黑箱、依赖表面捷径、多种机制难区分以及非人类错误模式等问题。
> - **贡献** 提出适用于各类模型的八项效度标准、三步机制检验流程与学校伦理要求，并以数学焦虑与多步[[Problem Solving|问题解决]]为例，说明理论检验与教学验证如何互相配合。

---

## 理论框架

> [!framework-table] 理论工具箱
> | 理论工具 | 解释功能 |
> |---|---|
> | **作为认知模型的 AI**<br>[[AI as Cognitive Models]] | 把算法构建为受理论约束的可运行代理（虚拟学习者或受限数字孪生），用来具体检验学习心理机制。 |
> | **言语理论**<br>[[Verbal Theory]] | 说明传统自然语言理论在分步加工、时间变化与[[Falsification\|可证伪性]]上的不足，为引入计算建模提供依据。 |
> | **构念效度**<br>[[Construct Validity]] | 检验模型内部状态是否真正具备心理[[Construct\|构念]]应有的功能特征（例如容量限制与负荷反应），避免只贴概念名称却无对应机制。 |
> | **生态效度**<br>[[Ecological Validity]] | 要求模型在贴近真实学习环境的条件下训练（有限样本、含噪声反馈与多样题型），排除依赖海量数据捷径的做法。 |
> | **人类认知架构与工作记忆**<br>[[Human Cognitive Architecture]] | 提供容量上限、加工瓶颈与长时记忆衰减等认知限制标准，用来衡量神经网络与大语言模型是否符合人类认知规律。 |

> [!warrant]- 理论如何支撑论证
> 传统言语理论积累了[[Working Memory|工作记忆]]、[[Metacognition|元认知]]、[[Self-Regulated Learning|自我调节学习]]与学习情绪等构念，但缺少明确的分步运行规则，因果过程一直难以直接检验。结合人类认知架构与构念效度标准，虚拟学习者成为受理论约束的检验对象，必须在宣称具有解释力之前，依次接受学习过程对照、内部表征检查与因果干预检验。

---

## 研究方法

> [!method-panel] 研究设计
> | 模块 | 材料与处理方式 |
> |---|---|
> | **文献梳理与标准制定**<br>Theoretical Synthesis | 梳理教育心理学、认知科学与机器学习领域的[[Document\|文献]]，总结 AI 作为认知模型的八项效度标准与五类常见失效问题。 |
> | **四类模型比较**<br>Cross-Family Comparative Mapping | 从学习灵活性与规模、机制透明度与[[Construct\|构念]]对齐两个维度，比较神经网络、[[Reinforcement Learning\|强化学习]]、认知架构与大语言模型的优势与不足。 |
> | **机制检验流程设计**<br>Mechanistic Evaluation Pipeline | 结合[[Representation Analysis\|表征分析]]、[[Ablation Study\|消融实验]]与人类学习轨迹／错误模式对照，建立跨模型通用的检验步骤。 |
> | **案例演示**<br>Running Exemplar Analysis | 以数学焦虑与多步[[Problem Solving\|问题解决]]为例，演示从构念[[Operationalization\|操作化]]、机制[[Falsification\|证伪]]到[[Scaffolding\|脚手架]]教学干预检验的完整应用过程。 |

---

## 论证结构

> [!logic-map]- 核心论证逻辑链
> ```mermaid
> flowchart LR
>     A["言语理论缺乏分步机制与动态细节"] --> B["受理论约束的虚拟学习者把理论变为可运行模型"]
>     B --> C["现代 AI 存在黑箱、捷径与多解难分风险"]
>     C --> D["确立八项效度标准"]
>     D --> E["按灵活性与透明度比较四类 AI 模型"]
>     E --> F["以表征分析、消融与轨迹对照开展机制检验"]
>     F --> G["防范五类失效问题并落实学校伦理要求"]
> ```

---

> [!claim|step] 论证步骤一　AI 模型需通过八项效度检验，才能用于解释人类学习
> 传统教育心理学理论多用文字描述[[Construct|构念]]之间的关系，很难说明心理加工在每一步如何展开。把 AI 构建成受理论约束的[[AI as Cognitive Models|虚拟学习者]]，可以补足这些过程细节，但只有通过八项效度检验，才能把它与单纯的预测工具区分开来。

> [!sub-claim] 1. [[Verbal Theory|自然语言理论]]难以刻画实时的认知加工与动态累积过程

> [!chain-link] 为什么传统[[Verbal Theory|言语理论]]难以直接导出可[[Falsification|证伪]]过程预测与精准干预
> - **前提：言语理论停留在定性[[Construct|构念]]与[[Concept Mapping|概念图]]描述**
>   传统[[Verbal Theory|言语理论]]主要用文字说明[[Working Memory|工作记忆]]、[[Metacognition|元认知]]、[[Self-Regulated Learning|自我调节学习]]与学习情绪之间的定性关系，缺少明确的分步计算规则（Van Rooij & Blokpoel, 2020; Sun, 2008）。
> - **中间推论：分步运作机制与时间累积过程被隐去**
>   由于没有写明各因素在学习过程中如何一步步相互作用，短期状态波动怎样随时间累积成长期学习变化就无从推演，研究往往只能停留在思辨或相关分析。
> - **机制：缺乏过程约束导致同一理论容许多种互不相容的内部解释**
>   当内部因果链条没有明确规定时，多种互不相容的机制假设都可能符合同一组宏观相关数据，研究者很难找到决定性反例（Gigerenzer, 1998）。
> - **结论：转化为可运行模型是实现精准检验与教学转化的[[Necessary and Sufficient Conditions|必要条件]]**
>   将理论假设转化为可运行的计算模型，会迫使研究者明确规定状态转移规则与容量边界，从而暴露理论漏洞，并生成可检验的教学干预预测。

> [!case] 情绪与学习轨迹：言语框架的机制留白
> 常见学习情绪理论指出，焦虑、厌倦与愉悦会影响课堂投入度与[[Academic Achievement|学业成就]]（Dewaele et al., 2023）。但传统文字表述通常没有说明评估、情绪调节、注意转移与策略选择在解题过程中如何依次发生，也难以解释单次情绪波动怎样在几周或一学期内积累出不同的学习轨迹（Lowie & Verspoor, 2022）。

> [!sub-claim] 2. 教学应用工具与认知解释模型遵循不同的评价标准

> [!tension] 两种 AI 教育研究取向的分化
> - **教育中的人工智能（AI in Education, AIED）** 侧重开发[[Intelligent Tutoring Systems|智能辅导系统]]与预测工具来支持教学，评判标准是预测准确率和教学效果；例如[[Knowledge Tracing|知识追踪]]模型通常只用来预测下一题作答或安排练习。
> - **作为认知模型的 AI** 把算法当作心理学理论的代理（即[[AI as Cognitive Models|虚拟学习者]]，或受限意义上的数字孪生），要求知识追踪等模型的内部状态对应到具体技能、迷思概念或记忆变化，并接受机制检查与因果干预检验。

> [!figure]- 图1：从静态言语理论到教育中的 AI 认知模型
> ![](https://img.mylikemie.icu/sources/Wang_2026_EPR/figures/Wang_2026_EPR_Fig1_Verbal_Theory_to_AI_Cognitive_Models.jpg)
>
> *From static verbal theory to AI as cognitive models in education: verbal cognitive theories are compiled into runnable "virtual learners", evaluated on human-comparable tasks, and subjected to mechanistic tests.*

> [!sub-claim] 3. 认知模型必须同时满足八项效度要求

> [!feature] 认知模型准入的八项效度标准
> - **理论基础** 模型的结构、容量限制与学习规则须来自明确的心理学或学习科学理论，而不只是数据拟合。
> - **[[Construct Validity|构念效度]]** 内部[[Variable|变量]]须表现出目标心理构念的功能特征，例如工作记忆的容量上限、记忆衰减与负荷干扰，不能只贴名词标签。
> - **机制透明度** 权重、激活值、记忆缓冲或产生式规则应当可以检查，并对应到可检验的心理学变量。
> - **学习轨迹对齐** 模型的练习曲线、平台期、策略突变（如 U 形发展曲线）及反应时分布须符合人类学习规律。
> - **错误特征匹配** 评估不仅看总体错误率，还要检查模型是否产生与学生相同的系统性错误与迷思概念。
> - **因果干预检验** 通过禁用或扰动内部组件，证实所假设的机制确实驱动了外显行为变化。
> - **[[Ecological Validity|生态效度]]** 训练数据规模、反馈噪声与题型变化须贴近真实教学环境，避免依赖海量无噪声数据。
> - **教学有用性** 依据模型机制设计的教学干预，在真实学生身上能够带来预期的学习提升。

> [!case] 案例一：将数学焦虑转化为多步[[Problem Solving|问题解决]]中的可检验机制
> 传统教育心理学通过相关分析或[[Experimental Research|实验设计]]发现，高特质焦虑往往伴随着较低的解题准确率，并会占用工作记忆资源。作为认知模型，研究者需要把数学焦虑具体表示为模型内部的工作机制，例如在多步计算中缩窄注意范围，或占用工作记忆缓冲的信号；随后对比题型变难、时间变紧时，模型与人类学生的错误曲线及典型错误是否一致。如果模型只复现了总体正确率差距，内部却依赖与注意或工作记忆无关的统计特征，就说明它并没有真正解释这一心理机制。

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
> | **神经网络（联结主义）** | 学习曲线；练习与间隔；干扰；个体差异；结构化错误模式 | 分布式权重／嵌入向量；隐层状态动态；习得潜变量 | 经验驱动的技能习得；从日志数据拟合丰富轨迹 | 除非显式约束，否则缺少容量限制与工作／长时记忆区分；常难解释 | 构念效度（检查内部表征）；轨迹对齐（拟合学习曲线）；错误匹配（结构化错误）；因果检验（消融／[[Counterfactual\|反事实]]与容量约束） |
> | **[[Reinforcement Learning\|强化学习]]（Reinforcement Learning, RL）智能体** | 策略选择与转变；求助行为；努力分配；练习排程；激励效应 | 策略／价值函数；奖赏信号；状态表征（常需外加记忆／元认知模块） | 反馈下的序列决策；通过奖赏函数刻画学习动机 | 马尔可夫假设与情景记忆缺口；除非显式添加，否则缺乏自我调节与元认知 | 构念效度（奖赏／策略映射）；轨迹对齐（对比学生行动模式）；错误匹配（代价权衡导致的选择偏差）；因果检验（扰动奖赏／成本与消融记忆模块） |
> | **认知架构（符号／混合）** | [[Cognitive Load Theory\|认知负荷]]与工作记忆限制；注意约束；程序性策略；系统性错误规则；反应时特征 | 显式缓冲／模块；产生式规则；激活与衰减参数 | 高透明度；内置容量限制；可追踪的分步机制与策略切换 | 难以[[Scaling Up\|规模化]]；知识工程负担重；领域特定且泛化有限 | 构念效度（参数对比容量／衰减／干扰特征）；轨迹对齐（反应时与学习曲线）；错误匹配（错误规则）；因果检验（消融缓冲／规则） |
> | **大语言模型（Large Language Models, LLMs）／基础模型** | 语言介导的学习；解释；对话；反馈；阅读与推理 | 高维激活；注意力模式；[[Emergence\|涌现]]特征；事后解释线索 | 广泛的[[Language Skills\|语言能力]]；适合检验行为对齐主张的边界 | 机制不透明；行为匹配不等同于过程匹配；非人失败模式；不经微调时，通常不会随学习过程持续改变 | 构念效度（检验解释线索）；轨迹对齐（受限，须测在线／持续学习变体）；错误匹配（定性模式）；因果检验（干预内部状态与反事实输入） |

> [!sub-claim] 3. 结合理论约束与混合架构，才能兼顾广度与可解释性

> [!case] 神经网络：U 形习得曲线、个性化数学困难与注意瓶颈模拟
> - **U 形学习轨迹与表征检查** Rumelhart and McClelland (1985) 的过去时态习得模型不仅复现了儿童初始成功、过度泛化再到恢复的 U 形曲线，还允许研究者直接检视规则与例外在权重中的编码方式。
> - **小规模循环网络与个性化日志拟合** 极小型的循环神经网络可以从连续作答行为中还原出可解释的[[Learning Strategies|认知策略]]（Ji-An et al., 2025）；拟合学生个体练习日志的深度网络，则用来揭示持续性结构化数学错误背后的潜在机制（Strock et al., 2025），多[[AI Agent in Education|智能体]]网络还可以模拟同伴学习与群体规范的形成（Jiang et al., 2026）。
> - **受限注意力与“走神”动态** 标准的 Transformer 注意力机制默认可以同时关注全局信息且没有资源上限；但如果限制层数、减少注意力头，或在负荷加重时加入噪声干扰，模型就会出现类似人类认知超载和走神（Mind Wandering）的表现，例如作答变慢、频繁漏答以及偏离当前任务（Goyal & Bengio, 2020; Lindsay, 2020）。

> [!case] 强化学习与认知架构：动机形式化、策略成本与充分性检验
> - **复合奖赏与“刷系统（Gaming the System）”** 教育强化学习把奖赏函数设为正确率与情感、社会成本（愉悦、挫败、自信或求助[[Sense of Shame|羞耻感]]）的组合。学生利用提示快速过关的刷系统行为，可以解释为模型在追逐不当设定的短期奖励（拿到提示或立刻答对），从而偏离了长期掌握知识的目标（Baker et al., 2008）；智能体在连续失败后才求助的策略，则反映出它对认知代价与收益的权衡（Aleven et al., 2006; Roll et al., 2011）。
> - **[[ACT-R|自适应控制思维-理性架构]]（Adaptive Control of Thought—Rational, [[ACT-R]]）代数解题与理论充分性检验** ACT-R 求解代数题时，会从陈述性记忆中提取公式并执行产生式规则，提取成功率受随时间衰减的激活值控制（Ritter et al., 2007）。如果模型只有加入自我监控规则、提取核查或组块化策略后，才能复现学生的真实作答数据，这就说明原有理论确实缺少这些关键步骤（Laird et al., 2017）。

> [!case] 大语言模型：作为行为参照与非人错误对照
> LLMs 在预测阅读时间（Wilcox et al., 2020）、推理启发式以及分步[[Chain-of-Thought Prompting|思维链提示]]（Wei et al., 2022）任务上，表现出与人类分析推理部分一致的特征，也会因接触人类语料而带有类似的认知偏差（Dasgupta et al., 2024）。但与此同时，LLMs 也会出现流畅编造事实（Ji et al., 2023）、长链推理前后矛盾（Dziri et al., 2023）、依赖词句统计关联而缺乏真正理解，以及没有内在动机与情感等非人类失误。因此，它们更适合用于两类对照：既可以用来模拟复杂的语言教学互动，也能作为参照标准，提醒研究者不要把表面的回答相似误当成相同的心理机制（Frank, 2023）。

---

> [!claim|step] 论证步骤三　内部表征、[[Ablation Study|消融实验]]与人类数据相互印证，才能确认认知机制
> 能看到模型内部参数只是起点；确认某项机制确实起作用，需要依次检验内部是否编码了目标构念、删掉对应组件后行为是否改变，以及结果是否符合真实学生的学习过程。

> [!sub-claim] 1. 机制检验需要结合[[Representation Analysis|表征分析]]、消融实验与人类学习轨迹对照

> [!figure]- 图3：使用人类可比任务与学习者数据对 AI 认知模型进行机制评估
> ![](https://img.mylikemie.icu/sources/Wang_2026_EPR/figures/Wang_2026_EPR_Fig3_Mechanistic_Evaluation_Pipeline.jpg)
>
> *Mechanistic evaluation pipeline: aligning learning trajectories and error signatures with human data, analyzing internal representations, and conducting causal ablation and counterfactual tests.*

> [!proc] 跨模型类型的三步机制检验流程
> 1. **检查内部表征** 运用[[Representation Analysis|表征分析]]（如隐层激活降维、聚类、探针或符号激活轨迹）检查理论构念是否真实编码在模型内部，揭示高准确率掩盖下的机制错位。
> 2. **开展因果干预** 通过[[Ablation Study|消融实验]]（例如关闭部分注意力头、移除产生式规则或元认知监控模块）以及对比反事实输入，检验某一组件是否真的导致了特定学习行为，排除表面统计捷径。
> 3. **对照人类轨迹与错误** 在同等任务上比对模型与人类的平台期、策略突变、反应时分布以及典型迷思错误。只有当这三步证据彼此一致，且据此设计的教学干预在真实课堂有效时，模型才具有解释力。

> [!case] 机制检验流程典型诊断案例：错配识别、捷径排查与[[Self Explanation|自我解释]]消融
> - **深度知识追踪（Deep Knowledge Tracing, DKT）的技能混同诊断** Piech et al. (2015) 的 DKT 模型在作答预测上准确率很高，但表征分析显示其隐层状态未能区分具体学科技能，说明它只捕捉了总体熟练度，而没有分清教育理论所假设的具体技能（Diedrichsen & Kriegeskorte, 2017）。相反，如果算术模型内部形成了按概念类别聚集的表征结构，就能解释为什么练习一部分题目会迁移到相关题目上。
> - **物理文字题的概念线索与表面捷径** 归因分析可以检验模型解题究竟依靠力与守恒关系等物理概念，还是利用文本表面的统计线索（Geirhos et al., 2020）；错误对照则检查模型是否和学生一样会混淆速度与加速度（Hestenes et al., 1992）。
> - **自我解释机制消融** 研究者构建了包含显式自我解释步骤的模型，以及不含该步骤的对照模型。如果只有前者能够复现人类的[[Learning Gain|学习增益]]与迁移效果，就说明自我解释机制确实起了作用；如果两者表现相近，就需要修改模型中的操作方式，或重新界定理论的适用条件（Aleven & Koedinger, 2002; Chi et al., 1994）。
> - **案例二：数学焦虑的机制验证** 表征分析用来确认焦虑信号是否真正编码在模型内部；消融实验删掉该信号后，看对应的错误轨迹是否随之消失；最后在真实课堂中给学生提供模型推演出的减负支架，检验教学效果，完成从理论假设到课堂应用的双向验证。

---

> [!claim|step] 论证步骤四　认知建模在校园落地前，需防范五类方法陷阱并落实伦理要求
> 即使模型通过机制验证，仍可能受限于欠识别、空标签与生态失真等问题；一旦涉及学生情绪与动机评估，在学校应用时必须确立明确的数据与伦理边界。

> [!sub-claim] 1. 只拟合平均水平或依赖数据捷径，会导致五类建模失效

> [!challenges] 认知模型面临的五类典型失效条件
> 1. **欠识别（Underidentification）** 多种内部结构完全不同的模型都能同样拟合同一组外显行为数据，单靠行为拟合无法确定哪种内部机制是真的。
> 2. **事后解释（Post-hoc Interpretation）** 模型训练完成后，才从高维激活模式中挑选与行为相关的信号，再反过来套用心理学解释，容易陷入牵强附会。
> 3. **数据污染** 基准测试题或标准答案已经混入预训练语料，导致高分掩盖了模型并不具备真正推理能力的事实。
> 4. **构念漂移与空标签（Construct Slippage）** 把根本没有容量上限、遗忘衰减或负荷反应的模块直接叫做工作记忆或认知负荷，其实内部变量只反映题目总体难度。
> 5. **生态失真** 模型在数百万条无噪声样本和完全一致的反馈中学到了人类不可能掌握的策略，却没有接受[[Spaced Practice|间隔效应]]、干扰效应和真实迷思分布的检验。

> [!warrant] 个人化建模与遗漏变量偏误的纠偏要求
> 只建一个平均学习者模型，会掩盖不同学生群体之间的[[Heterogeneity|异质性]]，甚至放大教育不公（Rose, 2016; Wang & Cheng, 2024）。如果模型没有考虑语言门槛或文化熟悉度等因素，就可能把外部条件限制误判成学生能力不足（遗漏变量偏误）。因此，模型应当加入容量、先验知识、焦虑敏感度与语言条件等可解释的个体差异参数，并用独立的外部测评来交叉核对。

> [!sub-claim] 2. 涉及情绪与动机的模型进入学校，必须保障师生知情与覆核权

> [!feature] 未成年人与学校情境的五项伦理要求
> - **数据最小化** 仅收集特定建模问题所必需的学习者数据，避免默认全量留存敏感个人记录。
> - **自主退出机制** 确保学生或监护人在拒绝纳入认知建模时仍能正常获得同等教学资源。
> - **研究与部署隔离** 严格区分探索性认知模型与真实教育技术决策系统，防止未经充分验证的研究模型被悄悄用于评价学生。
> - **人类监督与覆核** 凡是影响学生学习安排的模型判断（如诊断迷思概念或分配练习），都必须向教师说明依据（例如指出具体的典型错误模式），并允许教师随时修改或否决。
> - **跨群体公平性验证** 在部署前检验模型在不同背景学生群体中的误差分布，防止平均表现掩盖针对特定人群的系统性失灵。

> [!sub-claim] 3. [[Cumulative Innovation|后续研究]]需要补齐元认知、多模态与共享基准等六个方向

> [!pathways] 教育 AI 认知建模的六个后续方向
> - **强化 AI 学习者的元认知监控** 为模型加入明确的信心评估和自我监控模块（例如神经网络的置信度输出或 RL 元级策略），用来检验何时求助、何时切换策略以及如何安排复习时间。
> - **区分内置认知限制与资源压力涌现** 在同一任务上，对比固定写死容量上限的模型与只施加记忆、计算或时间代价的模型，分辨哪些人类认知限制源自固定结构，哪些源于资源紧张下的权宜适应。
> - **检验结构化表征对迁移与泛化的作用** 对比强制采用结构化表征的模型（如混合神经符号系统、模块化网络）与无约束端到端模型，看它们在近迁移和远迁移任务上的表现有何不同。
> - **拓展至多模态与具身学习情境** 让模型在仿真环境中能够操作图表、手势和空间物体，用以检验[[Cognitive Offloading|认知卸载]]假设，并更贴近真实课堂情境。
> - **基于个体差异的可验证参数化** 围绕有稳定外部测量指标的个体差异维度进行参数设定，在避免拟合随机噪声的前提下，模拟不同教学干预方案可能带来的变化。
> - **建立面向典型学习现象的公共评测基准** 设计涵盖遗忘曲线、间隔与交叉[[Order Effects|练习效应]]、双任务干扰、典型迷思、策略转变与迁移梯度的公共评测集，用现象覆盖面而不只是单一准确率来评判模型。

---

## 主要发现

> [!finding-cards] 核心发现
> 1. **确立八项准入标准** AI 能否作为教育心理学认知模型，取决于它是否满足理论基础、[[Construct Validity|构念效度]]、机制透明度、轨迹对齐、错误匹配、因果干预、[[Ecological Validity|生态效度]]与教学有用性这八项标准，单靠高预测准确率远远不够。
> 2. **明确四类模型各自长短** 神经网络擅长拟合学习曲线，[[Reinforcement Learning|强化学习]]适合刻画反馈决策与动机奖赏，认知架构具备内置容量限制与高透明度，大语言模型拓展了语言互动任务；结合理论约束与混合架构是提高解释力的主要途径。
> 3. **建立三步机制检验流程** 结合[[Representation Analysis|表征分析]]、[[Ablation Study|消融实验]]与[[Counterfactual|反事实]]检验的三步流程，能够排查模型是否依靠正确机制获得高分，区分真实心理机制与表面统计捷径。
> 4. **提出六个后续研究方向** 未来需要推进 AI 学习者的[[Metacognition|元认知监控]]、资源代价与内置限制对比、结构化表征的迁移作用、多模态交互情境、个体差异参数化验证，以及覆盖典型学习现象的公共评测基准。

---

## 关键引用

> [!citation-card] 认知模型与教育中 AI 的本质区分
> 作为认知模型的 AI 把算法当作可运行、可检查且能做实验操纵的认知过程代理。在实际做法上，教育中的 AI 主要关注用技术辅助教学并看教学效果；而作为认知模型的 AI 则把模型拟合到人类行为上，再深入拆解其内部加工过程，以理解人类是怎么学习的。
>
> *Unlike the broader "AI in Education" agenda... this [[Paradigm|paradigm]] treats AI as a theoretical instrument: algorithms become explicit proxies for cognitive processes that can be implemented, inspected, and experimentally manipulated. Operationally, the two enterprises differ in their target.*

> [!citation-card] [[Construct Validity|构念效度]]与“空标签”陷阱
> 把模型组件和心理[[Construct|构念]]对应起来，只能当作一项有待检验的科学假设，不能随手贴标签。常见的错误是贴“空标签”，也就是把[[Working Memory|工作记忆]]、注意或[[Metacognition|元认知]]等名称安在模型部件上，却没有证明这些部件真的具备相应构念的功能特征。
>
> *Any link between a model component and a psychological construct should be treated as a claim to be tested, not a convenient label. A common pitfall is the use of "empty labels," where terms like working memory, attention, or metacognition are attached to model parts without demonstrating that those parts actually realize the construct's functional signature.*

> [!citation-card] 模型类别本身不单独决定解释价值
> 真正决定模型解释价值的，是它如何受到理论约束、怎样接受检验，以及如何与人类学习数据联系起来，这远比它名义上属于哪一类算法重要。只要对神经网络施加明确约束（如加入容量上限或记忆瓶颈），它就能更接近真实的认知构念；混合神经符号系统也能把数据学习的灵活性和显式结构的透明度结合起来。
>
> *What ultimately determines a model's explanatory value is therefore not its nominal family but how it is theoretically constrained, tested, and linked to human learning data.*

---

## 自述局限

> [!warning] 自述局限
> - 这里提出的是框架与方法论探讨，没有依托新的实证数据集或独立实验结果（数学焦虑与[[Problem Solving|问题解决]]仅作说明案例），八项效度标准与跨模型检验流程的实际效果还有待后续实证研究和公共评测验证。
> - 目前的 AI（尤其是大语言模型）大多依赖大规模静态预训练，缺少人类在有限样本和含噪声反馈下的持续学习过程，在情感、动机与自我调节等[[Construct|构念]]上也还没有形成稳定的机制表征。
> - 认知建模中仍然存在多解难分（欠识别）的问题。即使做了[[Representation Analysis|表征分析]]和[[Ablation Study|消融实验]]，如果缺少神经影像或眼动、出声思维、反应时等精细过程数据的外部印证，单个计算模型还是可能对应多种相互竞争的心理学解释。

---

## 来源

- [[sources/Wang_2026_EPR/Wang_2026_EPR|Wang_2026_EPR]]
