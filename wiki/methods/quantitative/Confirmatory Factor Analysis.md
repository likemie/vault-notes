---
title: Confirmatory Factor Analysis
aliases:
  - 验证性因子分析
  - CFA
summary: "一种先设定题项与潜在因子的对应关系，再检验模型隐含协方差能否再现样本协方差的多元统计方法，用于量表维度确证、竞争模型比较和结构方程模型的测量部分"
type: method
method_type: quantitative
method_family: "quantitative"
method_related_count: 27
method_related_level: 2
method_related_stars: "⭐⭐"
method_related_color: "#dcfce7"
cssclasses:
  - method-manual
tags:
  - method/quantitative
  - method/model
  - statistics/cfa
  - statistics/sem
  - theme/scale-development
related_concepts:
  - "[[Variable]]"
  - "[[Construct Validity]]"
  - "[[Construct]]"
  - "[[Unit of Analysis]]"
  - "[[Epistemology]]"
  - "[[Epistemological Beliefs]]"
  - "[[Convergent and Discriminant Validity]]"
  - "[[Direct Instruction]]"
  - "[[Teaching for Understanding]]"
  - "[[Co-regulated Learning]]"
related_theories: []
related_methods:
  - "[[Exploratory Factor Analysis]]"
  - "[[Model Fit Indices in SEM and CFA]]"
  - "[[Ordinary Least Squares]]"
  - "[[Measurement Invariance]]"
  - "[[Causal Modeling]]"
  - "[[Sample Size Determination]]"
  - "[[Chi-Squared Test]]"
  - "[[Questionnaire]]"
  - "[[Confidence Interval]]"
  - "[[Standard Error]]"
  - "[[Composite Reliability]]"
  - "[[Internal Consistency]]"
  - "[[Average Variance Extracted]]"
related_instruments:
  - "[[Epistemic and Ontological Cognition Questionnaire]]"
related_persons: []
related_facts: []
related_arguments:
  - "[[Argument_Greene_2010_JEP]]"
  - "[[Argument_Kazanci_Tinmaz_Sezgin_2023_SO]]"
  - "[[Argument_Hogan_2013_ROE]]"
confidence: high
status: active
created: 2026-08-15
updated: 2026-12-20
---

---

> [!def] Confirmatory Factor Analysis
> 验证性因子分析（Confirmatory Factor Analysis, CFA）是在分析前设定潜[[Variable\|变量]]结构，再检验该结构能否再现观测数据协方差的多元统计方法。研究者先规定每个观测指标负载于哪个因子、哪些载荷固定为 0、因子之间与误差之间是否相关；估计程序据此求出因子载荷、因子方差协方差和误差方差，得到模型隐含协方差矩阵 $\Sigma(\theta)$，再以它与样本协方差矩阵 $S$ 的差距计算 $\chi^2$ 统计量和拟合指数。与[[Exploratory Factor Analysis\|探索性因子分析]]（Exploratory Factor Analysis, EFA）相比，CFA 要求题项与因子的对应关系在分析前就已确定，并在估计中把测量误差从指标中分离出来。[[Argument_Greene_2010_JEP|(Greene et al., 2010, p. 236)]]

> [!method-scope] 方法范围
> - **测量或估计对象** 无法直接观测的[[Construct\|构念]]与其观测指标之间的关系，例如[[Epistemological Beliefs\|认识论信念]]或教师[[Research Literacy\|研究素养]]。
> - **问题类型** 测度与模型检验，用于确证量表的维度结构、比较竞争模型，并为[[Causal Modeling\|结构方程模型]]（Structural Equation Modeling, SEM）提供测量模型。
> - **[[Unit of Analysis\|分析单位]]** 个体作答者；模型检验的对象是观测指标的协方差矩阵。
> - **输入数据** 个体层面的题项得分（或协方差矩阵）与预先设定的题项因子对应关系；样本量通常要求 $N > 200$。
> - **输出形式** 非标准化与标准化因子载荷、误差方差、因子相关，以及 $\chi^2$ 检验和 RMSEA、CFI、SRMR 等[[Model Fit Indices in SEM and CFA\|拟合指数]]。

> [!citation-card] 题项与因子关系的检验
> 验证性因子分析检验研究者假设的题项与因子关系，同时剥离指标题项中的误差，从而得到对潜在构念更好的测量。[[Argument_Greene_2010_JEP|(Greene et al., 2010, p. 236)]]
>
> *CFAs test the hypothesized item–factor relations while also disattenuating error from the indicator items, producing better measures of the underlying constructs.*

---

> [!method-position] 方法定位
> - **[[Construct Validity\|构念效度]]** 心理与教育测量中的智力、动机或认识论信念被视为潜变量，只能通过一组观测指标推断。良好拟合说明设定结构能够再现观测协方差，但同一数据可能存在拟合同样好的其他结构；标准化载荷的平方表示该指标被因子解释的方差比例。
> - **研究者判断** 因子数目与题项归属、量纲标识方式（固定一个载荷为 1 或固定因子方差为 1）、估计方法、是否释放误差协方差，以及采用哪套拟合截断值。
> - **有效性标准** 整体拟合（$\chi^2$、RMSEA、CFI、SRMR）、载荷大小与显著性、[[Composite Reliability\|组合信度]]与[[Average Variance Extracted\|平均方差抽取量]]（Average Variance Extracted, AVE），以及与竞争模型的比较结果。
> - **不声称回答的问题** 拟合良好不能证明设定结构是唯一正确的结构，也不能说明构念之间的因果关系；单一群体的 CFA 不检验跨群体可比性，跨性别或跨文化比较需另做[[Measurement Invariance\|测量等值性]]检验。

> [!method-stack] 方法层级
> - **上位方法** 结构方程模型的测量模型部分，为结构路径提供潜变量参数。
> - **前置步骤** 依据理论或 EFA 提出因子结构，完成题项筛选与数据分布诊断。EFA 与 CFA 宜使用两个独立样本，例如教师研究素养量表先在样本 1（$N = 310$）中做 EFA，再在样本 2（$N = 258$）中做 CFA。[[Argument_Kazanci_Tinmaz_Sezgin_2023_SO|(Kazancı Tınmaz & Sezgin, 2023)]]
> - **变体与扩展**
>   - **高阶 CFA** 一阶因子再由二阶因子解释，用于检验几个分维度是否共享一个总体构念。[[Argument_Kazanci_Tinmaz_Sezgin_2023_SO|(Kazancı Tınmaz & Sezgin, 2023, p. 9)]]
>   - **多组 CFA** 在不同群体中依次约束载荷、截距与误差方差，检验形态、弱、强与严格等值，详见 [[Measurement Invariance]]。
>   - **[[Item Parceling\|题项打包]]** 以题项组合作为指标，减少待估参数，适合大型复杂模型。[[Argument_Hogan_2013_ROE|(Hogan et al., 2013, p. 62)]]
>   - **[[Factor Mixture Modeling\|因子混合模型]]** 在因子模型中加入潜在类别，用于识别作答模式不同的亚群体。
>   - **类别数据估计** 题项为有序类别时，以加权最小二乘均值方差校正法（Weighted Least Squares Mean and Variance Adjusted, WLSMV）代替最大似然估计。

---

> [!proc] 通用程序
> 1. 根据理论或前期 EFA 设定测量模型，写明题项与因子的对应关系、因子之间的协方差，以及有依据的误差协方差。
> 2. 收集独立样本，检查缺失值与分布形态，按数据类型选择估计方法。
> 3. 估计模型，检查是否出现负误差方差或大于 1 的标准化载荷等不当解。
> 4. 评价整体拟合与局部残差；拟合不佳时参考修正指数（Modification Indices, MI），只在题项内容支持时修改模型，并与竞争模型比较。
> 5. 报告因子载荷、误差方差、整体拟合指数与全部修改步骤。

> [!formula-set]- 公式链总览
> ```mermaid
> flowchart LR
>   A["理论或 EFA 设定题项归属"] --> B["测量方程 y = Λη + ε"]
>   B --> C["模型隐含协方差 Σ(θ)"]
>   C --> D["识别与自由度 df"]
>   S["样本协方差 S"] --> E["ML 估计与 χ² 检验"]
>   D --> E
>   E --> F["近似拟合 RMSEA / CFI"]
>   E --> G["残差汇总 SRMR"]
>   F --> H["竞争模型比较与修正"]
>   G --> H
> ```

> [!formula-step] 步骤一　测量方程与模型隐含协方差
> $$y_i = \Lambda \eta_i + \varepsilon_i \quad \Longrightarrow \quad \Sigma(\theta) = \Lambda \Phi \Lambda^{\top} + \Theta$$
>
> **这个公式在做什么** 规定每个观测指标由潜因子与测量误差两部分构成，并由此推出模型对全部指标方差和协方差的预测值。
>
> **符号说明**
> - $y_i$：个体 $i$ 在 $p$ 个观测指标上的得分向量。
> - $\Lambda$：$p \times m$ 因子载荷矩阵，未设定的载荷固定为 0。
> - $\eta_i$：潜因子向量；$\Phi$ 为因子方差协方差矩阵。
> - $\varepsilon_i$：测量误差向量；$\Theta$ 为误差方差协方差矩阵，通常设为对角阵。
>
> **数学直觉** 模型假定误差与因子不相关、误差之间也不相关，因此两个指标之间的协方差只能经由共同因子产生。同一因子下两个指标的协方差为 $\lambda_j \lambda_k \phi$；标准化后两指标的相关等于载荷乘积 $\lambda_j \lambda_k$，每个指标的方差分解为共同部分 $\lambda_j^2$ 和误差部分 $\theta_j = 1 - \lambda_j^2$。设定的载荷模式若正确，$\Sigma(\theta)$ 应接近样本协方差 $S$，CFA 的检验即建立在这一比较上。
>
> > [!example]- 手算示例
> > 示例：单因子模型含 4 个题项，标准化载荷 $\lambda = (0.8, 0.7, 0.6, 0.5)$。
> > 隐含相关 $\hat{r}_{12} = 0.8 \times 0.7 = 0.56$，$\hat{r}_{34} = 0.6 \times 0.5 = 0.30$。
> > 题项 1 的误差方差 $\theta_1 = 1 - 0.8^2 = 0.36$，即该题 64% 的方差由因子解释。
>
> > [!formula-reading] 结果解读与注意事项
> > | 类型 | 要点 | 说明 |
> > |---|---|---|
> > | 读法 | 标准化载荷 | 载荷越大，指标与因子共享的方差越多；常以 .40 或 .50 作为标准化载荷下限，EOCQ 的 26 个标准化载荷中有 19 个绝对值达到 .4。[[Argument_Greene_2010_JEP\|(Greene et al., 2010, p. 242)]] |
> > | 读法 | 固定为 0 的载荷 | 交叉载荷固定为 0 是模型对数据施加的约束；数据若要求某题同时负载两个因子，残差会集中在相关题项对上。 |
> > | 注意 | 量纲标识 | 潜因子没有自然单位，须固定一个载荷为 1 或固定因子方差为 1，两种方式得到相同的标准化解。 |
> > | 注意 | 误差协方差 | $\Theta$ 的非对角元默认为 0，释放误差协方差须有题项内容上的依据。 |

> [!formula-step] 步骤二　模型识别与自由度
> $$df = \frac{p(p+1)}{2} - q$$
>
> **这个公式在做什么** 比较样本协方差矩阵提供的独立信息数与模型的待估参数数，判断模型能否得到唯一解，以及拟合检验是否有意义。
>
> **符号说明**
> - $p$：观测指标数，$p(p+1)/2$ 为协方差矩阵中不重复的元素数。
> - $q$：自由估计的参数数，包括载荷、因子方差协方差与误差方差协方差。
> - $df$：模型自由度。
>
> **数学直觉** $df < 0$ 时参数多于信息，模型无法识别；$df = 0$ 时模型恰好识别，总能完全再现 $S$，拟合检验没有意义；$df > 0$ 时模型施加了约束，数据才有机会与模型不符，通过检验的模型才提供了证据。
>
> > [!example]- 手算示例
> > 示例：单因子 4 指标模型，固定因子方差为 1。
> > 信息数 $4 \times 5 / 2 = 10$；待估参数为 4 个载荷加 4 个误差方差，$q = 8$；$df = 10 - 8 = 2$。
> > 若再释放题项 3 与题项 4 的误差协方差，$q = 9$，$df = 1$。若只有 3 个指标，$df = 6 - 6 = 0$，模型恰好识别。
>
> > [!formula-reading] 结果解读与注意事项
> > | 类型 | 要点 | 说明 |
> > |---|---|---|
> > | 读法 | 自由度大小 | 自由度越大，模型约束越多，越容易被数据否定；在较大自由度下仍拟合良好的模型更有说服力。 |
> > | 注意 | 每个因子的指标数 | $df \ge 0$ 只是识别的必要条件；单指标构念在统计上并不理想，Hogan et al. 希望每个构念有三到四个指标。[[Argument_Hogan_2013_ROE\|(Hogan et al., 2013, p. 64)]] |

> [!formula-step] 步骤三　最大似然拟合函数与卡方检验
> $$F_{ML} = \ln\lvert\Sigma(\theta)\rvert + \operatorname{tr}\!\left[S\,\Sigma(\theta)^{-1}\right] - \ln\lvert S\rvert - p, \qquad T = (N - 1)\hat{F}_{ML} \sim \chi^2(df)$$
>
> **这个公式在做什么** 最大似然（Maximum Likelihood, ML）估计寻找使 $\Sigma(\theta)$ 最接近 $S$ 的参数，再把最小差距乘以 $N - 1$ 得到检验统计量 $T$，检验模型在总体中完全成立的原假设。两个嵌套模型可用 $\Delta\chi^2 = T_0 - T_1$（自由度为 $df_0 - df_1$）判断约束更多的模型是否显著变差。
>
> **符号说明**
> - $S$：样本协方差矩阵；$\Sigma(\theta)$：模型隐含协方差矩阵。
> - $N$：样本量；$p$：观测指标数。
> - $T$：模型 $\chi^2$ 统计量，自由度为步骤二的 $df$。
>
> **数学直觉** $\Sigma(\theta) = S$ 时 $F_{ML} = 0$。$T$ 与 $N - 1$ 成正比，同样大小的设定误差在样本量翻倍时 $\chi^2$ 也约翻倍，因此大样本中轻微的设定误差也会显著。RMSEA 与 CFI 都从 $\chi^2 - df$ 出发修正这一点，推导见 [[Model Fit Indices in SEM and CFA]]。
>
> > [!example]- 手算示例
> > 按教师研究素养量表报告的数值演算：一阶四因子初始模型 $\chi^2(164) = 421.67$，依据修正指数释放 S5 与 S6 两题的误差协方差后为 $\chi^2(163) = 316.25$，$N = 258$。[[Argument_Kazanci_Tinmaz_Sezgin_2023_SO|(Kazancı Tınmaz & Sezgin, 2023, p. 9)]]
> > $\Delta\chi^2 = 421.67 - 316.25 = 105.42$，$\Delta df = 1$，远超 $\alpha = .05$ 的临界值 3.84。
> > 代入 RMSEA 公式，初始模型 $\sqrt{(421.67 - 164) / (164 \times 257)} \approx 0.078$，修正模型 $\sqrt{(316.25 - 163) / (163 \times 257)} \approx 0.060$，与报告值一致。
>
> > [!formula-reading] 结果解读与注意事项
> > | 类型 | 要点 | 说明 |
> > |---|---|---|
> > | 读法 | $\chi^2$ 显著 | $p < .05$ 表示模型隐含协方差与样本协方差存在可检出的差异；EOCD 模型的稳健 $\chi^2(271, N = 740) = 1029.37$，$p < .001$，同时 SRMR 为 .08、稳健 RMSEA 为 .06，达到 Hu and Bentler (1999) 的可接受标准。[[Argument_Greene_2010_JEP\|(Greene et al., 2010, p. 242)]] |
> > | 读法 | $\Delta\chi^2$ 显著 | 约束更多的嵌套模型显著变差；把数学与历史简单确定知识题项合为一个领域一般因子后，校正差值 $\chi^2(10) = 245.56$，$p < .001$，支持领域特定的测量模型。[[Argument_Greene_2010_JEP\|(Greene et al., 2010, p. 242)]] |
> > | 注意 | 稳健估计 | 数据偏离多元正态而采用稳健估计时，嵌套比较应使用 Satorra–Bentler 校正的差值检验。[[Argument_Greene_2010_JEP\|(Greene et al., 2010, p. 242)]] |
> > | 注意 | 近似拟合指数 | $\text{RMSEA} = \sqrt{\max(\chi^2 - df, 0) / [df(N - 1)]}$ 按自由度与样本量折算每个自由度上的设定误差；CFI 比较目标模型与变量互不相关的基线模型的 $\chi^2 - df$，越接近 1 表示相对基线的改进越大。 |

> [!formula-step] 步骤四　标准化残差均方根（SRMR）
> $$\text{SRMR} = \sqrt{\frac{\sum_{i \le j} (r_{ij} - \hat{r}_{ij})^2}{p(p+1)/2}}$$
>
> **这个公式在做什么** 把样本相关矩阵与模型隐含相关矩阵逐元素相减，对残差平方求平均后开方，得到每个矩阵元素上的平均残差。
>
> **符号说明**
> - $r_{ij}$：题项 $i$ 与 $j$ 的观测相关。
> - $\hat{r}_{ij}$：模型隐含相关，单因子标准化模型中为 $\lambda_i \lambda_j$。
> - $p(p+1)/2$：下三角（含对角元）的元素数。
>
> **数学直觉** SRMR 直接汇总残差矩阵，不经样本量和自由度折算，因此可以追溯到具体哪一对题项拟合较差。残差集中在少数题项对上时，常提示模型遗漏了误差协方差或交叉载荷。
>
> > [!example]- 手算示例
> > 示例：沿用步骤一的 4 题项模型，观测相关中只有 $r_{34} = 0.40$ 高于隐含值 $0.30$，其余 5 对相关与对角元的残差为 0。
> > $\text{SRMR} = \sqrt{0.10^2 / 10} \approx 0.032$。
>
> > [!formula-reading] 结果解读与注意事项
> > | 类型 | 要点 | 说明 |
> > |---|---|---|
> > | 读法 | 数值方向 | 0 表示完全再现观测相关；Hu and Bentler (1999) 建议截断值为 .08。[[Argument_Kazanci_Tinmaz_Sezgin_2023_SO\|(Kazancı Tınmaz & Sezgin, 2023, p. 8)]] |
> > | 读法 | 残差分布 | SRMR 相同的两个模型，残差可能均匀分散，也可能集中在一对题项上，需同时查看残差相关矩阵或修正指数。 |
> > | 注意 | 不惩罚复杂度 | 增加自由参数通常会降低 SRMR，比较模型时应结合 RMSEA 或 $\chi^2$ 差值检验。 |
>
> > [!geogebra] 单因子模型的隐含相关与 SRMR
> > - **A 区路径图** 潜因子 η 指向四个题项 y₁–y₄，箭头旁为标准化载荷 λ，误差 ε 旁为误差方差 θ = 1 − λ²；红色虚线表示数据中存在而模型未设定的 ε₃–ε₄ 误差协方差。
> > - **B 区柱状图** 六对题项的残差 $r_{ij} - \hat{r}_{ij}$，其中模型隐含相关由测量方程推出 $\hat{r}_{ij} = \lambda_i \lambda_j$；浅红虚线为 ±0.10 参考线。
> > - **滑块 λ₁、λ₄** 调整第 1、4 题的载荷（0.20–0.95），λ₂ = 0.7、λ₃ = 0.6 固定。
> > - **读数** 六对题项的观测相关与隐含相关、SRMR 及其与 .05、.08 参照值的比较。
> >
> > 默认载荷等于生成示例数据的真值，只剩 $r_{34}$ 残差 0.10，SRMR 为 0.032。拖动 λ₁ 偏离 0.80，含 y₁ 的三根残差柱同时变长；拖动 λ₄ 只能把 $r_{34}$ 的残差转移到 $r_{14}$ 和 $r_{24}$ 上，SRMR 最低约 0.028（λ₄ ≈ 0.54），未设定的误差协方差无法靠调整载荷消除。观测相关为示例数据。
> >
> > ![[wiki/assets/geogebra/cfa_implied_correlation_srmr.ggb]]

> [!software-impl] 软件实现
> - **数据来源** 个体层面的题项得分；有序类别题项需保留原始类别，以便使用 WLSMV 估计。
> - **核心包或命令** R 的 `lavaan::cfa()`，以及 Mplus、Amos 与 LISREL；教师研究素养量表的 CFA 使用 LISREL 8.80 与 ML 估计。[[Argument_Kazanci_Tinmaz_Sezgin_2023_SO|(Kazancı Tınmaz & Sezgin, 2023)]]
> - **实现流程** 写出模型语法，选择估计方法，检查估计是否正常结束与有无不当解，查看拟合指数和残差相关矩阵，比较竞争模型，最后导出标准化结果。
> - **报告标准** 报告 $\chi^2$ 及其自由度和 $p$ 值、RMSEA 及其 90% [[Confidence Interval\|置信区间]]、CFI、SRMR、各题项的标准化因子载荷，以及估计方法、软件版本和每一处模型修改的依据。

> [!formula] R 计算骨架
> ```r
> library(lavaan)
>
> model <- '
>   F =~ y1 + y2 + y3 + y4
> '
> fit <- cfa(model, data = dat, std.lv = TRUE, estimator = "MLR")
> summary(fit, standardized = TRUE, fit.measures = TRUE)
> fitMeasures(fit, c("chisq", "df", "pvalue", "rmsea",
>                    "rmsea.ci.lower", "rmsea.ci.upper", "cfi", "srmr"))
> residuals(fit, type = "cor")                    # 残差相关矩阵
> modindices(fit, sort. = TRUE, maximum.number = 10)
>
> # 释放有内容依据的误差协方差，并与原模型做嵌套比较
> fit2 <- cfa(paste(model, "y3 ~~ y4"), data = dat, std.lv = TRUE, estimator = "MLR")
> lavTestLRT(fit, fit2)                           # MLR 下采用校正的差值检验
> ```

> [!method-stack] 变量与诊断
> - **数据结构** 横截面数据为主；追踪数据或多组数据可用于[[Measurement Invariance\|测量等值性]]检验。
> - **变量** 观测指标（题项或题项包）、潜因子与测量误差。
> - **识别假设** 误差与因子不相关；未设定的载荷与误差协方差为 0；ML 估计假定多元正态。
> - **诊断与检验** $\chi^2$ 检验（易受大[[Sample Size Determination\|样本量]]影响）、RMSEA、SRMR、CFI 与 TLI，残差相关矩阵与修正指数，以及负误差方差等不当解。

---

> [!method-fit] 适用判断
> - **适合使用** 已有理论或 EFA 结构的量表需要在新样本中确证维度结构，或需要比较单因子、一阶多因子与二阶因子等竞争模型；也用于在结构方程建模前检验测量模型。[[Argument_Kazanci_Tinmaz_Sezgin_2023_SO|(Kazancı Tınmaz & Sezgin, 2023, p. 8)]]
> - **谨慎使用** 题项为 Likert 等级评分等离散有序变量时，ML 估计可能导致[[Standard Error\|标准误]]偏误；构念只有一两个指标，或需在同一样本中依据修正指数反复修改模型时，结论的稳定性有限。
> - **不适合使用** 尚无明确的因子结构假设、需要从数据中发现维度时，应先做 EFA；拟合良好也不能用来证明构念之间的因果关系。

> [!ref-table]- 参照基准与阈值
> | 情境 | 参照值 | 来源 |
> |---|---|---|
> | Hu and Bentler (1999) 截断值，CFI 与 NNFI | ≥ .95 | [[Argument_Kazanci_Tinmaz_Sezgin_2023_SO\|Kazancı Tınmaz and Sezgin (2023, p. 8)]] |
> | Hu and Bentler (1999) 截断值，SRMR | ≤ .08 | [[Argument_Kazanci_Tinmaz_Sezgin_2023_SO\|Kazancı Tınmaz and Sezgin (2023, p. 8)]] |
> | Hu and Bentler (1999) 截断值，RMSEA | ≤ .06 | [[Argument_Kazanci_Tinmaz_Sezgin_2023_SO\|Kazancı Tınmaz and Sezgin (2023, p. 8)]] |
> | Bentler and Bonett (1980)，增量拟合指数良好 | > .90 | [[Argument_Kazanci_Tinmaz_Sezgin_2023_SO\|Kazancı Tınmaz and Sezgin (2023, p. 8)]] |
> | 多组 CFA 等值判定（Cheung & Rensvold, 2002） | $\Delta\text{CFI} \le .01$ | [[Argument_Kazanci_Tinmaz_Sezgin_2023_SO\|Kazancı Tınmaz and Sezgin (2023, p. 10)]] |
> | 常用经验，RMSEA | < .05 很好，< .08 可接受，> .10 拒绝 | 待核 |
> | 常用经验，标准化载荷下限 | .40 或 .50 | 待核 |

---

> [!method-limits] 方法局限
> - **测量偏误** 离散有序题项使用 ML 估计可能导致标准误偏误；单指标构念无法分离测量误差，统计上并不理想。[[Argument_Hogan_2013_ROE|(Hogan et al., 2013, p. 64)]]
> - **可比边界** 拟合截断值主要来自连续正态数据的模拟，指标数、样本量或估计方法不同时，同一截断值的含义也不同；跨群体比较因子均值前须先确立测量等值性。
> - **误用风险** 为追求拟合指数而无理论依据地释放误差协方差，或把单一模型的良好拟合当作该结构唯一正确的证据。
> - **补救方式** 在独立样本中确证 EFA 得到的结构，报告修改前后的全部拟合指数与修改依据，并与理论上合理的竞争模型比较；教师研究素养量表即同时报告了单因子、一阶四因子与二阶模型修改前后的指数。[[Argument_Kazanci_Tinmaz_Sezgin_2023_SO|(Kazancı Tınmaz & Sezgin, 2023, p. 9)]]

---

> [!entry-map] 相关条目
>
> | 条目 | 类型 | 关系 |
> |:-----|:-----|:-----|
> | [[Construct Validity]] | 测量对象 | CFA 为量表的结构效度提供证据。 |
> | [[Causal Modeling]] | 上位方法 | CFA 构成结构方程模型中的测量模型部分，为结构模型提供潜变量参数。 |
> | [[Exploratory Factor Analysis]] | 前置方法 | EFA 用于前期识别题项的潜变量结构，CFA 在独立样本中确证该结构。 |
> | [[Model Fit Indices in SEM and CFA]] | 检验方法 | 提供评价 CFA 测量模型拟合优度的指标（CFI、TLI、RMSEA、SRMR）及其阈值。 |
> | [[Measurement Invariance]] | 扩展方法 | 以多组 CFA 依次检验形态、弱、强与严格等值。 |
> | [[Composite Reliability]] | 配套方法 | 基于 CFA 因子载荷与误差方差估计多指标潜变量的[[Internal Consistency\|内部一致性信度]]。 |
> | [[Average Variance Extracted]] | 配套方法 | 与 CFA 载荷共同用于评估潜变量的[[Convergent and Discriminant Validity\|聚合效度与区分效度]]。 |
> | [[Item Parceling]] | 子模块 | 以题项包作为指标，减少复杂 CFA 模型的待估参数。 |
> | [[Scale Development]] | 上位流程 | 量表编制流程中确证维度结构的阶段。 |

---

> [!evidence-grid-a] 相关研究索引
> - [[Argument_Greene_2010_JEP\|Greene et al. (2010)]] — 以 CFA 和校正卡方差值检验比较 EOCQ 的领域特定与领域一般模型，前者拟合更好。
> - [[Argument_Kazanci_Tinmaz_Sezgin_2023_SO\|Kazancı Tınmaz and Sezgin (2023)]] — 以 258 名教师比较单因子、一阶与二阶模型，确立四因子二阶结构，并以多组 CFA 检验跨性别等值。
> - [[Argument_Hogan_2013_ROE|Hogan et al. (2013)]] — 以高阶 CFA 检验新加坡中三数学与英语课堂四类教学策略的测量模型。
> - [[Argument_Qian_Cao_2026_EDR|钱佳和曹义兰 (2026)]] — 对改编的创造性课堂环境量表执行 CFA 检验，报告全部标准化因子载荷均大于 $0.8$（$\text{CFI} = 0.980$、$\text{SRMR} = 0.021$、$\text{RMSEA} = 0.096$）。
