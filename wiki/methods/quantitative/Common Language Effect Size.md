---
title: Common Language Effect Size
aliases:
  - 普通语言效应量
  - 常见语言效应量
  - CLES
  - 通用语言效应量
  - 超越概率
  - Probability of Superiority
summary: "将两组连续分布标准化均值差转化为二项超越概率的统计效应量指标，度量从实验组随机抽取个体的得分高于对照组个体的客观概率"
type: method
method_type: quantitative
method_family: "quantitative"
method_related_count: 31
method_related_level: 3
method_related_stars: "💎"
method_related_color: "#dcfce7"
cssclasses:
  - method-manual
tags:
  - method/quantitative
  - method/statistical
  - statistics/effect-size
  - theme/probability
  - field/research-methodology
related_concepts:
  - "[[Variable]]"
  - "[[Academic Achievement]]"
  - "[[Unit of Analysis]]"
  - "[[Dependent Variable]]"
  - "[[Construct Validity]]"
  - "[[Scale of Measurement]]"
  - "[[Causality]]"
  - "[[Visible Learning]]"
  - "[[Floor and Ceiling Effects]]"
  - "[[Independent Variable]]"
  - "[[Research Question]]"
  - "[[Discourse]]"
related_methods:
  - "[[Effect Size]]"
  - "[[Random Sampling]]"
  - "[[Effect Size Conversion]]"
  - "[[Confidence Interval]]"
  - "[[Sample Size Determination]]"
  - "[[Quasi-Experimental Designs]]"
  - "[[Meta-analysis]]"
  - "[[Random Assignment]]"
  - "[[Standard Error]]"
related_persons:
  - "[[John Hattie]]"
  - "[[Christian Wolff]]"
  - "[[Wolfgang Beywl]]"
  - "[[Klaus Zierer]]"
  - "[[Pierre-Jérôme Bergeron]]"
  - "[[Alexander Hamilton]]"
related_arguments:
  - "[[Argument_Bergeron_2017_MJE]]"
  - "[[Argument_Beywl_Zierer_2014_TranslationAndRevision]]"
  - "[[Argument_Hattie_Hamilton_2020_Corwin]]"
related_facts:
  - "[[German Translation of Visible Learning]]"
confidence: high
status: active
created: '2026-10-18'
updated: 2026-12-08
---

---

> [!def] Common Language Effect Size
> **普通语言[[Effect Size|效应量]]（Common Language Effect Size, CLES）**，又称超越概率（Probability of Superiority, PS），是将两组连续型[[Variable|变量]]分布的标准化均值差（如 Cohen's $d$）映射为二项发生概率的标准化统计量。参数法以两组均值差及合并方差代入标准正态累积分布函数，非参数法直接计算所有配对观测中处理组胜出的比例，输出从实验组随机抽取一名个体得分高于对照组随机个体的客观概率，为教育实践者与政策制定者提供直观的概率化比较依据。[[Argument_Bergeron_2017_MJE|(Bergeron & Rivard, 2017, p. 239)]]

> [!method-scope] 方法范围
> - **测量或估计对象** 两组随机抽取个体在[[Academic Achievement|学业成就]]等连续[[Variable|变量]]或有序结果上的相对超越概率，与[[Effect Size|效应量]]共同刻画组间分布差距。
> - **问题类型** 干预组与对照组相对优势的量化比较及面向非统计专业读者的概率化转译。
> - **[[Unit of Analysis|分析单位]]** 独立[[Random Sampling|随机抽样]]所获取的实验组与对照组配对个体得分观测值。
> - **输入数据** 两组连续正态[[Dependent Variable|因变量]]的均值与标准差（或标准化均数差 $d$），或非参数情境下的两组原始个体观测样本。
> - **输出形式** 参数估计严格落于 $(0\%, 100\%)$ 开区间内的百分比概率值（非参数估计可取 $[0\%, 100\%]$），两组无差异时基线严格等于 $50\%$。

> [!citation-card] 概率映射公理与通俗解释初衷
> 普通语言效应量统计量旨在将连续分布的标准化均值差翻译为普通人易于理解的日常语言：即从某一群体随机抽取的个体在特定测量指标上超过另一群体随机抽取个体的几率。根据数理统计公理，其理论值域严格受限于零至百分之百之间，当两组均值相等时该概率严格等于百分之五十。[[Argument_Bergeron_2017_MJE|(Bergeron & Rivard, 2017, p. 239)]]
>
> *“The common language effect size statistic was designed to translate continuous difference measures into the probability that an individual randomly selected from one population has a higher score than an individual randomly selected from another population... Mathematically, this probability must strictly lie between 0% and 100%.”*

---

> [!method-position] 方法定位
> - **[[Construct Validity|构念效度]]** 将抽象标准差单位的均值差异转译为个体配对胜出概率，直观反映两组得分分布的重叠程度；但该概率仅度量相对分布位置，不包含绝对达标水平或知识掌握总量信息。
> - **研究者判断** 需根据正态性与方差齐性诊断在参数正态映射与非参数秩次估计之间作出选择，并审慎界定对照基线与胜出方向（高分优胜或低分优胜）。
> - **有效性标准** 严格满足累积概率值域公理（不得出现负值或超过 $100\%$ 的数值）；总体正态与方差齐性成立时参数估计效率最高，分布偏态或存在极端值时以受试者工作特征曲线下面积（Area Under Curve, AUC）等价的非参数估计保持稳健。
> - **不声称回答的问题** 无法脱离对照组基线与[[Scale of Measurement|测量量表]]敏感度断定干预的绝对教育价值，亦不能在缺乏严格实验控制时将关联概率推断为[[Causality|因果关系]]。

> [!method-stack] 方法层级
> - **上位方法** 归属于[[Effect Size|效应量]]统计指标体系与[[Effect Size Conversion|效应量转换]]框架。
> - **前置步骤** 独立双样本分组核验、标准化均值差 $d$ 计算、正态性与方差齐性诊断以及比较基线方向设定。
> - **变体与扩展** 针对非正态或序数数据提出基于 Mann-Whitney $U$ 检验统计量的非参数超越概率估计（等价于 ROC 曲线下面积），并可结合自助抽样（Bootstrap）估计[[Confidence Interval|置信区间]]。

> [!dev-timeline] 方法演变
> - **1992 — McGraw 与 Wong 确立普通语言效应量公理** 提出将连续分布标准化均值差转译为随机配对超越概率的参数映射模型，确立其值域严格受限于 $(0\%, 100\%)$ 的数学边界。
> - **2009–2012 — 教育综合普及与附录计算失误曝光** [[John Hattie|约翰·哈蒂]]在《[[Visible Learning|可见的学习]]》中以通用语言效应量（CLE）向教育界普及研究结果，但 Topphol（2012）核查其二阶汇总附录时发现多个违背概率公理的负百分比与超过 $100\%$ 的错误数值（[[Argument_Bergeron_2017_MJE|Bergeron & Rivard, 2017, p. 239]]）。
> - **2013–2014 — 德译修订版联合哈蒂全面重校 CLE 数值** [[Christian Wolff|沃尔夫]]冈·贝伊夫尔（[[Wolfgang Beywl]]）与[[Klaus Zierer|克劳斯·齐勒]]（Klaus Zierer）在编译修订德文版《[[German Translation of Visible Learning|让学习可见]]》期间，与哈蒂协作重新核对并修正了全书全部 CLES 数值，纠正英文初版的传递与计算偏差（[[Argument_Beywl_Zierer_2014_TranslationAndRevision|Beywl & Zierer, 2014, p. 156]]）。
> - **2017 — 统计公理审计与比较基线批判** 皮埃尔-热罗姆·伯杰龙（[[Pierre-Jérôme Bergeron]]）与莉桑娜·里瓦尔（Lysanne Rivard）系统梳理 CLES 对照基准与基线相对性问题，指出缺乏全程统计参与将导致事后修补困境（[[Argument_Bergeron_2017_MJE|Bergeron & Rivard, 2017, pp. 240, 245]]）。
> - **2020 — 承认附录错位失误与全面移除** 约翰·哈蒂（[[John Hattie]]）与阿里尔·[[Alexander Hamilton|汉密尔顿]]（Arriel Hamilton）在回应批评时承认 2009 年版附录中的 CLES 栏位错位编码失误，并说明最新《可见的学习》数据集已彻底移除 CLES 指标（[[Argument_Hattie_Hamilton_2020_Corwin|Hattie & Hamilton, 2020b, pp. 14–15]]）。

---

> [!formula-set]- 公式链总览
> ```mermaid
> flowchart LR
>   A["两组观测数据或 d 值"] --> B{"正态且方差齐性?"}
>   B -->|"是"| C["正态累积映射 Φ(d/√2)"]
>   B -->|"否"| D["非参数秩次配对 U/(n₁n₂)"]
>   C --> E["输出超越概率 (0%, 100%)"]
>   D --> E
>   E --> F["对照 50% 基线与反转检验"]
> ```

> [!formula-step] 公式步骤一　正态累积映射公式
> $$\text{CLES} = P(X_E > X_C) = \Phi\left(\frac{\mu_E - \mu_C}{\sqrt{\sigma_E^2 + \sigma_C^2}}\right) \xrightarrow{\sigma_E = \sigma_C} \text{CLES} = \Phi\left(\frac{d}{\sqrt{2}}\right)$$
>
> **这个公式在做什么** 将两组独立正态总体的标准化均值差 $d$ 转化为单次随机配对抽取中实验组个体得分高于对照组个体的累积概率（[[Argument_Bergeron_2017_MJE|Bergeron & Rivard, 2017, p. 239]]）。
>
> **符号说明**
> - $X_E, X_C$ 分别为实验组与对照组个体的随机得分[[Variable|变量]]。
> - $\mu_E, \mu_C$ 与 $\sigma_E, \sigma_C$ 分别为两组总体均值与标准差。
> - $d$ 为标准化均值差；$\Phi(\cdot)$ 为标准正态累积分布函数。
>
> **数学直觉** 设差值随机变量 $D = X_E - X_C$。由于两独立正态变量的线性组合仍服从正态分布，差值均值为 $\mu_D = \mu_E - \mu_C$，方差为 $\sigma_D^2 = \sigma_E^2 + \sigma_C^2$。对 $D > 0$ 标准化得 $Z = -(\mu_E - \mu_C)/\sqrt{\sigma_E^2 + \sigma_C^2}$，由对称性即得 $P(D > 0) = \Phi((\mu_E - \mu_C)/\sqrt{\sigma_E^2 + \sigma_C^2})$；当方差齐性时分母化简为 $\sqrt{2}\sigma$，直接得到 $\Phi(d/\sqrt{2})$。
>
> > [!example]- 手算示例
> > （示例）设干预组与对照组的标准化均值差为教育研究常见基准 $d = 0.40$，且满足正态性与方差齐性假定。先将 $d$ 除以 $\sqrt{2} \approx 1.4142$，得 $z = 0.40 / 1.4142 \approx 0.2828$；查标准正态累积分布函数表得 $\Phi(0.2828) \approx 0.6114$，即随机配对中干预组个体得分高于对照组个体的概率约为 $61.1\%$（比无差异基线 $50.0\%$ 高出 $11.1$ 个百分点）。
>
> > [!formula-reading] 结果解读与注意事项
> > | 类型 | 要点 | 说明 |
> > |---|---|---|
> > | 读法 | 均等基线定位 | $d = 0$ 对应 $\text{CLES} = 50.0\%$，表示两组无差异且胜出概率等同于随机抛硬币（[[Argument_Bergeron_2017_MJE\|Bergeron & Rivard, 2017, p. 239]]）。 |
> > | 读法 | 随效应非线性变化 | 在 $d = 0$ 附近随 $d$ 增大斜率最陡，$d = 0.20$ 约 $55.6\%$、$d = 0.80$ 约 $71.4\%$，当 $d > 1.50$ 后增速趋缓。 |
> > | 注意 | 公理值域边界 | 标准正态累积分布函数的值域为严格开区间 $(0, 1)$，任何低于 $0\%$ 或超过 $100\%$ 的报告值均属计算错误（[[Argument_Bergeron_2017_MJE\|Bergeron & Rivard, 2017, p. 239]]）。 |
> > | 注意 | 方差不齐偏误 | 若两组方差明显不等，直接使用简化式 $\Phi(d/\sqrt{2})$ 会产生系统偏差，须代入各自标准差 $\sqrt{\sigma_E^2 + \sigma_C^2}$。 |
>
> > [!geogebra] 两组正态分布与配对差值分布
> > - **上半区 A** 对照组（蓝色，均值固定为 $\mu_C = 0$）与实验组（橙色）的正态得分分布，虚线标出两组均值。
> > - **下半区 B** 配对差值 $D = X_E - X_C$ 的正态分布（紫色），均值为 $\mu_E - \mu_C$，标准差为 $\sigma_D = \sqrt{\sigma_E^2 + \sigma_C^2}$；绿色面积为 $P(D > 0)$，即 CLES，灰色面积为 $P(D < 0)$。
> > - **滑块 μ_E** 实验组均值（取值 −1.5 至 2.5）。
> > - **滑块 σ_E、σ_C** 两组标准差（取值 0.5 至 1.5）。
> > - **读数** 实时显示以 $\sqrt{(\sigma_E^2+\sigma_C^2)/2}$ 为分母的 $d$、$\sigma_D$ 与 $\text{CLES} = \Phi((\mu_E-\mu_C)/\sigma_D)$。
> >
> > 默认状态 $\mu_E = 0.4$、$\sigma_E = \sigma_C = 1$ 对应手算示例，读数为 $61.1\%$。将 $\mu_E$ 拖回 0，绿色面积回到一半；继续增大 $\mu_E$，上半区两条曲线逐渐分离，下半区的绿色面积随之扩大。保持均值差不变而增大任一组标准差，$\sigma_D$ 变大，差值分布变宽，CLES 向 $50\%$ 回落。
> >
> > ![[wiki/assets/geogebra/cles_normal_superiority.ggb]]

> [!formula-step] 公式步骤二　非参数概率优势估计
> $$\text{CLES}_{\text{nonparametric}} = \frac{U_E}{n_E \cdot n_C} = \frac{\sum_{i=1}^{n_E} \sum_{j=1}^{n_C} I(X_{Ei} > X_{Cj}) + 0.5 \cdot I(X_{Ei} = X_{Cj})}{n_E \cdot n_C}$$
>
> **这个公式在做什么** 在总体分布偏态或存在极端值时，绕开正态参数假设，直接统计实验组与对照组全部可能个体配对中实验组胜出（平局计 $0.5$ 次）的实际比例。
>
> **符号说明**
> - $U_E$ 为 Mann-Whitney 检验统计量；$n_E, n_C$ 为两组[[Sample Size Determination|样本量]]。
> - $X_{Ei}, X_{Cj}$ 分别为实验组第 $i$ 个与对照组第 $j$ 个观测值。
> - $I(\cdot)$ 为示性函数，括号内条件成立时取 $1$，否则取 $0$。
>
> **数学直觉** 该估计量在数学上等价于受试者工作特征曲线下面积（Area Under Curve, AUC），仅利用观测值的相对秩次排序而不依赖正态分布与方差齐性前提，面对厚尾分布、双峰分布或[[Floor and Ceiling Effects|天花板效应]]时依然稳健。
>
> > [!example]- 手算示例
> > （示例）设实验组 2 名学生得分为 $\{80, 90\}$，对照组 2 名学生得分为 $\{70, 85\}$，共构成 $2 \times 2 = 4$ 组可能配对：$(80, 70)$ 胜、$(80, 85)$ 负、$(90, 70)$ 胜、$(90, 85)$ 胜。实验组胜出次数 $U_E = 3$，因此 $\text{CLES}_{\text{nonparametric}} = 3 / 4 = 75.0\%$。
>
> > [!formula-reading] 结果解读与注意事项
> > | 类型 | 要点 | 说明 |
> > |---|---|---|
> > | 读法 | 配对胜率直观含义 | 数值直接代表所有经验配对中实验组领先比例（平局折半计入），取值范围为闭区间 $[0\%, 100\%]$。 |
> > | 注意 | 平局处理与离散性 | 样本量极小且存在大量并列分数时估计呈阶梯状跳跃，应同步报告样本量与自助法置信区间。 |
>
> > [!geogebra] 2 × 5 配对的胜出计数
> > - **横轴** 组别：左列为实验组 2 名个体，右列为对照组 5 名个体。
> > - **纵轴** 得分；红色菱形标出两组均值。
> > - **连线** 10 条连线对应全部 $n_E \times n_C = 10$ 组配对：粉色表示实验组个体得分更高（计 1），灰色表示得分相同（计 0.5），蓝色表示对照组个体得分更高（计 0）。
> > - **滑块** 两组整体平移与离散倍数，分别移动组均值和拉伸组内差异。
> > - **读数** $\text{CLES} = U_E / (n_E \cdot n_C)$ 的当前分子与结果。
> >
> > 默认状态含 3 条粉色连线和 1 条灰色连线，$U_E = 3.5$，CLES 为 $0.35$。上移实验组，粉色连线逐条增加，CLES 以 $0.05$ 或 $0.1$ 的步长跳变，这对应上表所说的小样本阶梯状变化。示例点为演示数据，不代表实证研究数据。
> >
> > ![[wiki/assets/geogebra/cles_pairwise_community.ggb]]
> >
> > 模拟改编自 Samuel Merk 的 [Visualisierung Effektstärke CLES/PS](https://www.geogebra.org/m/FUDmaUrt)，本地版本调整中文标签和卡片布局，并将平局按 0.5 计入以对应上式；采用 [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/)。Created with [GeoGebra®](https://www.geogebra.org/)。

> [!software-impl] 软件实现
> - **数据要求** 参数法需要各组标准化均值差 $d$（或均值、标准差与样本量）；非参数法需要两组原始个体观测向量。
> - **核心包或命令** R 语言使用 `stats::pnorm()`、`stats::wilcox.test()` 与 `effectsize` 包；Python 使用 `scipy.stats.norm.cdf` 与 `scipy.stats.mannwhitneyu`。
> - **实现流程** 先检验数据分布正态性与方差齐性；符合假定时用 $\Phi(d/\sqrt{2})$（方差不齐时采用异方差分母），偏态或有序数据直接调用 Mann-Whitney $U$ 除以 $n_E \cdot n_C$，并输出自助法置信区间。
> - **报告标准** 明确报告对照方向（何组为比较基准）、参数或非参数估计方法、对应样本量与估计区间，并核查结果严格处于 $0\%$ 至 $100\%$ 之间（[[Argument_Bergeron_2017_MJE|Bergeron & Rivard, 2017, pp. 239–240]]）。

> [!formula] R 与 Python 计算骨架
> ```R
> # 参数法：从 Cohen's d 转换 CLES（方差齐性假定）
> d_to_cles <- function(d) {
>   pnorm(d / sqrt(2))
> }
>
> # 非参数法：从原始样本数据直接计算经验 CLES
> empirical_cles <- function(group_e, group_c) {
>   u_stat <- wilcox.test(group_e, group_c)$statistic
>   cles <- u_stat / (length(group_e) * length(group_c))
>   return(as.numeric(cles))
> }
>
> # 验证基准
> d_to_cles(0.40) # 输出 0.6114 (61.14%)
> ```
>
> ```python
> import numpy as np
> from scipy.stats import norm, mannwhitneyu
>
> def parametric_cles(d: float) -> float:
>     return float(norm.cdf(d / np.sqrt(2)))
>
> def nonparametric_cles(group_e: np.ndarray, group_c: np.ndarray) -> float:
>     u_stat, _ = mannwhitneyu(group_e, group_c, alternative="greater")
>     return float(u_stat / (len(group_e) * len(group_c)))
>
> # 验证基准
> print(f"CLES for d=0.40: {parametric_cles(0.40):.4f}") # 0.6114
> ```

> [!method-stack] 变量与诊断
> - **数据结构** 独立双样本实验数据、[[Quasi-Experimental Designs|准实验设计]]分组测量数据，或[[Meta-analysis|元分析]]汇总的标准化均值差向量。
> - **变量** 组别指示[[Independent Variable|自变量]]（处理组 vs 对照组）与连续型或有序[[Dependent Variable|因变量]]得分。
> - **识别假设** 两组观测彼此独立且服从各自总体随机抽样；参数映射假定组内得分正态分布且通常假定方差齐性。
> - **诊断与检验** 核查正态性（Q-Q 图、Shapiro-Wilk 检验）与方差齐性（Levene 检验），校验比较基准方向一致，并执行值域公理检查以防算术错误（[[Argument_Bergeron_2017_MJE|Bergeron & Rivard, 2017, pp. 239–240]]）。

---

> [!method-fit] 适用判断
> - **适合使用** 需要向非统计学专业公众、一线中小学教师或教育行政决策者直观传达两组相对优势概率的场景（[[Argument_Bergeron_2017_MJE|Bergeron & Rivard, 2017, p. 239]]）。
> - **谨慎使用** 原始数据呈现极端双峰或显著厚尾偏态，或两组样本方差悬殊时，应改用非参数秩次估计或异方差分母替代标准正态简化公式。
> - **不适合使用** 试图度量绝对知识掌握量或学业达标率的[[Research Question|研究问题]]，或对未控制混淆变量的非实验数据直接作出因果宣称。

> [!ref-table]- 参照基准与阈值
> | 情境 | 参照值 | 来源 |
> |---|---|---|
> | 无差异基线（$d = 0.00$；解释方差 $R^2 = 0.0\%$） | $\text{CLES} = 50.0\%$ | [[Argument_Bergeron_2017_MJE\|Bergeron and Rivard (2017, pp. 239–240)]] |
> | 小效应参照（$d = 0.20$；解释方差 $R^2 = 1.0\%$） | $\text{CLES} = 55.6\%$ | [[Argument_Bergeron_2017_MJE\|Bergeron and Rivard (2017, pp. 239–240)]] |
> | 教育经验关节点参照（$d = 0.40$；解释方差 $R^2 = 3.8\%$） | $\text{CLES} = 61.1\%$ | [[Argument_Bergeron_2017_MJE\|Bergeron and Rivard (2017, pp. 239–240)]] |
> | 中等偏上效应参照（$d = 0.60$；解释方差 $R^2 = 8.3\%$） | $\text{CLES} = 66.4\%$ | [[Argument_Bergeron_2017_MJE\|Bergeron and Rivard (2017, pp. 239–240)]] |
> | 大效应参照（$d = 0.80$；解释方差 $R^2 = 13.8\%$） | $\text{CLES} = 71.4\%$ | [[Argument_Bergeron_2017_MJE\|Bergeron and Rivard (2017, pp. 239–240)]] |
> | 高效应阶梯参照（$d = 1.00 / 1.20 / 1.40$；$R^2 = 20.0\% / 26.5\% / 32.9\%$） | $\text{CLES} = 76.0\% / 80.2\% / 83.9\%$ | [[Argument_Bergeron_2017_MJE\|Bergeron and Rivard (2017, pp. 239–240)]] |
> | 极高效应渐近参照（$d = 2.00 / 3.00$；$R^2 = 50.0\% / 69.2\%$） | $\text{CLES} = 92.1\% / 98.3\%$ | [[Argument_Bergeron_2017_MJE\|Bergeron and Rivard (2017, pp. 239–240)]] |

---

> [!method-limits] 方法局限
> - **测量与分布偏误** 参数映射严格依赖两组正态分布与方差齐性前提，显著偏态或方差不齐时将扭曲实际超越概率；且在缺乏严格[[Random Assignment|随机分配]]时无法保障因果推论成立。
> - **可比边界** 数值大小与正负方向完全依附隐含比较基线，若对比基准组反转（例如将富裕对贫困反转为贫困对富裕），CLES 会由高胜出率骤变为低胜出率，跨研究比较必须核查参照组设定（[[Argument_Bergeron_2017_MJE|Bergeron & Rivard, 2017, p. 240]]）。
> - **误用风险与极值压缩** 当 $d > 2.0$ 时 CLES 渐近逼近 $98\%–99\%$，对超高效应量之间的阶梯分化不敏感；同时缺乏全程统计质控与对照表核查时易出现违背概率公理的算术崩溃，例如《[[Visible Learning|可见的学习]]》英文初版汇总附录曾刊出负百分比与超过 $100\%$ 的无效概率（[[Argument_Bergeron_2017_MJE|Bergeron & Rivard, 2017, p. 239]]）。
> - **补救方式** 引入专业统计人员全程介入研究设计与核算以防范罗纳德·费希尔（Ronald Fisher）所警示的事后统计尸检困境，偏态数据时改用非参数 Mann-Whitney $U$ 估计量，并建立基准对照表强制复核值域（[[Argument_Bergeron_2017_MJE|Bergeron & Rivard, 2017, p. 245]]）。例如德文版《[[German Translation of Visible Learning|让学习可见]]》编译修订团队在发现英文初版传抄与核算误差后，与[[John Hattie|哈蒂]]合作逐项重新校正了全书所有 CLE 数值（[[Argument_Beywl_Zierer_2014_TranslationAndRevision|Beywl & Zierer, 2014, p. 156]]）。

> [!critique-method] 《可见的学习》CLE 初版计算失误与德文版联合修订记录
> - **初版概率公理崩溃** 挪威方法学者托普霍尔（Topphol, 2012）审读《可见的学习》（2009）汇总附录时，查出多处负百分比及大于 $100\%$ 的不可能 CLE 概率，伯杰龙与里瓦尔据此指出此类初等算术失误暴露了研究流程缺乏统计专家把关（[[Argument_Bergeron_2017_MJE|Bergeron & Rivard, 2017, p. 239]]）。
> - **德文版联合重校** 2013 年出版的德译修订本《让学习可见》针对英文原著的统计传递瑕疵开展全面修订，译校团队与哈蒂本人共同核对并修正了全书全部 CLE 数值，同时重绘 138 幅气压计图形以减轻误读（[[Argument_Beywl_Zierer_2014_TranslationAndRevision|Beywl & Zierer, 2014, pp. 156–157]]）。

---

> [!entry-map] 相关条目
>
> | 条目 | 类型 | 关系 |
> |:-----|:-----|:-----|
> | [[Effect Size]] | 上位方法 | 普通语言效应量属于效应量家族中面向概率解释的核心派生测度。 |
> | [[Effect Size Conversion]] | 支撑方法 | 提供标准化均值差、相关系数与 CLES 之间跨尺度换算的完整数学模型。 |
> | [[Meta-analysis]] | 应用场景 | 二阶证据合成中将技术化统计量翻译为实践者通用[[Discourse\|话语]]的常用工具。 |
> | [[Standard Error]] | 诊断检验 | 评估 CLES 估计精度的基础抽样离散指标。 |

---

> [!evidence-grid-a] 相关研究索引
> - [[Argument_Bergeron_2017_MJE|Bergeron and Rivard (2017)]] — 依托概率公理与比较基线理论，剖析《可见的学习》英文初版 CLES 计算崩溃与统计质控缺失（pp. 238–240）。
> - [[Argument_Beywl_Zierer_2014_TranslationAndRevision|Beywl and Zierer (2014)]] — 记述《让学习可见》德译修订团队与哈蒂协作重新校正英文原著全部 CLE 数值的过程（pp. 156–157）。
> - [[Argument_Hattie_Hamilton_2020_Corwin|Hattie and Hamilton (2020b)]] — 承认 2009 年版附录 CLES 栏位错位编码失误，并宣布最新版《可见的学习》已全面移除该指标（pp. 14–15）。
