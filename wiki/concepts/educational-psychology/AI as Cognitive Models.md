---
title: AI as Cognitive Models
aliases:
  - 作为认知模型的人工智能
  - 人工智能认知模型
  - 虚拟学习者
  - Virtual Learner
  - Computational Cognitive Modeling
summary: "将人工智能系统视为受认知理论约束的可运行计算代理（虚拟学习者或受限数字孪生），通过八项效度标准与三层机制评估检验人类学习过程，实现从工程预测工具向可证伪理论载体的转化。"
type: concept
domain: "educational-psychology"
related_count: 23
related_level: 2
related_stars: "⭐⭐"
related_color: "#99f6e4"
tags:
  - concept
  - cognitive-modeling
  - artificial-intelligence
  - educational-psychology
  - computational-modeling
related_concepts:
  - "[[Generative Artificial Intelligence]]"
  - "[[Verbal Theory]]"
  - "[[Paradigm]]"
  - "[[Necessary and Sufficient Conditions]]"
  - "[[Learning Analytics]]"
  - "[[Construct Validity]]"
  - "[[Variable]]"
  - "[[Working Memory]]"
  - "[[Construct]]"
  - "[[Counterfactual]]"
  - "[[Ecological Validity]]"
  - "[[Problem Solving]]"
  - "[[Operationalization]]"
  - "[[Falsification]]"
  - "[[AI Agent in Education]]"
  - "[[Human Cognitive Architecture]]"
  - "[[Metacognition]]"
related_theories: []
related_methods:
  - "[[Pilot Testing]]"
  - "[[Matching]]"
  - "[[Ablation Study]]"
  - "[[Reinforcement Learning]]"
  - "[[Representation Analysis]]"
related_instruments: []
related_persons: []
related_facts: []
related_arguments:
  - "[[Argument_Wang_2026_EPR]]"
confidence: high
status: active
created: 2026-12-12
updated: 2026-12-12
---

---

> [!def] AI as Cognitive Models
> **作为认知模型的人工智能（AI as Cognitive Models）** 指将人工智能（[[Generative Artificial Intelligence|Artificial Intelligence]], AI）系统作为受理论约束的可运行计算代理，用以实例化关于人类认知与学习过程的理论假设，并通过检验模型内部状态、学习轨迹与错误模式是否与人类学习者相契合来解释学习如何发生及为何发生。
>
> 在教育心理学中，这类系统常被称为**虚拟学习者（Virtual Learner）** 或受限意义上的**数字孪生（Digital Twin）**，即在特定条件下追踪人类学习者行为的可运行替代模型，其认知模型地位必须通过严格的效度标准来确立，而不能仅凭预测准确率加以假定。[[Argument_Wang_2026_EPR|(Wang et al., 2026)]]

> [!concept-lens|notitle] 概念透镜
> - **含义** 将算法视为心理学理论的“可执行实例化（Executable Theory）”，通过约束模型架构、记忆容量与学习规则来表征学习者的内部认知机制。
> - **用途** 弥补自然语言[[Verbal Theory|言语理论]]在机制细节上的不足，支持在计算机上开展伦理或现实条件下难以实施的因果干[[Pilot Testing|预实验]]，并生成可指导课堂教学干预的机制性预测。
> - **边界** 该[[Paradigm|范式]]旨在抽象并检验理论假设，并不等同于字面意义上复制人类大脑或个体内部意识状态；高预测准确率只是[[Necessary and Sufficient Conditions|必要条件]]，不能单独证明模型具有认知解释力。

> [!citation-card|notitle] 理论工具与受限数字孪生定位
> 作为认知模型的 AI 将算法确立为可实现、可检查且可进行实验操纵的认知过程显性代理。在受限意义上，“数字孪生”指受理论约束的计算代理，即在特定条件下旨在追踪学习者行为的可运行替代体，而不主张对个体内部认知状态作字面意义上的复刻；任何此类代理的认知地位都必须通过效度标准来赢得，不能仅凭标签加以假定。[[Argument_Wang_2026_EPR|(Wang et al., 2026, p. 3)]]
>
> *This paradigm treats AI as a theoretical instrument: algorithms become explicit proxies for cognitive processes that can be implemented, inspected, and experimentally manipulated... We use "digital twin" here in a deliberately restricted sense: a theory-constrained computational proxy, that is, a runnable stand-in whose behaviour is intended to track that of a learner under specified conditions, rather than a literal replica of an individual's internal cognitive states.*

> [!boundary]- 概念边界
> - 区别于 **教育中的人工智能（AI in Education, AIED）** — AIED 侧重于将 AI 应用于辅导系统或预测分析以优化教学结果，以工程效能与预测精度为主要判准；作为认知模型的 AI 则以揭示人类学习机制为目标，要求内部过程与认知理论相对应。
> - 区别于 **纯行为模拟器（Behavioral Simulator）** — 模型可以在回答准确率或辍学预测上高度准确，但若依赖虚假捷径或不可解释的参数空间，则只属于预测工具，尚不构成认知模型。

---

> [!contrast-table|notitle] 概念辨析
> | 维度 | 作为认知模型的 AI（AI as Cognitive Models） | 教育中的人工智能（AI in Education, AIED） |
> |---|---|---|
> | 核心定位 | 作为心理学与学习科学理论的可运行检验工具 | 作为支持教学实践与[[Learning Analytics\|学习分析]]的工程应用系统 |
> | 评价标准 | 机制透明度、[[Construct Validity\|构念效度]]、学习轨迹与错误特征契合度 | 预测准确率、教学成效或系统交互效率 |
> | 内部状态要求 | 内部[[Variable\|变量]]须映射至技能、迷思概念或记忆动态并具因果作用 | 允许黑箱优化，只要外部输出或推荐准确即可 |
> | 典型角色示例 | 受限知识追踪模型用于检验[[Working Memory\|工作记忆]]与焦虑机制 | 知识追踪模型仅用于预测下一题正误或排程练习 |

---

> [!feature] 确立认知模型地位的八项效度标准
> - **理论基础（Theoretical Grounding）** 模型架构、容量限制与学习规则须源于明确的心理学或学习科学理论，而非纯粹的数据拟合。
> - **[[Construct Validity|构念效度]]（[[Construct]] Validity）** 模型内部变量必须表现出目标心理构念的典型功能特征（如工作记忆的容量限制、衰减与干扰），避免贴附“空标签（Empty Labels）”。
> - **机制透明度（Mechanistic Transparency）** 研究者能够检查权重、激活模式、记忆缓冲或产生式规则，并将其翻译为可检验的心理学变量。
> - **学习轨迹对齐（Alignment with Human Learning Trajectories）** 模型在练习过程中呈现的阶段性变化（如平台期、策略突变、U 形发展曲线或反应时分布）须与人类学习者相符。
> - **错误特征匹配（Error-Signature [[Matching]]）** 评估不仅看总体错误率，还须考察模型是否产生与人类相似的系统性错误与迷思概念（如混淆速度与加速度）。
> - **因果干预检验（Causal-Intervention Tests）** 通过[[Ablation Study|消融实验]]或[[Counterfactual|反事实]]输入编辑内部组件，证实特定机制在产生学习行为中的因果必要性。
> - **[[Ecological Validity|生态效度]]（Ecological Validity）** 模型的训练条件应贴近人类真实学习环境（有限暴露量、含噪反馈、多样化题型），避免依赖海量无噪样本习得人类无法获得的策略。
> - **教学有用性（Instructional Usefulness）** 模型生成的机制性预测（如特定阶段的认知负荷减负支架）必须在真实学习者身上产生预期教学增益。[[Argument_Wang_2026_EPR|(Wang et al., 2026)]]

---

> [!case] 数学焦虑与多步[[Problem Solving|问题解决]]：从构念[[Operationalization|操作化]]到教学检验
> 在检验“数学焦虑削弱解题表现”的理论假设时，认知模型需将焦虑操作化为显性内部机制（例如在多步计算过程中窄化注意力或抢占[[Working Memory|工作记忆]]资源的焦虑信号），并以难度与时间压力递增时的错误轨迹及典型迷思错误作为人类基准。若模型虽复现了总准确率差距，内部却依赖与注意或工作记忆无关的表征，则被[[Falsification|证伪]]；反之，当表征探测证实焦虑信号编码、消融该信号后错误特征消失，且模型预测的认知减负支架在真实学生课堂试验中产生预期增益时，该模型方具备认知解释力。[[Argument_Wang_2026_EPR|(Wang et al., 2026)]]

> [!case] 知识追踪模型的角色转换：从预测工具到认知模型
> 同一套知识追踪系统可在两种角色之间转换：当模型仅用于预测学生下一题的作答正误或安排练习顺序时，它属于预测工具；只有当研究要求其隐层状态映射至特定学科技能、迷思概念或记忆衰减动态，并通过人类过程数据检验其因果角色时，该系统才转化为解释性的认知模型。[[Argument_Wang_2026_EPR|(Wang et al., 2026)]]

---

> [!concept-proposition] 命题一｜高预测准确率不足以赋予人工智能系统认知模型地位
> **预测与解释的方法论分离** 当代深度学习与大语言模型往往能够凭借海量参数拟合学生作答数据，但行为结果相似并不等同于内在认知过程等价。

> [!challenges] 认知模型面临的五类典型失效条件
> 1. **欠识别（Underidentification）** 多种内部机制截然不同的模型均可同等地拟合同一行为数据。
> 2. **事后解释（Post-hoc Interpretation）** 在模型拟合完成后才从高维状态中强行读入心理学机制。
> 3. **数据污染（Data Contamination）** 基准测评题目或其答案进入训练语料，造成伪高分。
> 4. **构念漂移（Construct Slippage）** 内部变量被贴上与其实际追踪功能（如仅追踪全局难度）不符的心理标签。
> 5. **生态失真（Ecological Invalidity）** 训练环境严重偏离人类有限暴露与含噪反馈的真实学习条件。[[Argument_Wang_2026_EPR|(Wang et al., 2026)]]

---

> [!dev-timeline] 概念演变
> - **1950s–1990s — 早期可执行理论与符号架构** 通用问题求解器（General Problem Solver, GPS）、认知架构如 ACT-R 与 Soar，以及 Rumelhart and McClelland (1985) 的早期联结主义过去时态习得网络，确立了通过可运行程序检验认知假设的传统。
> - **2010s–2020s — 现代学习型 AI 的规模扩展** 深度神经网络、[[Reinforcement Learning|强化学习]][[AI Agent in Education|智能体]]与大语言模型（Large Language Models, LLMs）使模型能够从自然语言与多模态交互中学习并实现跨任务迁移，同时加剧了黑箱不透明性与捷径学习风险。
> - **2026 — 教育心理学八项效度标准整合** [[Argument_Wang_2026_EPR|Wang et al. (2026)]] 系统提出将 AI 认知模型从单纯的工程预测工具界定为受八项效度标准约束的理论工具，并构建跨模型家族的机制评估管线。

---

> [!warning|limits] 适用局限与伦理边界
> - 当认知模型纳入动机、情感与投入度等敏感构念时，若直接将探索性研究模型部署为学校决策系统，可能引发隐私泄露、自动化标签化与赤字叙事风险。在基础教育场景中，须坚持数据最小化、有意义的选择退出机制、研究模型与教学部署系统的严格隔离、人类教师的最终覆核权以及跨群体公平性验证。[[Argument_Wang_2026_EPR|(Wang et al., 2026)]]

---

> [!entry-map] 条目关联
>
> | 条目 | 类型 | 关系 |
> |:-----|:-----|:-----|
> | [[Verbal Theory]] | 概念 | 传统言语理论缺乏动态与因果机制细节，是推动 AI 认知模型兴起的直接理论动因。 |
> | [[Construct Validity]] | 概念 | 检验模型内部变量是否真实实现目标心理构念的功能特征，防止“空标签”误用。 |
> | [[Ecological Validity]] | 概念 | 约束模型训练环境贴近人类学习者真实接触的有限样本与含噪反馈。 |
> | [[Human Cognitive Architecture]] | 概念 | 早期符号与混合认知架构所依托的记忆容量与加工瓶颈设计基础。 |
> | [[Working Memory]] | 概念 | 教育认知建模中检验模型是否具备容量限制与负荷敏感性的核心构念。 |
> | [[Metacognition]] | 概念 | 自我监控与不确定性评估机制，当前多数标准神经网络与强化学习模型仍需显式补强此维度。 |
> | [[Representation Analysis]] | 方法 | 通过探测隐层激活与嵌入空间几何结构检验模型内部表征的构念对齐度。 |
> | [[Ablation Study]] | 方法 | 通过禁用或扰动模型内部组件验证特定机制在学习行为中的因果作用。 |
> | [[Reinforcement Learning]] | 方法 | 将学习形式化为反馈驱动的序列决策与奖励优化过程的重要建模家族。 |

---

> [!evidence-grid-a|notitle] 相关研究索引
> - [[Argument_Wang_2026_EPR|Wang et al. (2026)]] — 系统提出 AI 作为教育心理学认知模型的八项效度标准，比较四大模型家族的设计权衡，并构建跨模型机制评估框架。
