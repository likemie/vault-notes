---
title: Type I and Type II Errors
aliases:
  - 第一类错误
  - 第二类错误
  - Type I error
  - Type II error
  - false positive
  - false negative
  - 统计错误
summary: "统计推断中两类对称的决策错误：第一类错误指拒绝为真的零假设（冤枉无辜），第二类错误指接受为假的零假设（放过有罪）；两者在固定样本量下存在内在权衡，并在量化与质性研究中均有对应含义。"
type: concept
domain: "research-methodology"
related_count: 14
related_level: 1
related_stars: "⭐"
related_color: "#bfdbfe"
tags:
  - method/research-methods
  - theme/validity
  - theme/statistics
related_concepts:
  - "[[Null Hypothesis]]"
  - "[[Reliability]]"
  - "[[Internal Validity]]"
  - "[[Threats to Internal Validity]]"
  - "[[High-Stakes Testing]]"
  - "[[Trust Calibration]]"
  - "[[Classroom Management]]"
  - "[[Causality]]"
related_methods:
  - "[[Statistical Significance]]"
  - "[[Qualitative Research]]"
  - "[[Sample Size Determination]]"
  - "[[Effect Size]]"
  - "[[Confidence Interval]]"
related_arguments:
  - "[[Argument_Cohen_Manion_Morrison_2011_Routledge_Ch10]]"
confidence: high
status: active
created: 2026-06-23
updated: 2026-12-19
---

---

> [!def] Type I and Type II Errors
> 第一类错误（Type I error）和第二类错误（Type II error）是统计推断中两类对称的决策错误。第一类错误指拒绝了实际上为真的[[Null Hypothesis|零假设]]；第二类错误指接受了实际上不为真的零假设。米切尔与乔利（Mitchell & Jolley, 1988, p. 121）提供了直观类比：第一类错误相当于冤枉无辜者（convicting an innocent person），第二类错误相当于放过有罪者（finding a guilty person innocent）。[[Argument_Cohen_Manion_Morrison_2011_Routledge_Ch10|(Cohen et al., 2011, Ch. 10, pp. 165–166)]]

> [!concept-lens|notitle] 概念透镜
> - **含义** 两类错误是[[Null Hypothesis|零假设]][[Statistical Significance|显著性检验]]（Null Hypothesis Significance Testing, NHST）框架内生的不确定性来源；即使研究设计与执行规范严谨，统计推断本身仍包含这两类错误风险，属于统计决策的固有属性。
> - **用途** 帮助研究者在研究设计阶段权衡显著性水平（$\alpha$ 值）的选择，并在解释结果时评估结论的[[Reliability|可靠性]]，尤其适用于药物审批、教育政策评估等高风险决策情境。
> - **边界** 在库克与坎贝尔（Cook & Campbell）的效度框架中，两类错误归属统计结论效度（statistical conclusion validity），区别于[[Internal Validity|内部效度]]；但科恩等（Cohen, Manion, & Morrison, 2011）将其列为[[Threats to Internal Validity|内部效度威胁]]之一。在[[Qualitative Research|质性研究]]中，两类错误被引申为对陈述真伪的信念判断错误。

> [!boundary]- 概念边界
> - 区别于 操作性统计失误 — 两类错误源于抽样波动与概率推断本身，区别于公式套用错误、数据录入失误或违背统计检验前提的计算差错。
> - 区别于 [[Internal Validity|内部效度]]混淆 — 在库克与坎贝尔的效度体系中，两类错误属于统计结论效度问题，有别于因果推断中的混淆变量威胁。

---

> [!contrast-table|notitle] 第一类错误与第二类错误对比
> | 维度 | 第一类错误（Type I） | 第二类错误（Type II） |
> |---|---|---|
> | **定义** | 拒绝为真的[[Null Hypothesis\|零假设]] | 接受为假的零假设 |
> | **通俗类比** | 冤枉无辜者 | 放过有罪者 |
> | **概率符号** | $\alpha$（显著性水平） | $\beta$；$1-\beta$ 为统计效力（power） |
> | **典型后果** | 宣称无效的干预有效 | 错失真正有效的干预 |
> | **教育案例** | 判定新教学法优于传统法但实际无效，浪费资源推广无效方法 | 判定新教学法与传统法无差异但实际有效，埋没有价值的创新 |
> | **应对策略** | 降低 $\alpha$（如从 $0.05$ 收严至 $0.01$） | 增大样本量提高统计效力，或适度放宽 $\alpha$（如至 $0.20\text{–}0.30$） |
> | **在[[Qualitative Research\|质性研究]]中的对应** | 相信了一个实际上不真实的陈述 | 拒绝了一个实际上真实的陈述 |

---

> [!feature] 两类错误的关键特征
> - **内在权衡（Trade-off）** 在[[Sample Size Determination|样本量]]固定的条件下，降低第一类错误概率（压低 $\alpha$）必然增加第二类错误的风险（降低统计效力），反之亦然，两类错误概率无法同时最小化。
> - **显著性水平的情境选择（Choice of $\alpha$）** 常规 $\alpha = 0.05$ 属于学界惯例，研究者应依据实际决策后果设定阈值：若推广无效干预的代价高昂（如医疗决策、[[High-Stakes Testing|高风险评估]]），应采用更严格的 $\alpha$（如 $0.01$）；若错失有效干预的代价更高（如探索性研究），可适度放宽 $\alpha$（如 $0.10$）。
> - **统计效力（Statistical Power = $1-\beta$）** 反映研究正确拒绝假[[Null Hypothesis|零假设]]的概率，受样本量、[[Effect Size|效应量]]与 $\alpha$ 水平共同制约。博鲁赫（Boruch, 1997, p. 211）指出，第二类错误常源于对干预反应的测量效度不足、干预的测量相关性不足、实验统计效力过低或选择了错误的研究总体。
> - **在[[Qualitative Research|质性研究]]中的重释（Qualitative Counterpart）** 在质性数据解释中，第一类错误对应相信实际上不真实的陈述（[[Trust Calibration|过度信任]]数据），第二类错误对应拒绝实际上真实的陈述（过度怀疑数据），提示研究者警惕过度怀疑与过度信任两类效度威胁。[[Argument_Cohen_Manion_Morrison_2011_Routledge_Ch10|(Cohen et al., 2011, Ch. 10, pp. 165–166)]]

---

> [!concept-proposition] 命题一｜显著性阈值设定须依据两类错误的实际决策代价加以权衡，不可机械沿用单一惯例
> **决策风险权衡维度** 阐明 $\alpha = 0.05$ 属于历史惯例，教育研究在设定显著性水平时须对照第一类与第二类错误在具体政策与教学场景中的相对成本。

> [!claim] Cohen, L., Manion, L., & Morrison, K.
> **依据错误后果权衡显著性水平** 科恩、马尼恩与莫里森指出，在教育研究中设定 $\alpha$ 水平涉及降低第一类错误与避免第二类错误之间的持续权衡。当第一类错误意味着将无效方案推广至大规模学校系统并耗费公共资源，而第二类错误意味着错失可能帮助学生的有效做法时，研究者必须结合干预成本、研究阶段（探索性或确证性）与政策风险审慎确定 $\alpha$ 水平及样本规模，避免机械套用单一阈值。[[Argument_Cohen_Manion_Morrison_2011_Routledge_Ch10|(Cohen et al., 2011, Ch. 10, pp. 165–166)]]

---

> [!contrast-table] 所有命题归纳
> | 命题类型 | 核心指向 | 适用情境 | 代表学者 |
> |---|---|---|---|
> | **决策风险权衡** | 在固定样本量下两类错误此消彼长，应依据干预成本与决策后果权衡 $\alpha$ 与统计效力 | 实验设计、教育政策评估与探索性研究 | [[Argument_Cohen_Manion_Morrison_2011_Routledge_Ch10\|Cohen et al. (2011)]]; Boruch (1997) |

---

> [!debates|notitle] 学术争议
>
> > [!axis] $\alpha = 0.05$ 阈值的惯例价值与任意性争议
> > 争论学界是否应继续将 $\alpha = 0.05$ 作为统一的统计显著性门槛。
> >
> > - **统一标准支持立场** 认为 $0.05$ 惯例为跨研究比较提供了清晰一致的判定基线。
> > - **情境化阈值立场** 指出费舍尔（Fisher）最初提出 $0.05$ 时并未意图将其固化为普适标准，探索性研究与确证性研究应依据实际风险设定差异化 $\alpha$ 水平。
>
> > [!axis] NHST 框架局限与替代统计推断路径
> > 争论是否应超越基于“拒绝／接受零假设”二分逻辑的两类错误框架。
> >
> > - **替代框架倡导立场** 指出贝叶斯统计以更新信念概率为核心，而[[Effect Size|效应量]]与[[Confidence Interval|置信区间]]提供了比“显著／不显著”二分更为丰富的量级与不确定性信息，有助于纠正对 NHST 的过度依赖。
>
> > [!axis] 效度框架中的归属分歧
> > 争论两类错误应归入统计结论效度还是内部效度威胁。
> >
> > - **Cook & Campbell 归类** 将两类错误归入统计结论效度，强调其属于统计推断层面问题，区别于[[Causality|因果推断]]中的内部混淆。
> > - **Cohen, Manion & Morrison 归类** 将其纳入[[Threats to Internal Validity|内部效度威胁]]清单，强调统计决策失误同样会危及研究结论的成立。[[Argument_Cohen_Manion_Morrison_2011_Routledge_Ch10|(Cohen et al., 2011, Ch. 10, pp. 165–166)]]

---

> [!case] 高成本干预评估与低成本探索性研究中的两类错误权衡
> 在评估昂贵教育科技产品成效的政策研究中，第一类错误会导致学区耗费巨额资金采购无效产品，第二类错误则意味着错失高价但有效的工具；由于误采无效方案的公共成本更高，研究设计应选择更严格的 $\alpha$ 水平。相反，在评估课堂座位调整对学生注意力影响的小规模探索性研究中，第一类错误仅使教师尝试一种低成本但无效的调整，第二类错误则可能埋没一项简便有效的[[Classroom Management|课堂管理]]策略；此时错失有效策略的相对代价更高，可适度放宽 $\alpha$ 水平以提升检出效力。

---

> [!entry-map] 条目关联
>
> | 条目 | 类型 | 关系 |
> |:-----|:-----|:-----|
> | [[Null Hypothesis]] | 概念 | 两类错误直接定义于对零假设真伪的错误拒绝或错误接受。 |
> | [[Internal Validity]] | 概念 | 科恩等将两类错误纳入[[Threats to Internal Validity\|内部效度威胁]]，库克与坎贝尔则将其归入统计结论效度。 |
> | [[Reliability]] | 概念 | 控制两类错误风险是评估量化推断结论可靠性的重要基础。 |
> | [[Trust Calibration]] | 概念 | 质性研究中的两类错误分别对应对数据的过度信任与过度怀疑。 |
> | [[Statistical Significance]] | 方法 | 显著性水平 $\alpha$ 直接规定第一类错误的可容忍上限。 |
> | [[Sample Size Determination]] | 方法 | 增大样本量是在固定 $\alpha$ 下降低第二类错误概率、提高统计效力的核心途径。 |
> | [[Effect Size]] | 方法 | 效应量大小直接影响统计效力，也是弥补 NHST 二分判定局限的关键指标。 |
> | [[Confidence Interval]] | 方法 | 提供参数估计范围与不确定性信息，补充单一显著性检验的不足。 |

---

> [!evidence-grid-a|notitle] 相关研究索引
> - [[Argument_Cohen_Manion_Morrison_2011_Routledge_Ch10|Cohen et al. (2011, Ch. 10)]] — 系统界定统计推断中的第一类与第二类错误，援引 Mitchell and Jolley (1988) 与 Boruch (1997) 说明 $\alpha$ 权衡、统计效力及质性研究中的信念错误对应（pp. 165–166）。
