---
title: "Hedges' g"
aliases:
  - "Hedges g"
  - "赫奇斯 g"
  - "无偏标准化均值差"
summary: "在科恩 d 基础上引入小样本偏差校正因子的标准化均值差统计量，消除小样本下合并标准差对总体效应量的高估偏差，广泛用于元分析与跨研究效果量合成"
type: method
method_type: quantitative
method_family: "quantitative"
method_related_count: 35
method_related_level: 3
method_related_stars: "💎"
method_related_color: "#dcfce7"
cssclasses:
  - method-manual
tags:
  - method/quantitative
  - method/statistical
related_concepts:
  - "[[Dependent Variable]]"
  - "[[Academic Achievement]]"
  - "[[Student Attitude]]"
  - "[[Unit of Analysis]]"
  - "[[Construct Validity]]"
  - "[[Reliability]]"
  - "[[Causality]]"
  - "[[Homophily]]"
  - "[[School Effectiveness]]"
  - "[[Variable]]"
related_theories: []
related_methods:
  - "[[Effect Size]]"
  - "[[Meta-analysis]]"
  - "[[Experimental Research]]"
  - "[[Sample Size Determination]]"
  - "[[Analysis of Variance]]"
  - "[[Standard Error]]"
  - "[[Inverse-Variance Weighting]]"
  - "[[Random Assignment]]"
  - "[[Effect Size Conversion]]"
  - "[[Meta-meta-analysis]]"
  - "[[Confidence Interval]]"
  - "[[Fixed-Effect Model]]"
  - "[[Random-Effects Model]]"
  - "[[Cluster Randomized Trials]]"
  - "[[Pretest-Posttest Control Group Design]]"
  - "[[Intraclass Correlation Coefficient]]"
  - "[[Covariate Adjustment]]"
  - "[[Cluster Sampling]]"
  - "[[Pre-test and Post-test]]"
  - "[[Baseline Standardized Mean Difference]]"
  - "[[Common Language Effect Size]]"
  - "[[Random Sampling]]"
related_instruments: []
related_persons:
  - "[[Gene Glass]]"
  - "[[John Hattie]]"
related_facts: []
related_arguments:
  - "[[Argument_Hattie_1992_AJE]]"
confidence: high
status: active
created: 2026-12-18
updated: 2026-12-18
---

---

> [!def] Hedges' g
> 赫奇斯 $g$（Hedges' $g$）是一种经过小样本偏差校正的标准化均值差[[Effect Size|效应量]]统计量。它以实验组与对照组均值之差除以合并样本标准差得到的未校正[[Effect Size|效应量]]为基础，再乘以仅依赖自由度的小样本校正因子 $J(\nu)$，输出近似无偏的总体标准化均值差估计值，主要用于[[Meta-analysis|元分析]]及小样本实验比较。[[Argument_Hattie_1992_AJE|(Hattie, 1992, p. 6)]]; Hedges (1981)

> [!method-scope] 方法范围
> - **测量或估计对象** 两组独立样本在连续[[Dependent Variable|结果变量]]上的标准化均值差异（如[[Academic Achievement|学业成就]]或[[Student Attitude|态度]]得分），属于[[Effect Size|效应量]]的核心指标之一。
> - **问题类型** 组间差异比较、干预效果量测度与跨研究定量合成。
> - **[[Unit of Analysis|分析单位]]** 单个[[Experimental Research|实验研究]]（用于计算单研究效应量）或跨研究合成数据集（用于[[Meta-analysis|元分析]]汇总）。
> - **输入数据** 实验组与对照组的样本均值（$M_e, M_c$）、样本标准差（$s_e, s_c$）及各自[[Sample Size Determination|样本量]]（$n_e, n_c$）；或由 $t$ 检验、[[Analysis of Variance|方差分析]]（ANOVA）及重复测量统计量转换而来的等效参数。
> - **输出形式** 无量纲连续实数估计值 $g$（常配套输出抽样方差 $\operatorname{Var}(g)$ 与[[Standard Error|标准误]] $SE(g)$）。

> [!citation-card] 统计学定义与偏差校正公式
> 统计上，效应量可表示为 $(M_e - M_c)/s \times (1 - 3/(4N - 9))$，其中 $M_e$ 为实验组均值，$M_c$ 为对照组均值，$s$ 为合并样本标准差，$N$ 为实验组与对照组总样本量（含两组的被试数）；公式后半部分用于降低标准化均值差的估计偏差。[[Argument_Hattie_1992_AJE|(Hattie, 1992, p. 6)]]; Hedges and Olkin (1985, p. 79)
>
> *Statistically an effect-size can be calculated as $(M_e - M_c)/s \times (1 - 3/(4N - 9))$, where $M_e$ is the mean of the experimental group, $M_c$ is the mean of the control group, $s$ is the pooled sample standard deviation... the second part of the equation reduces the bias of the standardised mean difference.*

---

> [!method-position] 方法定位
> - **[[Construct Validity|构念效度]]** 反映两组均值在合并标准差尺度上的相对分离幅度，消除原始量表单位差异；但该指标本身不区分测量工具的[[Reliability|信度]]衰减或分布偏态。
> - **研究者判断** 需由研究者选定合并标准差形式（两组等方差假设下的合并标准差，或仅用对照组标准差）、自由度口径以及校正因子采用精确伽马函数还是封闭近似式。
> - **有效性标准** 估计量在小样本下的无偏性、抽样方差的准确性，以及是否配合[[Inverse-Variance Weighting|逆方差加权]]（[[Inverse-Variance Weighting|Inverse-Variance Weighting]]）进入高阶合成。
> - **不声称回答的问题** 标准化均值差仅量化组间差异幅度，无法单独确立[[Causality|因果关系]]（因果推断取决于[[Random Assignment|随机分组]]或准实验识别设计），亦不能直接等同于成本效益优劣。

> [!method-stack] 方法层级
> - **上位方法** [[Effect Size|效应量]]与[[Meta-analysis|元分析]]。
> - **前置步骤** 从原始研究提取均值、标准差与样本量，或通过[[Effect Size Conversion|效应量转换]]从 $t$ 值、$F$ 值换算初始标准化均值差。
> - **变体与扩展**
>   - **精确伽马校正形式** 以伽马函数 $\Gamma(\cdot)$ 定义精确无偏因子 $J(\nu)$，适用于极小自由度场景。
>   - **Hedges (1981) 封闭近似形式** 以 $1 - \frac{3}{4\nu - 1}$ 近似 $J(\nu)$，计算简便且在常见样本量下精度极高。

> [!dev-timeline] 方法演变
> - **1977–1981 — 揭示小样本正偏误并提出 $J$ 因子校正** 针对[[Gene Glass|吉恩·格拉斯]]（Glass, 1977）及科恩（Cohen, 1977）标准化均值差在小样本下因样本标准差有偏而系统高估总体效应量的问题，拉里·赫奇斯（Larry V. Hedges）推导出精确伽马校正因子与封闭近似式，确立近似无偏估计量 $g$。Hedges (1981)
> - **1985 — 系统化融入元分析统计体系** 赫奇斯与英格拉姆·奥尔金（Ingram Olkin）系统阐述 $g$ 的渐近抽样方差、加权合成与[[Homophily|同质性]]检验，使其成为教育与社会科学元分析的标准指标之一。Hedges and Olkin (1985, p. 79)
> - **1992 — 应用于教育[[Meta-meta-analysis|二阶元分析]]连续体** [[John Hattie|约翰·哈蒂]]在构建涵盖 134 项元分析的[[School Effectiveness|学校效能]]连续体时，显式采用 Hedges and Olkin (1985) 纠偏公式界定效应量标尺。[[Argument_Hattie_1992_AJE|(Hattie, 1992, p. 6)]]

---

> [!formula-set]- 公式链总览
> ```mermaid
> flowchart LR
>   A["组均值、标准差与样本量"] --> B["合并标准差 s_pooled"]
>   B --> C["未校正效应量 d"]
>   C --> D["乘以小样本校正因子 J(ν)"]
>   D --> E["Hedges' g 与抽样方差 Var(g)"]
> ```

> [!formula-step] 步骤一　计算合并标准差与未校正标准化均值差 $d$
> $$d = \frac{M_e - M_c}{s_{\text{pooled}}}, \qquad s_{\text{pooled}} = \sqrt{\frac{(n_e - 1)s_e^2 + (n_c - 1)s_c^2}{n_e + n_c - 2}}$$
>
> **这个公式在做什么** 以实验组与对照组的自由度加权合并样本方差开方得到共同尺度 $s_{\text{pooled}}$，将两组均值差转化为标准差单位。Hedges and Olkin (1985)
>
> **符号说明**
> - $M_e, M_c$：实验组与对照组的样本均值。
> - $s_e, s_c$：实验组与对照组的样本标准差。
> - $n_e, n_c$：实验组与对照组的样本量（总样本量 $N = n_e + n_c$）。
>
> **数学直觉** 假定两组总体方差齐性时，按自由度 $(n_i - 1)$ 加权合并两组方差比单组标准差更稳定，且消除了量纲差异。

> [!formula-step] 步骤二　应用小样本偏差校正因子 $J(\nu)$ 得到 $g$
> $$g = J(\nu) \times d, \qquad J(\nu) = \frac{\Gamma(\nu / 2)}{\sqrt{\nu / 2}\,\Gamma((\nu - 1)/2)} \approx 1 - \frac{3}{4\nu - 1} = 1 - \frac{3}{4N - 9}$$
>
> **这个公式在做什么** 对未校正的 $d$ 乘以小于 $1$ 的收缩因子 $J(\nu)$，消除小样本下样本标准差低估总体标准差所造成的正偏误。[[Argument_Hattie_1992_AJE|(Hattie, 1992, p. 6)]]; Hedges (1981)
>
> **符号说明**
> - $\nu$：两组独立样本的自由度，通常为 $\nu = n_e + n_c - 2 = N - 2$。
> - $J(\nu)$：赫奇斯偏差校正因子，始终满足 $0 < J(\nu) < 1$（当 $\nu > 1$ 时）。
> - $\Gamma(\cdot)$：伽马函数。
>
> **数学直觉** 样本标准差作为总体标准差的估计具有向下偏误，位于分母时会导致 $d$ 系统偏大；当总样本量 $N$ 增大时，$3/(4N - 9) \to 0$，$J(\nu)$ 趋近于 $1$，$g$ 与 $d$ 趋于一致。
>
> > [!example]- 手算示例
> > 设某教学实验（自拟示例）中实验组 $n_e = 12, M_e = 82, s_e = 8$，对照组 $n_c = 12, M_c = 76, s_c = 8$（总样本量 $N = 24$，自由度 $\nu = 22$）：
> > 1. 合并标准差 $s_{\text{pooled}} = \sqrt{\frac{11 \times 64 + 11 \times 64}{22}} = 8$。
> > 2. 未校正效应量 $d = \frac{82 - 76}{8} = 0.75$。
> > 3. 校正因子 $J(22) \approx 1 - \frac{3}{4(24) - 9} = 1 - \frac{3}{87} \approx 0.9655$。
> > 4. 校正后效应量 $g = 0.75 \times 0.9655 \approx 0.724$（略低于未校正值 $0.75$）。

> [!formula-step] 步骤三　估计抽样方差 $\operatorname{Var}(g)$ 与标准误 $SE(g)$
> $$\operatorname{Var}(g) \approx J^2(\nu)\left[\frac{n_e + n_c}{n_e n_c} + \frac{d^2}{2(n_e + n_c)}\right], \qquad SE(g) = \sqrt{\operatorname{Var}(g)}$$
>
> **这个公式在做什么** 根据各组样本量与效应量大小计算 $g$ 的抽样方差与标准误，为元分析中的[[Inverse-Variance Weighting|逆方差加权]]与[[Confidence Interval|置信区间]]构建提供权重依据。Hedges and Olkin (1985)
>
> **符号说明**
> - $\operatorname{Var}(g)$：Hedges' $g$ 的渐近抽样方差估计值。
> - $SE(g)$：Hedges' $g$ 的[[Standard Error|标准误]]。
>
> **数学直觉** 样本量越大或两组越均衡，第一项 $\frac{n_e + n_c}{n_e n_c}$ 越小；第二项反映效应量本身越大时，分母标准差估计误差对标准化均值差波动的放大作用。
>
> > [!formula-reading] 结果解读与注意事项
> > | 类型 | 要点 | 说明 |
> > |---|---|---|
> > | 读法 | 正负方向与量级 | $g = 0$ 表示两组无均值差异，正值表示实验组高于对照组，负值表示实验组低于对照组；因 $J(\nu) < 1$，$|g|$ 总是略小于未校正的 $|d|$。 |
> > | 注意 | 小样本近似条件 | 近似式 $1 - \frac{3}{4\nu - 1}$ 要求 $\nu > 1$；当总样本量 $N > 50$ 时，$g$ 与 Cohen's $d$ 差异通常小于 $1.6\%$，在大样本研究中两者数值高度接近。 |

> [!software-impl] 软件实现
> - **核心包或命令** R 语言 `metafor::escalc(measure = "SMD", ...)`（默认输出 Hedges' $g$）、`effsize::cohen.d(..., hedges.correction = TRUE)`；Python `pingouin.compute_effsize(..., eftype="hedges")`；Stata `esize twosample ..., hedgesg`。
> - **实现流程** 整理各研究实验组与对照组的样本量、均值与标准差；计算 $g$ 与 $\operatorname{Var}(g)$；若进入元分析，按逆方差权重在[[Fixed-Effect Model|固定效应模型]]或[[Random-Effects Model|随机效应模型]]中合成。
> - **报告标准** 明确说明报告的是经小样本纠偏的 Hedges' $g$（与未校正的 Cohen's $d$ 相区分），同时给出标准误或 $95\%$ 置信区间及所采用的校正公式版本。

> [!formula] Python 计算骨架
> ```python
> import math
>
> def hedges_g(m_e: float, s_e: float, n_e: int, m_c: float, s_c: float, n_c: int) -> tuple[float, float]:
>     df = n_e + n_c - 2
>     s_pooled = math.sqrt(((n_e - 1) * s_e**2 + (n_c - 1) * s_c**2) / df)
>     d = (m_e - m_c) / s_pooled
>     j = 1.0 - 3.0 / (4 * df - 1)
>     g = j * d
>     var_g = (j**2) * ((n_e + n_c) / (n_e * n_c) + (d**2) / (2 * (n_e + n_c)))
>     return g, math.sqrt(var_g)
> ```

> [!method-stack] 数据口径
> - **方差口径** 标准公式假定实验组与对照组总体方差齐性；当两组方差严重不等时，需改用对照组标准差（Glass's $\Delta$）或调整自由度。
> - **设计类型转换** [[Cluster Randomized Trials|整群随机试验]]（[[Cluster Randomized Trials|Cluster Randomized Trials]]）或[[Pretest-Posttest Control Group Design|前后测控制组设计]]（[[Pretest-Posttest Control Group Design|Pretest-Posttest Control Group Design]]）须考虑[[Intraclass Correlation Coefficient|组内相关系数]]（[[Intraclass Correlation Coefficient|Intraclass Correlation Coefficient]]）或基线[[Covariate Adjustment|协变量调整]]，避免直接套用简单独立样本方差公式低估标准误。

---

> [!method-fit] 适用判断
> - **适合使用** 比较两组连续[[Variable|变量]]均值的实验与准实验研究，尤其在单组样本量较小（如 $n < 20$）或开展跨研究[[Meta-analysis|元分析]]合成时。[[Argument_Hattie_1992_AJE|(Hattie, 1992, p. 6)]]; Hedges (1981)
> - **谨慎使用** 两组样本方差差异悬殊、结果变量严重偏态，或涉及[[Cluster Sampling|整群抽样]]与重复测量却未校正设计效应的情形。
> - **不适合使用** 仅报告二分类发生率（宜改用优势比或风险比）或研究间比较的是相关系数而非组间均值差的情形。

> [!ref-table]- 参照基准与阈值
> | 情境 | 参照值 | 来源 |
> |---|---|---|
> | 教育创新对学业成就的典型效应基准（综合 134 项元分析） | $0.40$ | [[Argument_Hattie_1992_AJE\|Hattie (1992, p. 7)]] |
> | 教育项目对情感结果的典型效应基准（2,269 项关联） | $0.22$ | [[Argument_Hattie_1992_AJE\|Hattie (1992, p. 10)]] |
> | 传统大小效应量参考阈值（Cohen 经验法则） | $0.20$（小）、$0.50$（中）、$0.80$（大） | Cohen (1977) |

---

> [!method-limits] 方法局限
> - **方差齐性与正态性依赖** 合并标准差默认两组总体分布近似正态且方差相等；偏态分布或极端异常值会扭曲分母估计。
> - **小样本下的自由度敏感性** 封闭近似式 $1 - \frac{3}{4\nu - 1}$ 在极小样本（如总样本 $N \le 6$）下与精确伽马因子存在轻微误差。
> - **跨设计混合风险** 将仅控制基线的前[[Pre-test and Post-test|后测]]差值效应量与仅后测比较的效应量直接混合合成，会导致分母标准差口径不一致。
> - **补救方式** 极小样本采用精确伽马函数计算 $J(\nu)$；在元分析中统一标准差计算口径，并通过敏感性分析检验离群研究或不同校正方式对汇总结果的影响。

---

> [!entry-map] 相关条目
>
> | 条目 | 类型 | 关系 |
> |:-----|:-----|:-----|
> | [[Effect Size]] | 上位方法 | Hedges' $g$ 属于标准化均值差效应量家族中的小样本无偏估计量。 |
> | [[Meta-analysis]] | 应用场景 | 元分析合成连续结果变量时最常用的标准化效应量指标。 |
> | [[Inverse-Variance Weighting]] | 配套方法 | 依靠 $\operatorname{Var}(g)$ 为各独立研究分配合成权重。 |
> | [[Baseline Standardized Mean Difference]] | 相关方法 | 专门用于量化干预前基线组间均衡度的标准化均值差指标。 |
> | [[Common Language Effect Size]] | 替代解释 | 将标准化均值差转化为[[Random Sampling\|随机抽样]]优胜概率的直观表达方式。 |
> | [[John Hattie]] | 相关学者 | 在教育二阶元分析中采用该纠偏公式构建 $d = 0.40$ 学业基准[[Argument_Hattie_1992_AJE\|（Hattie, 1992）]]。 |

---

> [!evidence-grid-a] 相关研究索引
> - [[Argument_Hattie_1992_AJE|Hattie (1992)]] — 采用 Hedges and Olkin (1985) 小样本纠偏标准化均值差公式合成 134 项元分析（22,155 个效应量），确立学校教育学业基准 $d = 0.40$。
