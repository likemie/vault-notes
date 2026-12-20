---
title: Placebo Test
aliases:
  - 安慰剂检验
  - 虚假政策检验
  - 随机置换检验
summary: "准自然实验与双重差分研究中的反事实证伪检验，通过随机构造虚假的处理组或政策冲击时间并重复估计数百次，检验基准回归结果是否独立于随机波动与遗漏趋势。"
type: method
method_type: quantitative
method_family: "quantitative"
method_related_count: 17
method_related_level: 1
method_related_stars: "⭐"
method_related_color: "#dcfce7"
cssclasses:
  - method-manual
tags:
  - method/quantitative
  - method/statistical
  - method/causal-inference
  - theme/robustness
related_concepts:
  - "[[Counterfactual]]"
  - "[[Falsification]]"
  - "[[Unit of Analysis]]"
  - "[[Causality]]"
  - "[[Variable]]"
  - "[[Dependent Variable]]"
  - "[[Sampling Error]]"
related_theories: []
related_methods:
  - "[[Natural Experiment]]"
  - "[[Difference-in-Differences]]"
  - "[[Random Sampling]]"
  - "[[Fixed-Effect Model]]"
  - "[[Parallel Trends Test]]"
  - "[[Random Assignment]]"
  - "[[Instrumental Variables]]"
  - "[[Propensity Score Matching]]"
related_instruments: []
related_persons: []
related_facts:
  - "[[Strengthening Basic Disciplines Program]]"
related_arguments:
  - "[[Argument_He_Zhang_Wang_2026_EduEcon]]"
confidence: medium
status: active
created: 2026-12-20
updated: 2026-12-20
---

---

> [!def] Placebo Test
> 安慰剂检验（Placebo Test）是[[Natural Experiment|准自然实验]]与[[Difference-in-Differences|双重差分]]（DID）研究中的[[Counterfactual|反事实]][[Falsification|证伪]]检验。其基本思路是在实际上未受真实政策冲击的虚构场景下重复估计基准模型：通过随机置换处理组名单、虚构政策出台年份或二者同时[[Random Sampling|随机抽样]]（时间—个体双层虚假实验），运行数百次模拟回归并绘制虚假估计系数分布图。若虚假系数集中分布在零附近且远偏离真实基准估计值，则说明观察到的政策效应不太可能由随机因素或未观测巧合造成。[[Argument_He_Zhang_Wang_2026_EduEcon|(何勤等, 2026)]]

> [!method-scope] 方法范围
> - **研究对象** 准自然实验、双向[[Fixed-Effect Model|固定效应]]双重差分模型及其他政策评估回归的基准估计系数。
> - **问题类型** 因果稳健性检验与随机巧合排除（[[Falsification|证伪]]检验）。
> - **[[Unit of Analysis|分析单位]]** 省份、城市、学校、企业或个体面板中的处理单元与年份组合。
> - **输出形式** 虚假回归系数核密度分布图、模拟系数均值与置信分布、真实估计值在虚假分布中的相对位置。

---

> [!method-position] 方法定位
> - **知识观** 遵循[[Counterfactual|反事实]]证伪逻辑：若一个随机指派的虚假处理同样能产生接近真实政策的大幅显著效应，则基准因果识别很可能受到模型设定误差、序列自相关或未观测趋势的污染。
> - **研究者判断** 需决定采用时间安慰剂、个体安慰剂还是时间—个体双层随机安慰剂，并设定合理的重复模拟次数（如 500 次或 1,000 次）。
> - **有效性标准** 虚假估计系数的经验分布应近似以 0 为中心呈正态状对称分布，且真实基准回归系数位于该分布的极端尾部之外。
> - **不声称回答的问题** 安慰剂检验通过只能排除随机巧合，无法替代对特定已知并发政策或内生选择机制的直接控制与排除。

> [!method-stack] 方法层级
> - **上位方法** 准实验[[Causality|因果推断]]稳健性检验体系。
> - **前置步骤** 完成基准双向固定效应 DID 回归与[[Parallel Trends Test|平行趋势检验]]。
> - **常见形式** 提前政策实施年份（时间安慰剂）、随机抽取伪处理组（空间/个体安慰剂）、同时随机抽取处理单元与冲击年份（双层安慰剂）。

---

> [!proc] 双层随机置换安慰剂检验程序
> 1. 记录真实政策冲击在基准模型中的处理组规模、冲击时间结构与基准回归系数 $\hat{\beta}_{\text{true}}$。
> 2. 在样本池中随机抽取与真实处理组相同数量的单元作为伪处理组，并[[Random Assignment|随机分配]]虚假政策实施年份，构造虚假交互项 $Reform^{\text{fake}}_{it}$。
> 3. 保持控制[[Variable|变量]]与固定效应设定不变，代入基准双向固定效应模型估计虚假系数 $\hat{\beta}_{\text{fake}}$ 并保存其统计值。
> 4. 重复第 2–3 步 $B$ 次（例如 $B = 500$ 次），生成虚假估计系数的经验分布。
> 5. 绘制虚假系数分布图并标示零轴与真实系数位置，检验随机模拟结果是否集中于 0 附近且显著区别于真实效应。[[Argument_He_Zhang_Wang_2026_EduEcon|(何勤等, 2026)]]

> [!method-stack] 数据与变量
> - **数据结构** 包含个体/地区标识、年份标识、[[Dependent Variable|结果变量]]、真实处理变量及控制变量的平衡或非平衡面板数据。
> - **关键参数** 随机抽样次数（如 500 次）、伪处理组容量与随机种子（便于复现）。

---

> [!method-fit] 适用判断
> - **适合使用** 基于多期面板数据开展的双重差分政策评估，尤其是政策实施范围较广、需要排除偶然性趋势或假阳性显著结果的实证研究。[[Argument_He_Zhang_Wang_2026_EduEcon|(何勤等, 2026)]]
> - **谨慎使用** 样本单元数或年份极少时，随机置换空间受限，虚假系数分布可能出现离散锯齿或偏态。
> - **不适合使用** 缺乏时间纵向对比或没有明确对照组池的纯横截面描述性研究。

---

> [!method-limits] 方法局限
> - **无法排除系统性并发干扰** 若某真实未观测事件与实际政策在时间和空间上高度重合，随机置换安慰剂检验无法识别该混淆。
> - **依赖[[Sampling Error|抽样分布]]构造方式** 仅做单维时间提前检验或未保持处理组结构比例的置换，可能导致虚假分布失真。
> - **补救方式** 与并发政策控制、[[Instrumental Variables|工具变量法]]及[[Propensity Score Matching|倾向得分匹配]]双重差分等策略联合使用。

---

> [!entry-map] 相关理论与方法
>
> | 条目 | 类型 | 关系 |
> |:-----|:-----|:-----|
> | [[Difference-in-Differences]] | 前置方法 | 安慰剂检验最常配合使用的准实验因果识别模型。 |
> | [[Parallel Trends Test]] | 互补方法 | 平行趋势检验查验政策前趋势一致性，安慰剂检验排查随机性巧合。 |
> | [[Counterfactual]] | 概念 | 虚假处理组模拟所依赖的核心因果推理原则。 |
> | [[Strengthening Basic Disciplines Program]] | Fact (Program) | [[Argument_He_Zhang_Wang_2026_EduEcon\|何勤等 (2026)]] 应用 500 次双层安慰剂检验评估的代表性试点政策。 |

---

> [!evidence-grid-a] 相关研究索引
> - [[Argument_He_Zhang_Wang_2026_EduEcon|何勤等 (2026)]] — 在[[Strengthening Basic Disciplines Program|强基计划]]双重差分评估中随机抽取省份与政策出台时间构造 500 次双层虚假实验，结果显示模拟系数集中分布于 0 附近，排除了基准效应源于随机因素的可能。
