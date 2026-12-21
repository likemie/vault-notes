---
title: Sobel-Goodman Mediation Test
aliases:
  - Sobel–Goodman 中介效应检验
  - Sobel-Goodman 检验
  - Sobel Test
  - Sobel 检验
summary: "一种基于回归系数乘积与其渐近标准误之比的参数化中介效应检验方法，用于判断自变量通过中介变量影响因变量的间接效应是否显著，并可计算中介效应占总效应的比重。"
type: method
method_type: quantitative
method_family: "quantitative"
method_related_count: 18
method_related_level: 1
method_related_stars: "⭐"
method_related_color: "#dcfce7"
cssclasses:
  - method-manual
tags:
  - method/quantitative
  - method/statistical
  - mediation-analysis
  - mechanism-test
related_concepts:
  - "[[Independent Variable]]"
  - "[[Variable]]"
  - "[[Dependent Variable]]"
  - "[[Null Hypothesis]]"
  - "[[EST Integrated Development]]"
  - "[[Total Factor Productivity]]"
  - "[[Unit of Analysis]]"
  - "[[Fade-out Effect]]"
related_theories: []
related_methods:
  - "[[Standard Error]]"
  - "[[Fixed-Effect Model]]"
  - "[[Bootstrap Resampling]]"
  - "[[Causal Modeling]]"
  - "[[Analytic Framework]]"
  - "[[Confidence Interval]]"
  - "[[Sample Size Determination]]"
  - "[[Robust Standard Error]]"
  - "[[Multiple Regression]]"
related_instruments: []
related_persons: []
related_facts: []
related_arguments:
  - "[[Argument_Zhao_Li_2026_EDR]]"
confidence: medium
status: active
created: 2026-12-20
updated: 2026-12-21
---

---

> [!def] Sobel-Goodman Mediation Test
> Sobel–Goodman 中介效应检验（Sobel-Goodman Mediation Test）是一种用于检验间接传导路径显著性的参数统计方法。在经典三步回归框架下，该方法先分别估计[[Independent Variable|自变量]]对中介[[Variable|变量]]的路径系数 $a$ 与控制自变量后中介变量对[[Dependent Variable|因变量]]的路径系数 $b$，再以乘积 $ab$ 度量间接效应大小，并结合 Goodman 或 Aroian [[Standard Error|标准误]]公式构造 $z$ 统计量检验[[Null Hypothesis|原假设]] $H_0: ab = 0$，最后以 $ab / c$ 计算中介效应占总效应的比重。[[Argument_Zhao_Li_2026_EDR|(赵心慧和李志明, 2026)]]

> [!method-scope] 方法范围
> - **测量或估计对象** 自变量经由特定机制变量作用于结果变量的间接效应（例如[[EST Integrated Development|教育科技人才一体发展]]通过[[Total Factor Productivity|全要素生产率]]驱动经济增长的传导份额）。
> - **问题类型** 传导机制检验与总效应分解。
> - **[[Unit of Analysis|分析单位]]** 截面个体、组织或纵向面板中的国家/地区年度观测单元。
> - **输入数据** 包含自变量 $X$、中介变量 $M$、因变量 $Y$ 及控制协变量的定量样本。
> - **输出形式** 间接效应估计值 $ab$、直接效应 $c'$、总效应 $c$、Sobel/Goodman $z$ 值与 $p$ 值，以及中介效应占比 $ab / c$。

---

> [!method-position] 方法定位
> - **识别前提** 要求路径 $a$ 与路径 $b$ 的估计均无严重未观测混杂；在观测面板数据中，控制双向[[Fixed-Effect Model|固定效应]]虽可吸收非时变国别特征，但仍无法完全排除中介变量本身的内生性风险。
> - **研究者判断** 中介变量的理论选定、是否并行汇报直接与间接效应以及是否对显著性结果补充非参数抽样校验（如 [[Bootstrap Resampling|Bootstrap]]），均需研究者论证。
> - **有效性标准** 要求间接效应在理论方向上与机制假说一致，且在统计上达到预设显著水平（例如 $p < 0.05$ 或 $p < 0.10$）。
> - **不声称回答的问题** 统计意义上的显著中介系数本身不等同于严格因果机制识别；若存在同时影响 $M$ 与 $Y$ 的遗漏变量，估计出的中介份额会出现偏误。

> [!method-stack] 方法层级
> - **上位方法** 机制分析与[[Causal Modeling|因果建模]]中的中介效应[[Analytic Framework|分析框架]]。
> - **前置步骤** 总效应回归方程估计（确认 $X$ 对 $Y$ 的基准效应 $c$ 显著）、控制变量的理论设定。
> - **变体与扩展** 标准 Sobel 检验（略去二阶方差项）、Goodman-1 与 Goodman-2 修正方差公式、非参数 Bootstrap [[Confidence Interval|置信区间]]检验。

---

> [!formula-set]- 公式链总览
> ```mermaid
> flowchart LR
>   A["总效应方程<br>Y ~ X (系数 c)"] --> B["路径 a 方程<br>M ~ X (系数 a)"]
>   B --> C["直接效应方程<br>Y ~ X + M (系数 c', b)"]
>   C --> D["间接效应 ab<br>与 Goodman 标准误 SE_ab"]
>   D --> E["z 检验与中介占比 ab / c"]
> ```

> [!formula-step] 步骤一　三步线性回归方程分解
> $$Y = i_1 + c X + \gamma_1' W + e_1$$
> $$M = i_2 + a X + \gamma_2' W + e_2$$
> $$Y = i_3 + c' X + b M + \gamma_3' W + e_3$$
>
> **这个公式在做什么** 将自变量 $X$ 对因变量 $Y$ 的总效应 $c$ 分解为经由中介变量 $M$ 传导的间接效应 $ab$ 与控制 $M$ 后剩余的直接效应 $c'$（在线性模型中满足 $c = c' + ab$）。[[Argument_Zhao_Li_2026_EDR|(赵心慧和李志明, 2026)]]
>
> **符号说明** $a$ 为 $X$ 对中介 $M$ 的回归系数；$b$ 为控制 $X$ 后 $M$ 对 $Y$ 的回归系数；$c'$ 为控制 $M$ 后的直接效应；$W$ 为协变量或固定效应。
>
> **数学直觉** 若 $X$ 显著推动 $M$，且 $M$ 显著带动 $Y$，同时控制 $M$ 后 $X$ 对 $Y$ 的直接系数明显下降，则表明部分总效应是通过 $M$ 传递实现的。
>
> > [!formula-reading] 结果解读与注意事项
> > | 类型 | 要点 | 说明 |
> > |---|---|---|
> > | 读法 | 直接[[Fade-out Effect\|效应衰减]] | 在教育科技人才一体发展研究中，基准总效应为 `0.524***`；控制传统 TFP 后直接系数降至 `0.277**`，控制福利相关 TFP 后降至 `0.348***`。[[Argument_Zhao_Li_2026_EDR\|(赵心慧和李志明, 2026)]] |
> > | 注意 | [[Sample Size Determination\|样本量]]一致性 | 计算 $c = c' + ab$ 与中介占比时，应尽量确保三步方程使用相同观测样本（如因中介数据源截止年份不同导致样本缩减，需明确标注）。 |

> [!formula-step] 步骤二　Sobel–Goodman 检验统计量与中介占比
> $$z = \frac{a \cdot b}{SE_{ab}}, \qquad SE_{\text{Sobel}} = \sqrt{b^2 s_a^2 + a^2 s_b^2}, \qquad SE_{\text{Goodman-1}} = \sqrt{b^2 s_a^2 + a^2 s_b^2 - s_a^2 s_b^2}$$
> $$\text{中介效应占比} = \frac{a \cdot b}{c}$$
>
> **这个公式在做什么** 利用路径系数 $a, b$ 及其[[Standard Error|标准误]] $s_a, s_b$ 计算乘积项 $ab$ 的渐近标准误与正态 $z$ 统计量，检验间接效应是否显著异于零，并度量间接通道解释总效应的百分比。[[Argument_Zhao_Li_2026_EDR|(赵心慧和李志明, 2026)]]
>
> **符号说明** $s_a, s_b$ 分别为系数 $a, b$ 的估计标准误；$SE_{ab}$ 为间接效应乘积的标准误；$ab/c$ 为中介效应占比。
>
> **数学直觉** 即使 $a$ 与 $b$ 各自服从正态分布，两者乘积 $ab$ 在小样本下往往呈现偏态。Sobel 公式用一阶泰勒展开近似其方差，Goodman 修正项进一步扣除了或加上了二阶交叉方差项 $s_a^2 s_b^2$。
>
> > [!example]- 手算示例
> > 设某回归估计得 $a = 0.25$（$s_a = 0.05$）、$b = 0.60$（$s_b = 0.05$），总效应 $c = 0.50$（示例数据）。则间接效应 $ab = 0.15$，占比 $0.15/0.50 = 30\%$，$SE_{\text{Sobel}} = \sqrt{0.36\times 0.0025 + 0.0625\times 0.0025} \approx 0.0325$，$z \approx 4.62$。
>
> > [!formula-reading] 结果解读与注意事项
> > | 类型 | 要点 | 说明 |
> > |---|---|---|
> > | 读法 | 占比解读 | 传统 TFP 的 Sobel–Goodman 中介效应为 `0.247***`（占比 `47.1%`），福利相关 TFP 为 `0.176*`（占比 `33.6%`）。两者各自在单中介方程下测算，份额不可直接相加。[[Argument_Zhao_Li_2026_EDR\|(赵心慧和李志明, 2026)]] |
> > | 注意 | 小样本偏态 | 乘积 $ab$ 分布在大样本下趋近正态，但在小样本下正态近似可能检验功效偏低，宜辅以 Bootstrap 置信区间。 |

> [!software-impl] 软件实现
> - **数据来源** 截面调研或纵向面板回归数据集。
> - **核心包或命令** Stata 可用 `sgmediation` / `sgmediation2` 命令；R 可结合 `mediation` 或 `lavaan`；Python 可通过 `statsmodels` 依次拟合三步回归并直接按公式计算。
> - **实现流程** 先核查三步方程的样本一致性、依次拟合 $M \sim X$ 与 $Y \sim X + M$（含控制变量与固定效应）、提取系数与[[Robust Standard Error|稳健标准误]]、计算间接效应与 $z$ 统计量及中介占比。
> - **报告标准** 汇报路径 $a$、$b$、直接效应 $c'$、间接效应 $ab$ 及其标准误或 $p$ 值、中介效应占比以及各回归方程样本量。

> [!method-stack] 变量与诊断
> - **数据结构** 横截面或面板数据（通常嵌入双向固定效应）。
> - **变量** 自变量 $X$、中介变量 $M$、因变量 $Y$ 及控制变量。
> - **识别假设** 序贯可忽略性假设（不存在同时混淆 $M$ 与 $Y$ 的未观测变量）；大样本正态渐近假设。
> - **诊断与检验** 检查控制 $M$ 前后样本量是否一致；核查 $ab$ 与 $c'$ 是否同号（避免将“遮掩效应”误报为常规中介）；必要时用 Bootstrap 复核显著性。

---

> [!method-fit] 适用判断
> - **适合使用** 大样本线性[[Multiple Regression|多元回归]]或面板模型中，检验单一或多个理论清晰的中介传导机制并估算贡献份额。[[Argument_Zhao_Li_2026_EDR|(赵心慧和李志明, 2026)]]
> - **谨慎使用** 小样本数据（$ab$ 乘积分布偏态较重）或中介变量自身存在严重反向因果与测量误差的情形。
> - **不适合使用** 当 $X \to M$ 或 $M \to Y$ 的关系高度非线性，或需要同时识别复杂潜变量多重反馈网络时。

---

> [!method-limits] 方法局限
> - **正态近似偏差** Sobel 与 Goodman 检验均假设 $ab$ 服从正态分布，在有限小样本中统计功效低于非参数 Bootstrap 法。
> - **中介内生性威胁** 在观测数据回归中将 $M$ 直接纳入结果方程可能引入“坏控制变量”（Bad Control）偏误，使直接效应 $c'$ 与间接效应 $ab$ 的因果解释受限。
> - **多通道不可简单加总** 若分别在两个独立方程中检验两个高度相关的中介变量（如传统 TFP 与福利相关 TFP），各自汇报的占比存在重叠，不能直接相加为总解释比例。
> - **补救方式** 配合 Bootstrap 置信区间检验，明确区分“统计传导份额”与“严格因果中介”，并在讨论中坦诚披露样本缩减与内生性边界。

---

> [!entry-map] 相关条目
>
> | 条目 | 类型 | 关系 |
> |:-----|:-----|:-----|
> | [[Total Factor Productivity]] | 典型中介 | 在教育科技人才一体发展经济增长研究中被检验的两条核心中介通道。 |
> | [[Fixed-Effect Model]] | 协同模型 | 为三步回归提供控制个体与年份固定效应的估计基础。 |
> | [[Standard Error]] | 核心输入 | 检验统计量依赖路径系数标准误 $s_a, s_b$ 计算乘积方差。 |
> | [[Causal Modeling]] | 上位框架 | 将路径分解与机制检验置于更广泛的因果图与结构方程体系之中。 |

---

> [!evidence-grid-a] 相关研究索引
> - [[Argument_Zhao_Li_2026_EDR|赵心慧和李志明 (2026)]] — 在双向固定效应框架下采用 Sobel–Goodman 检验验证传统 TFP（间接效应 `0.247***`、占比 `47.1%`）与福利相关 TFP（间接效应 `0.176*`、占比 `33.6%`）的中介传导通道。
