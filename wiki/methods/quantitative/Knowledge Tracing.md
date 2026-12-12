---
title: Knowledge Tracing
aliases:
  - 知识追踪
  - 深度知识追踪
  - Deep Knowledge Tracing
  - DKT
summary: "根据学生历史作答序列动态估计其知识掌握状态并预测后续作答表现的计算方法；随研究目标不同，既可用作纯预测与练习排程工具，也可在满足构念映射与因果验证条件时充当认知模型。"
type: method
method_type: quantitative
method_family: "quantitative"
method_related_count: 0
method_related_level: 0
method_related_stars: "☆"
method_related_color: "#dcfce7"
cssclasses:
  - method-manual
tags:
  - method/quantitative
  - method/computational
  - theme/cognitive-modeling
  - theme/learning-analytics
related_concepts: []
related_theories: []
related_methods: []
related_instruments: []
related_persons: []
related_facts: []
related_arguments: []
confidence: high
status: active
created: 2026-12-12
updated: 2026-12-12
---

---

> [!def] Knowledge Tracing
> **知识追踪（Knowledge Tracing）** 指根据学习者在交互式练习或智能辅导系统中的历史作答序列，动态追踪其潜藏知识掌握状态并预测下一题作答表现的计算建模方法。在教育技术与认知建模中，该方法依据研究目的呈现两种截然不同的功能定位：作为预测工具时仅追求高预测准确率与练习排程效率；作为[[AI as Cognitive Models|认知模型]]时则要求模型内部状态映射至特定技能、迷思概念或记忆动态并接受因果检验。[[Argument_Wang_2026_EPR|(Wang et al., 2026)]]

> [!method-scope] 方法范围
> - **研究对象** 学生在练习平台或智能辅导系统中的序列化作答正误、题项技能标签及练习时间间隔记录。
> - **问题类型** 作答准确率预测、个性化练习排程以及潜在技能掌握状态诊断。
> - **分析单位** 单个学习者的逐题交互时间步与跨试次练习轨迹。
> - **输出形式** 下一题答对概率预测值、潜藏技能掌握向量或全局熟练度估计。

> [!citation-card] 知识追踪在预测工具与认知模型之间的角色边界
> 同一套知识追踪系统可以在两种角色之间转换：当它仅用于预测下一次作答或安排练习进度时，属于预测工具；只有当其内部状态被要求映射至理论上明确界定的技能、迷思概念或记忆动态，并因果性地支撑这些构念且经受学习者数据检验时，它才开始作为认知模型发挥作用。[[Argument_Wang_2026_EPR|(Wang et al., 2026, p. 3)]]
>
> *A knowledge-tracing model functions as a predictive tool when it is used only to forecast the next response or to schedule practice, but it begins to function as a cognitive model when its internal states are required to map onto, and to causally support, theoretically specified skills, misconceptions, or memory dynamics that are then tested against learner data.*

---

> [!method-position] [[Epistemology|认识论]]与方法定位
> - **知识观** 贝叶斯等经典知识追踪假设技能状态可分解为独立掌握概率；基于神经网络的深度知识追踪（Deep Knowledge Tracing, DKT）则通过高维隐层状态拟合序列依赖关系。
> - **研究者判断** 决定采用显式技能映射架构还是端到端隐层网络，并确定是否以[[Construct Validity|构念效度]]标准审查隐层状态。
> - **有效性标准** 工程应用侧重下一题预测准确率；认知建模侧重隐层表征是否区分独立技能、支持教学可解释诊断以及是否避免将一切压缩为单一熟练度轴。
> - **不声称回答的问题** 单纯的高作答预测准确率不能证明模型内部真实表征了人类学习者的多维技能结构或迷思成因。

> [!method-stack] 方法层级
> - **上位方法** 学习分析（Learning Analytics）与学生认知建模。
> - **典型变体** 经典贝叶斯知识追踪（Corbett & Anderson, 1994）与基于循环神经网络的深度知识追踪（Piech et al., 2015）。
> - **后置诊断** 需配合[[Representation Analysis|表征分析]]检验隐层状态是否真正分离了不同学科技能。

---

> [!proc] 通用程序
> 1. 收集学习者在序列练习任务中的作答正误、题项标识及技能映射日志。
> 2. 拟合知识追踪模型，逐时间步更新对学习者内部状态或下一题成功率的估计。
> 3. 若用于认知解释，进一步运用[[Representation Analysis|表征分析]]探测内部状态是否对应于独立技能或迷思概念。
> 4. 检验基于内部状态诊断生成的教学干预（如针对特定迷思的反馈）是否在真实学生身上产生预期效果。

> [!method-stack] 数据与变量
> - **数据结构** 纵向序列化交互日志数据。
> - **样本与单位** 学生个体作答序列与题目技能标签。
> - **变量或测量** 逐题正误序列、练习次数及模型内部状态激活向量。

---

> [!case] 深度知识追踪的理论错配诊断
> Piech et al. (2015) 提出的 DKT 模型在预测学生后续作答上取得了很高的准确率，但通过[[Representation Analysis|表征分析]]检视其隐层状态后发现，模型内部并未清楚区分不同的具体学科技能（Diedrichsen & Kriegeskorte, 2017）。这一结果揭示出，该模型的高预测表现主要源于捕捉了学习者的总体熟练度，却未能表征教育理论预设的结构化技能状态，提示研究者不能把预测成功直接等同于理论验证。[[Argument_Wang_2026_EPR|(Wang et al., 2026)]]

---

> [!method-fit] 适用判断
> - **适合使用** 需要基于大规模练习日志预测学生即时表现、优化题项推荐顺序，或配合表征检验探索学习轨迹差异的研究。
> - **谨慎使用** 未经隐层表征验证便将深度知识追踪模型输出直接作为独立技能掌握度或迷思诊断依据。[[Argument_Wang_2026_EPR|(Wang et al., 2026)]]
> - **不适合使用** 缺乏对内部状态因果检验却声称已揭示人类学习机制的场景。

---

> [!method-limits] 方法局限
> - **技能混同（压缩为单一指标）** 无约束的深度模型倾向于把多维能力压缩为单一总体熟练度指标，掩盖了教学诊断所需的具体技能与迷思状态。
> - **表面捷径风险** 模型可能利用题序或作答频率等表面统计规律获得高预测分，而未真实建模记忆衰减或概念迁移。
> - **补救方式** 引入显式技能变量、容量约束及[[Representation Analysis|表征分析]]与反事实检验。[[Argument_Wang_2026_EPR|(Wang et al., 2026)]]

---

> [!entry-map] 相关理论与方法
>
> | 条目 | 类型 | 关系 |
> |:-----|:-----|:-----|
> | [[AI as Cognitive Models]] | 概念 | 知识追踪在预测工具与认知模型之间的转化是该范式的核心例证。 |
> | [[Representation Analysis]] | 方法 | 用于诊断深度知识追踪高准确率下是否隐藏技能混同的理论错配。 |
> | [[ACT-R]] | 理论 | 与无约束深度网络形成对照，提供显式陈述性与程序性技能分离的经典参照。 |

---

> [!evidence-grid-a] 相关研究索引
> - [[Argument_Wang_2026_EPR|Wang et al. (2026)]] — 以知识追踪为例界定预测工具与认知模型的边界，并引述 DKT 表征错配案例说明构念效度检验的必要性。
