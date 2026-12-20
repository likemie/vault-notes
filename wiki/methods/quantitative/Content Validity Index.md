---
title: Content Validity Index
aliases:
  - 内容效度指数
  - CVI
  - I-CVI
  - S-CVI
  - Content Validity Ratio
  - CVR
  - 专家内容效度评估
summary: "在量表编制初期把专家对题项相关性的评定转换为比例指标的方法，包括题项级内容效度指数（I-CVI）、量表级内容效度指数（S-CVI）与 Lawshe 内容效度比率（CVR）"
type: method
method_type: quantitative
method_family: "quantitative"
method_related_count: 11
method_related_level: 1
method_related_stars: "⭐"
method_related_color: "#dcfce7"
cssclasses:
  - method-manual
tags:
  - method/quantitative
  - method/indicator
  - statistics/psychometrics
  - theme/scale-development
related_concepts:
  - "[[Content Validity]]"
  - "[[Professional Judgment]]"
  - "[[Construct]]"
  - "[[Unit of Analysis]]"
related_theories: []
related_methods:
  - "[[Scale Development]]"
  - "[[Questionnaire]]"
  - "[[Rating Scale]]"
  - "[[Delphi Technique]]"
  - "[[Item Analysis]]"
related_instruments:
  - "[[Research Literacy Scale for Teachers]]"
related_arguments:
  - "[[Argument_Kazanci_Tinmaz_Sezgin_2023_SO]]"
confidence: medium
status: draft
created: 2026-08-28
updated: 2026-12-21
---

---

> [!def] Content Validity Index
> [[Content Validity\|内容效度]]指数（Content Validity Index, CVI）是在[[Scale Development\|量表编制]]与测验开发初期，把专家对题项相关性的评定转换为比例指标的方法。专家组依据构念定义，对每道题按 4 级相关性量表独立评分；评 3 分或 4 分的人数占专家总数的比例即题项级内容效度指数（Item-level CVI, I-CVI），各题 I-CVI 的平均值为量表级内容效度指数（Scale-level CVI, S-CVI/Ave）。该方法由 Lynn (1986) 提出评定程序，Polit and Beck (2006) 规范了题项级与量表级指标的计算和报告；实践中常与 Lawshe (1975) 的内容效度比率（Content Validity Ratio, CVR）配合使用。

> [!method-scope] 方法范围
> - **测量或估计对象** 题项对目标[[Construct\|构念]]的相关性与代表性，即量表的[[Content Validity\|内容效度]]。
> - **问题类型** 评价，用于在实证施测前筛选、修改或删除初始题池中的题项。
> - **[[Unit of Analysis\|分析单位]]** 题项（I-CVI、CVR）与全量表（S-CVI）。
> - **输入数据** 专家人数 $N$，以及每位专家对每道题的相关性评分或"是否必需"判断。
> - **输出形式** I-CVI 与 S-CVI 取值 0 至 1；CVR 取值 −1 至 1。

---

> [!method-position] 方法定位
> - **构念效度** CVI 只汇总专家的[[Professional Judgment\|专业判断]]，反映题项与构念定义的吻合程度；它不检验题项在作答者中的实际表现，后续仍需[[Item Analysis\|项目分析]]与因子分析。
> - **研究者判断** 专家的遴选与人数、评分量表的锚点描述、"赞同"的划分方式（通常把 3 分与 4 分合并为赞同），以及采用哪套判定标准。
> - **有效性标准** I-CVI、S-CVI 与 CVR 达到相应临界值；专家人数较少时，需考虑随机一致的可能。
> - **不声称回答的问题** 专家一致认为题项相关，并不说明题项能区分不同水平的作答者，也不说明量表的维度结构成立。

> [!method-stack] 方法层级
> - **上位方法** [[Scale Development]] 的第一阶段，即题池生成后的专家评审。
> - **前置步骤** 写出构念定义与维度说明，编制专家评审表与 4 级[[Rating Scale\|评定量表]]。
> - **变体与扩展**
>   - **S-CVI/UA** 所有专家都评 3 分或 4 分的题项所占比例，标准比 S-CVI/Ave 严格，专家越多越难达到。
>   - **修正 κ\*** 对 I-CVI 做随机一致校正，见步骤一的注意事项。
>   - **[[Delphi Technique\|德尔菲法]]** 组织专家多轮匿名评审，各轮之间可重新计算 CVI。

---

> [!proc] 专家评定规程
> 1. **遴选专家组** 邀请具有学科背景与测量学专长的专家，常见做法为 5–10 位。
> 2. **编制评审表** 提供构念定义、维度说明与 4 级相关性评定量表：1 分为不相关，2 分为有些相关，3 分为相当相关，4 分为高度相关。
> 3. **独立评分** 专家各自评分，不互相讨论。
> 4. **计算与决策** 把 3 分与 4 分记为赞同，计算每道题的 I-CVI 与全量表的 S-CVI/Ave；如同时收集"是否必需"的判断，再计算 CVR。按判定标准保留、修改或删除题项。

> [!formula-set]- 公式链总览
> ```mermaid
> flowchart LR
>   A["专家 4 级评分"] --> B["3 或 4 分记为赞同"]
>   B --> C["I-CVI = n / N"]
>   C --> D["S-CVI/Ave"]
>   E["专家判断是否必需"] --> F["CVR = (nₑ − N/2) / (N/2)"]
>   C --> G["随机一致校正 κ*"]
>   F --> H["对照临界值决策"]
>   D --> H
>   G --> H
> ```

> [!formula-step] 步骤一　题项级与量表级内容效度指数
> $$\text{I-CVI} = \frac{n_{\text{agree}}}{N}, \qquad \text{S-CVI/Ave} = \frac{1}{k} \sum_{i=1}^{k} \text{I-CVI}_i$$
>
> **这个公式在做什么** 计算给某道题评 3 分或 4 分的专家所占比例，再对全量表 $k$ 道题的 I-CVI 取平均。
>
> **符号说明**
> - $n_{\text{agree}}$：评 3 分或 4 分的专家人数。
> - $N$：专家总人数。
> - $k$：量表的题项数。
>
> **数学直觉** I-CVI 是一个简单比例，专家越一致地认为题项相关，数值越接近 1。S-CVI/Ave 把题项层面的一致程度平均到量表层面，一两道题偏低时仍可能较高，因此需同时报告各题 I-CVI。
>
> > [!example]- 手算示例
> > 示例：9 位专家评一道题，7 人评 3 或 4 分，$\text{I-CVI} = 7/9 \approx 0.778$；8 人评 3 或 4 分时，$\text{I-CVI} = 8/9 \approx 0.889$。
> > 一份 4 题量表的 I-CVI 为 1.00、0.89、0.89、0.78，$\text{S-CVI/Ave} = 3.56 / 4 = 0.89$。
>
> > [!formula-reading] 结果解读与注意事项
> > | 类型 | 要点 | 说明 |
> > |---|---|---|
> > | 读法 | 题项级标准 | 专家不超过 5 位时，Lynn (1986) 要求全体赞同（I-CVI = 1.00）；6 位及以上时，常用标准为 I-CVI ≥ .78。按 ≥ .78 严格计算，9 位专家至少需 8 人赞同，因为 7/9 ≈ .778。 |
> > | 读法 | 量表级标准 | Polit and Beck (2006) 建议 S-CVI/Ave ≥ .90。 |
> > | 注意 | 随机一致 | I-CVI 未扣除专家随机赞同的部分。Polit et al. (2007) 提出修正 $\kappa^* = (\text{I-CVI} - P_c) / (1 - P_c)$，其中 $P_c = \binom{N}{n} 0.5^N$；$\kappa^*$ 大于 .74 为优，.60–.74 为良，.40–.59 为尚可。 |
> > | 注意 | 评分锚点 | 4 级量表评的是相关性；表述清晰度宜另设评分，以免两种判断混在同一分数里。 |

> [!formula-step] 步骤二　Lawshe 内容效度比率（CVR）
> $$\text{CVR} = \frac{n_e - N/2}{N/2}$$
>
> **这个公式在做什么** 专家把每道题评为必需、有用但非必需或不必要三类；CVR 以评为必需的人数 $n_e$ 相对半数的超出量，除以半数。
>
> **符号说明**
> - $n_e$：评为必需的专家人数。
> - $N$：专家总人数。
>
> **数学直觉** 恰好一半专家评为必需时 CVR = 0，全体评为必需时 CVR = 1，无人评为必需时 CVR = −1。若把"必需"与"赞同"视为同一判断，则 $\text{CVR} = 2 \times \text{I-CVI} - 1$，两者只是量纲不同。临界值来自二项分布：假定每位专家以 0.5 的概率随机评为必需，只有当至少 $n_e$ 人评为必需的概率低于 .05 时，才认为题项获得了超出随机水平的一致认可。
>
> > [!example]- 手算示例
> > 示例：10 位专家中 8 人评为必需，$\text{CVR} = (8 - 5)/5 = 0.60$，此时 I-CVI 为 0.80，已达到 .78。
> > 随机条件下至少 8 人评为必需的概率为 $(45 + 10 + 1)/1024 \approx 0.055$，高于 .05；需 9 人评为必需（概率约 0.011），对应的精确临界 CVR 为 0.80。
>
> > [!formula-reading] 结果解读与注意事项
> > | 类型 | 要点 | 说明 |
> > |---|---|---|
> > | 读法 | 正负方向 | CVR > 0 只表示过半专家评为必需；是否达到显著水平须对照临界值表。 |
> > | 注意 | 小样本无法检验 | 专家不超过 4 位时，即使全体评为必需，随机概率也不低于 .0625，单尾 .05 水平无法达到。 |
> > | 注意 | 临界值表的勘误 | Lawshe (1975) 原表存在误差，例如 N = 7 时列为 .99、N = 10 时列为 .62；按精确二项分布计算，两者分别为 1.00 与 .80。Wilson et al. (2012) 与 Ayre and Scally (2014) 重新计算了该表。 |
>
> > [!geogebra] 赞同人数、I-CVI、CVR 与随机一致基线
> > - **专家圆点** 上方一行为 $N$ 位专家，绿色表示评 3 或 4 分（或评为必需）。
> > - **横轴** 赞同人数 $X$（0 至 $N$）。
> > - **纵轴** 每位专家以 0.5 概率随机赞同时 $X$ 的二项概率 $P(X = x)$；红色柱为 $P(X \ge n)$。
> > - **红虚线与橙虚线** 精确二项检验 $p < .05$ 的最少赞同人数，以及 I-CVI ≥ .78 的最少赞同人数。
> > - **滑块 N、n** 专家人数（3–15，蓝色）与赞同人数（绿色，不超过 $N$）。
> > - **读数** I-CVI 及判定、CVR、精确临界 CVR 与 Lawshe 原表临界值、$P(X \ge n)$、$P_c$ 与修正 $\kappa^*$。
> >
> > 默认 $N = 9$、$n = 8$ 时两条虚线重合，I-CVI = .889，CVR = .778，随机概率约 .020。把 $N$ 调到 10、$n$ 调到 8，橙虚线已越过而红虚线未越过，I-CVI 达到 .78，CVR 却低于精确临界值 .80。把 $N$ 调到 4，红虚线移出可选范围，说明专家过少时 CVR 无法达到显著水平。
> >
> > ![[wiki/assets/geogebra/content_validity_index.ggb]]

> [!software-impl] 软件实现
> - **数据来源** 专家评审表，整理为"题项 × 专家"的评分矩阵。
> - **核心包或命令** 电子表格即可完成；Python 可用 `numpy` 计算比例、`scipy.stats.binom` 计算随机概率与精确临界值。
> - **实现流程** 把 3 分与 4 分编码为 1，其余为 0；逐题求 I-CVI、CVR、$P_c$ 与 $\kappa^*$；对全量表求 S-CVI/Ave 与 S-CVI/UA。
> - **报告标准** 报告专家人数与背景、评分量表锚点、赞同的划分方式、各题 I-CVI、S-CVI 的计算方法，以及所采用的临界值来源。

> [!formula] Python 计算骨架
> ```python
> import numpy as np
> from scipy.stats import binom
> from math import comb
>
> def cvi_table(ratings: np.ndarray) -> dict:
>     """ratings: 题项 × 专家 的 1–4 分矩阵"""
>     agree = (ratings >= 3).astype(int)
>     n_exp = ratings.shape[1]
>     i_cvi = agree.mean(axis=1)
>     n = agree.sum(axis=1)
>     pc = np.array([comb(n_exp, int(k)) * 0.5 ** n_exp for k in n])
>     kappa = (i_cvi - pc) / (1 - pc)
>     return {"I-CVI": i_cvi, "kappa*": kappa,
>             "S-CVI/Ave": i_cvi.mean(), "S-CVI/UA": (i_cvi == 1).mean()}
>
> def cvr(n_e: int, n_exp: int) -> float:
>     return (n_e - n_exp / 2) / (n_exp / 2)
>
> def exact_cvr_critical(n_exp: int, alpha: float = 0.05):
>     """单尾二项检验下的最小必需人数与临界 CVR；不存在时返回 None"""
>     for k in range(n_exp + 1):
>         if binom.sf(k - 1, n_exp, 0.5) < alpha:
>             return k, cvr(k, n_exp)
>     return None
>
> print(exact_cvr_critical(10))  # (9, 0.8)
> ```

---

> [!method-fit] 适用判断
> - **适合使用** 量表或测验编制初期，需要在施测前依据专家判断筛选题项，并以可报告的数值说明内容效度。
> - **谨慎使用** 专家人数少于 6 位时，单题标准要求全体赞同，且 CVR 难以达到显著水平；专家背景单一时，一致评分可能反映共同的偏好。
> - **不适合使用** 替代基于作答数据的项目分析、因子分析或信度检验。

> [!ref-table]- 参照基准与阈值
> | 情境 | 参照值 | 来源 |
> |---|---|---|
> | I-CVI，专家 ≤ 5 位 | 1.00（全体赞同） | Lynn (1986)，待核 |
> | I-CVI，专家 ≥ 6 位 | ≥ .78 | Polit et al. (2007)，待核 |
> | S-CVI/Ave | ≥ .90 | Polit and Beck (2006)，待核 |
> | 修正 κ\* | > .74 优；.60–.74 良；.40–.59 尚可 | Polit et al. (2007)，待核 |
> | CVR 临界值（单尾 .05，精确二项） | N = 5–7：1.00；N = 8：.75；N = 9：.78；N = 10：.80；N = 11：.64；N = 12：.67 | 按二项分布计算，与 Ayre and Scally (2014) 一致 |
> | CVR 临界值（Lawshe 原表） | N = 5–7：.99；N = 8：.75；N = 9：.78；N = 10：.62；N = 11：.59；N = 12：.56 | Lawshe (1975)，待核 |

---

> [!method-limits] 方法局限
> - **测量偏误** CVI 依赖专家的遴选；同一学派或同一机构的专家容易给出一致的高分。
> - **可比边界** 专家人数不同，I-CVI 的可取值与随机一致概率都不同，跨研究比较须同时看专家人数。
> - **误用风险** 把 S-CVI/Ave 达标当作每道题都合格；或混用 Lawshe 原表与精确临界值而不说明来源。
> - **补救方式** 同时报告各题 I-CVI 与修正 κ\*，说明临界值来源，并在施测后以项目分析与因子分析复核。

---

> [!entry-map] 相关条目
>
> | 条目 | 类型 | 关系 |
> |:-----|:-----|:-----|
> | [[Content Validity]] | 测量对象 | CVI 为内容效度提供量化的专家评定证据。 |
> | [[Scale Development]] | 上位流程 | 量表编制第一阶段的专家评审工具。 |
> | [[Delphi Technique]] | 支撑方法 | 组织专家多轮匿名评审，各轮可计算 CVI。 |
> | [[Item Analysis]] | 后续方法 | 专家评审之后，在预试样本中检验题项的统计表现。 |
