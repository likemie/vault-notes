---
title: Vote Counting
aliases:
  - 计票法
  - 显著性计票法
  - 显著性计票
  - Vote-Counting
  - 显著性计数法
summary: "以文献中达到统计显著的研究篇数多寡判定干预是否有效的传统综述汇总方法；因混淆效应量与样本量，在小样本普遍的教育研究领域极易低估真实干预成效，已被定量元分析合并估计量所取代"
type: method
method_type: quantitative
method_family: "quantitative"
method_related_count: 14
method_related_level: 1
method_related_stars: "⭐"
method_related_color: "#dcfce7"
cssclasses:
  - method-manual
tags:
  - method/quantitative
  - statistics/meta-analysis
  - research-synthesis
  - field/research-methodology
related_concepts:
  - "[[Unit of Analysis]]"
  - "[[Epistemology]]"
  - "[[Heterogeneity]]"
  - "[[Literature Review]]"
related_theories: []
related_methods:
  - "[[Research Synthesis]]"
  - "[[Statistical Significance]]"
  - "[[Sample Size Determination]]"
  - "[[Meta-analysis]]"
  - "[[Effect Size]]"
  - "[[Inverse-Variance Weighting]]"
  - "[[Systematic Review]]"
  - "[[Confidence Interval]]"
  - "[[Narrative Synthesis]]"
related_instruments: []
related_persons: []
related_facts: []
related_arguments:
  - "[[Argument_Higgins_2016_IJRME]]"
confidence: high
status: active
created: 2026-12-09
updated: 2026-12-09
---

---

> [!def] Vote Counting
> 显著性计票法（Vote Counting，亦称计票法或显著性计数法）是传统[[Research Synthesis|研究综合]]中依据纳入实证研究达到[[Statistical Significance|统计显著性]]（通常为 $p < 0.05$）的篇数多寡来判定某项干预“有效”、“无效”或“结论不明”的简易汇总做法。该方法将每项独立研究视为一票，分别统计显著正向、非显著及显著负向的研究篇数，并以多数票作为领域结论。然而由于单篇研究的统计显著性直接受制于[[Sample Size Determination|样本量]]大小，在普遍以小样本为主的教育研究领域，显著性计票法会系统性低估中等或温和的真实干预效应，常被定量[[Meta-analysis|元分析]]（Meta-analysis）的合并效应估计量作为反面参照（Gorard, 2014；引自 [[Argument_Higgins_2016_IJRME|Higgins & Katsipataki, 2016, pp. 238–239]]）。

> [!method-scope] 方法范围
> - **研究对象** 围绕同一干预或因果问题发表的一组独立实证研究的假设检验显著性结果（显著正向、非显著、显著负向）。
> - **问题类型** 早期综述用于粗略判断“某项干预是否总体有效”或“支持性研究是否占多数”的二元判定问题。
> - **[[Unit of Analysis|分析单位]]** 单项实证研究（以研究篇数为计票单元，不区分样本量与估计精度权重）。
> - **输出形式** 显著正向、非显著与显著负向研究的频数计数或占比分布。

> [!citation-card] 希金斯与卡齐帕塔基论小样本教育研究中的显著性计票误导
> 许多具有中等或较低效应的小样本研究可能无法达到统计显著性；如果综述者仅通过统计有多少项研究达到统计显著来评判该领域，就可能被误导为证据不够确凿，而若将这些研究合并为单一元分析以审视整体模式，结论则会截然不同。[[Argument_Higgins_2016_IJRME|(Higgins & Katsipataki, 2016, p. 238)]]
>
> *Many small studies with moderate or low effects may not reach statistical significance and if you review the field by simply counting how many were statistically significant, you may be misled into thinking that the evidence is less conclusive than if studies are combined into a single meta-analysis to look at the overall pattern.*

---

> [!method-position] [[Epistemology|认识论]]与方法定位
> - **知识观** 将单篇研究的二元假设检验结论（拒绝或不拒绝零假设）视为等价的独立证据单元，忽略连续的[[Effect Size|效应量]]幅度与抽样精度差异。
> - **研究者角色** 仅对原始文献的显著性标签进行分类计数，不计算合并估计量，也不执行[[Inverse-Variance Weighting|逆方差加权]]或[[Heterogeneity|异质性]]分解。
> - **有效性标准** 现代[[Systematic Review|系统综述]]与证据综合方法学已明确否定显著性计票法作为因果效应汇总的有效性，仅在缺乏原始统计量且仅作极粗略方向性盘点时才偶尔提及，且须附带严格方法学警示。
> - **不声称回答的问题** 无法估计总体效应幅度、95% [[Confidence Interval|置信区间]]或研究间异质性来源，亦无法区分“真实效应为零”与“样本量不足导致的统计功效偏低”。

> [!method-stack] 方法层级
> - **上位方法** 传统叙述性[[Literature Review|文献综述]]与早期非加权[[Research Synthesis|研究综合]]。
> - **替代方法** 定量[[Meta-analysis|元分析]]（通过标准化均值差与逆方差加权合并小样本估计量）、[[Narrative Synthesis|叙事综合]]（结合效应方向与设计质量透明呈现）。
> - **关键混淆指标** [[Statistical Significance|统计显著性]]（$p$ 值）与[[Sample Size Determination|样本量]]（$N$）。

---

> [!contrast-table] 显著性计票法 vs 定量元分析（以 Ritter et al., 2009 志愿辅导综述为例）
> | 比较维度 | 显著性计票法（Vote Counting） | 定量[[Meta-analysis\|元分析]]（Pooled Estimate） |
> |---|---|---|
> | **汇总单位** | 单篇研究的二元显著性标签（显著 / 不显著） | 标准化[[Effect Size\|效应量]]及其抽样方差 |
> | **样本量处理** | 忽略单篇研究样本量与统计功效，小样本研究更易落入“不显著” | 合并多篇小样本研究提升总体统计功效，按精度加权 |
> | **志愿辅导案例结果** | 20 项研究（平均样本量 41 人）中仅 3 项显著、2 项非显著负向，易误判证据薄弱 | 合并全部 20 项研究后总体效应量达 $0.30$（95% CI $0.18\text{–}0.42$），在 95% 水平显著为正 |
> | **方法学结论** | 严重低估中小效应量干预的累积证据 | 呈现透明、可重复且统计稳健的整体效应模式 |
>
> *数据来源：Ritter et al. (2009)，引自 [[Argument_Higgins_2016_IJRME|Higgins and Katsipataki (2016, pp. 238–239)]]。*

---

> [!method-fit] 适用判断
> - **适合使用** 现代实证综合中已不推荐作为主要汇总方法；仅在极端缺乏效应量与方差信息、需要极粗略记录已发表研究方向性分布作为补充描述时审慎使用。
> - **谨慎使用** 当各研究样本量差异悬殊或普遍偏小时，任何基于显著性篇数的归纳都会严重失真。
> - **不适合使用** 评估教育干预的总体成效、比较不同教学策略的相对优劣或指导学校与政策资源配置（[[Argument_Higgins_2016_IJRME|Higgins & Katsipataki, 2016, pp. 238–239]]）。

---

> [!method-limits] 方法局限
> - **统计功效低下导致的系统性假阴性** 当真实效应量处于小至中等水平且单篇研究样本量较小时，多数独立研究因统计功效不足而无法达到 $p < 0.05$；计票法将这些研究归为“无证据”，随着纳入小样本研究篇数增加反而会强化“干预无效”的错误结论（[[Argument_Higgins_2016_IJRME|Higgins & Katsipataki, 2016, pp. 238–239]]）。
> - **抹杀效应幅度与估计精度** 一项样本量 20 人、$p = 0.04$ 的研究与一项样本量 2,000 人、$p = 0.001$ 的研究在计票中权重完全相同，同时彻底丢失效应量大小与置信区间信息。
> - **补救方式** 提取标准化效应量与抽样方差，改用定量[[Meta-analysis|元分析]]计算加权合并估计量与 95% 置信区间，并通过调节分析检验研究间异质性来源。

---

> [!entry-map] 相关理论与方法
>
> | 条目 | 类型 | 关系 |
> |:-----|:-----|:-----|
> | [[Meta-analysis]] | 方法 | 克服显著性计票法小样本低功效缺陷的标准定量证据综合方法。 |
> | [[Statistical Significance]] | 方法 | 显著性计票法赖以分类的二元阈值指标，受样本量强烈制约。 |
> | [[Effect Size]] | 方法 | 摆脱样本量混杂、度量干预实际影响幅度的核心替代指标。 |
> | [[Sample Size Determination]] | 方法 | 决定单篇研究能否达到统计显著的前置设计参数。 |
> | [[Narrative Synthesis]] | 方法 | 无法开展元分析时较计票法更为透明的结构化综合替代路径。 |

---

> [!evidence-grid-a] 相关研究索引
> - [[Argument_Higgins_2016_IJRME|Higgins and Katsipataki (2016)]] — 以 Ritter et al. (2009) 志愿辅导综述（20 项研究平均样本 41 人、仅 3 项显著但合并效应量达 0.30）为例，阐明教育研究中显著性计票法为何系统低估干预成效（pp. 238–239）。
