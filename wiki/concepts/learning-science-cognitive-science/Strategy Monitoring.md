---
title: Strategy Monitoring
aliases:
  - 策略监控
summary: "学习者在深层学习习得阶段持续追踪当前所用学习策略是否有效，并据此决定维持、调整或切换策略的元认知调节活动；Hattie and Donoghue (2016) 在深层习得阶段测得效应量为 d = 0.71，Visible Learning MetaX 汇总 2 项元分析测得 d = 0.54。"
type: concept
domain: "learning-science-cognitive-science"
related_count: 12
related_level: 1
related_stars: "⭐"
related_color: "#bfdbfe"
tags:
  - metax
  - learning-strategies
  - metacognition
  - self-regulated-learning
related_concepts:
  - "[[Learning Strategies]]"
  - "[[Problem Solving]]"
  - "[[Metacognition]]"
  - "[[Surface and Deep Learning]]"
  - "[[Self-Regulated Learning]]"
  - "[[Planning and Prediction]]"
  - "[[Success Criteria]]"
related_theories: []
related_methods:
  - "[[Meta-analysis]]"
  - "[[Meta-meta-analysis]]"
  - "[[Effect Size]]"
related_instruments: []
related_persons: []
related_facts:
  - "[[Visible Learning Meta-X]]"
related_arguments:
  - "[[Argument_Hattie_2016_npjSL]]"
confidence: medium
status: active
created: 2026-10-22
updated: 2026-12-17
---

---

> [!def] Strategy Monitoring
> **策略监控（Strategy Monitoring）** 指学习者在执行学习任务的过程中，持续核查当前所采用[[Learning Strategies|学习策略]]是否真正促进理解与[[Problem Solving|问题解决]]，并在发现策略失效时及时做出修正或替换的[[Metacognition|元认知]]控制活动。在[[Argument_Hattie_2016_npjSL|Hattie and Donoghue (2016)]]提出的学习策略模型中，策略监控归属于“[[Surface and Deep Learning|深层学习]]习得”阶段（$d = 0.71$），是[[Self-Regulated Learning|自我调节学习]]者能够“在不知所措时知道该做什么”的关键机制。

> [!concept-lens|notitle] 概念透镜
> - **含义** 在学习进程中对策略适配性与理解进展实施实时诊断和动态切换。
> - **用途** 防止学习者在低效策略上持续空转，及时从既有策略库中调取替代方案。
> - **边界** 区别于任务开始前的[[Planning and Prediction|计划与预测]]，策略监控聚焦任务进行中的在线核查与控制；同时，有效监控的前提是学习者手头拥有多种可替换的备选策略。

> [!boundary]- 概念边界
> - 不等于 **[[Planning and Prediction|计划与预测]]（Planning and Prediction）** — 计划与预测发生在预学习阶段，负责设定路线；策略监控发生在深层习得阶段，负责在执行中检验路线是否奏效。
> - 不等于 **自我监控（Self-Monitoring）** — 自我监控范围更广，涵盖对注意力、时间与情绪的追踪（Hattie & Donoghue, 2016 表 10 测得 $d = 0.45$）；策略监控专门针对学习策略本身的有效性评估与切换。

---

> [!contrast-table|notitle] 概念辨析
> | 维度 | 策略监控（Strategy Monitoring） | 计划与预测（Planning and Prediction） | 元认知策略（Metacognition） |
> |---|---|---|---|
> | **所属阶段** | 深层学习习得阶段 | 预学习（了解[[Success Criteria\|成功标准]]）阶段 | 深层学习习得阶段 |
> | **核心功能** | 核查当前策略有效性并触发切换 | 预估难度并编排初始策略路径 | 统筹规划、监控与评估认知过程 |
> | **[[Argument_Hattie_2016_npjSL\|Hattie and Donoghue (2016)]] $d$** | $d = 0.71$ | $d = 0.76$ | $d = 0.61$ |

---

> [!feature] 核心要素
> - **理解校准与误差觉察** 学习者对照[[Success Criteria|成功标准]]检验自身当前理解状态，识别表面流畅背后的理解缺口。
> - **多策略库中的动态切换** [[Argument_Hattie_2016_npjSL|Hattie and Donoghue (2016)]] 指出，自我调节学习者“如同成为自己的老师”，当现行策略无效时能够迅速从策略库中切换替代策略。
> - **监控与控制的协同** Donker et al. (2014) 将监控与控制合并考察时测得较高效应（$d = 0.71$），说明仅有觉察而无后续行为调整，难以充分释放监控效益。

> [!logic-map]- 策略监控在深层习得中的动态调节机制
> ```mermaid
> flowchart LR
>     A["执行当前学习策略"] --> B["对照成功标准核查理解进展<br>（策略监控）"]
>     B -->|有效| C["继续深化概念关联"]
>     B -->|受阻或失效| D["从策略库切换替代策略<br>（如精细加工 · 自我解释 · 求助）"]
>     D --> C
> ```

---

> [!concept-proposition] 命题一｜策略监控在深层习得阶段具有显著加速效应
> **跨[[Meta-analysis|元分析]]综合证据** 汇总[[Meta-meta-analysis|二阶元分析]]与 MetaX 数据，说明策略监控的效应水平与口径差异。
>
> > [!claim] [[Argument_Hattie_2016_npjSL|Hattie and Donoghue (2016)]] 与 [[Visible Learning Meta-X]]
> > **深层习得阶段的高效监控** [[Argument_Hattie_2016_npjSL|Hattie and Donoghue (2016)]]在“深层学习习得”阶段（表 9）汇总 1 项元分析（81 项研究、81 个[[Effect Size|效应量]]），测得策略监控平均效应量为 $d = 0.71$；[[Visible Learning Meta-X]] 综合 Donker et al. (2014, $d = 0.71$) 与 Lavery (2008b, $d = 0.45$) 共 2 项元分析（235 项研究、235 个效应量），测得加权平均效应量为 $d = 0.54$（稳健度 `●●●○○`）。

---

> [!warning|limits] 适用局限
> 策略监控依赖于学习者对[[Success Criteria|成功标准]]的清晰把握以及丰富的备选策略储备；如果学生只掌握单一低效方法，即使意识到当前理解受阻，也缺乏可切换的有效替代策略。

---

> [!entry-map] 条目关联
>
> | 条目 | 类型 | 关系 |
> |:-----|:-----|:-----|
> | [[Metacognition]] | 概念 | 上位概念，策略监控是元认知在线调节的核心环节。 |
> | [[Learning Strategies]] | 概念 | 策略监控的作用对象，决定策略的保留与切换。 |
> | [[Surface and Deep Learning]] | 概念 | 策略监控位于深层习得阶段，保障深层概念建构不偏离目标。 |
> | [[Planning and Prediction]] | 概念 | 预学习阶段的前瞻规划，与执行中的策略监控前后衔接。 |

> [!metax-divider]

> [!metax] [策略监控 · Strategy monitoring](https://www.visiblelearningmetax.com/influences/view/strategy_monitoring)
> 学生学习策略 › 元认知／自我调节学习
>
> | rate | ma | k | n | m | d | du | rob |
> | --- | --- | --- | --- | --- | --- | --- | --- |
> | ★★★☆ 加速 | 2 | 235 | 0 | 235 | 0.54 | 0.58 | ●●●○○ |
>
> > [!metax-ma]- 2 项
> > | ref | var | k | n | m | d | e |
> > | --- | --- | --- | --- | --- | --- | --- |
> > | Donker et al. (2014) | Monitoring & control | 81 | NA | 81 | 0.71 |  |
> > | Lavery (2008b) | Self monitoring | 154 | NA | 154 | 0.45 |  |

---

> [!evidence-grid-a|notitle] 相关研究索引
> - [[Argument_Hattie_2016_npjSL|Hattie and Donoghue (2016)]] — 将策略监控置于深层学习习得阶段（81 项研究、$d = 0.71$），阐明自我调节学习者动态切换策略的机制。
> - [[Visible Learning Meta-X]] — 汇总 2 项元分析（235 项研究），测得策略监控加权平均效应量为 $d = 0.54$。
