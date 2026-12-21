---
title: Entropy Weight Method
aliases:
  - 熵值法
  - 熵权法
  - 客观熵值法
  - EWM
summary: "一种基于信息熵离散程度的客观赋权方法，通过标准化指标计算各单位比重、信息熵与信息效用值，按效用值占比确定指标权重，减少主观专家打分偏差。"
type: method
method_type: quantitative
method_family: "quantitative"
method_related_count: 20
method_related_level: 2
method_related_stars: "⭐⭐"
method_related_color: "#dcfce7"
cssclasses:
  - method-manual
tags:
  - method/quantitative
  - method/indicator
  - composite-index
  - weighting
related_concepts:
  - "[[Construct]]"
  - "[[EST Integrated Development]]"
  - "[[Unit of Analysis]]"
  - "[[Construct Validity]]"
  - "[[Content Validity]]"
  - "[[Variable]]"
  - "[[Causality]]"
  - "[[Document]]"
  - "[[New Quality Productive Forces]]"
related_theories: []
related_methods:
  - "[[Pearson Product-Moment Correlation]]"
  - "[[Exploratory Factor Analysis]]"
  - "[[Min-Max Normalization]]"
  - "[[Combined Weighting AHP-EWM]]"
  - "[[Sample Size Determination]]"
  - "[[Coupling Coordination Model]]"
  - "[[Internal Consistency]]"
related_instruments: []
related_persons: []
related_facts: []
related_arguments:
  - "[[Argument_Zhao_Li_2026_EDR]]"
  - "[[Argument_He_Zhang_Wang_2026_EduEcon]]"
  - "[[Argument_Zong_Fan_Wang_2026_EduEcon]]"
  - "[[Argument_Zhao_Liu_2026_EDR]]"
confidence: medium
status: active
created: 2026-12-20
updated: 2026-12-21
---

---

> [!def] Entropy Weight Method
> 熵值法（Entropy Weight Method, EWM，又称熵权法）是一种基于信息论熵值概念的客观赋权方法。该方法首先对多维原始指标矩阵进行无量纲标准化，计算各评价对象在单项指标下的数值比重，再求解该指标的信息熵 $e_j$ 与差异系数 $d_j = 1 - e_j$，最终以差异系数占比确定客观权重 $w_j$。指标在样本间的离散程度越大，信息熵越低，提供的区分信息越多，获得的权重越高。[[Argument_Zhao_Li_2026_EDR|(赵心慧和李志明, 2026)]]

> [!method-scope] 方法范围
> - **测量或估计对象** 多指标综合评价体系中各三级指标的客观相对权重，常用于测度国家或区域层面的复合[[Construct|构念]]（如[[EST Integrated Development|教育科技人才一体发展]]）。
> - **问题类型** 客观权重分配与综合指数合成。
> - **[[Unit of Analysis|分析单位]]** 具备多指标面板或截面数据的国家、省份、城市、高校或项目单元。
> - **输入数据** $n$ 个评价对象、$m$ 个正向或负向连续指标构成的原始数值矩阵 $X = (x_{ij})_{n \times m}$。
> - **输出形式** 各指标的信息熵 $e_j$、差异系数 $d_j$、归一化权重向量 $w_j$（满足 $\sum w_j = 1$）以及加权综合得分。

---

> [!method-position] 方法定位
> - **[[Construct Validity|构念效度]]** 权重大取决于样本数据自身的跨单位波动幅度，能够避免研究者主观赋权偏差，但可能使理论上关键但样本间差异较小的指标被赋予偏低权重。
> - **研究者判断** 指标初筛标准、正负向方向设定、标准化公式（是否添加微小平移项避免取对数出错）以及缺失值填补方法仍需研究者事先确定。
> - **有效性标准** 需结合[[Content Validity|内容效度]]筛选、[[Pearson Product-Moment Correlation|皮尔逊相关]]系数或[[Exploratory Factor Analysis|探索性因子分析]]检验底层指标质量，并核查权重分布是否合理。
> - **不声称回答的问题** 熵值法仅确定指标间的相对信息权重，无法检验综合指标与结果[[Variable|变量]]之间的[[Causality|因果关系]]，也不能替代理论框架指导指标选取。

> [!method-stack] 方法层级
> - **上位方法** 多准则综合评价客观赋权方法体系。
> - **前置步骤** 指标初筛与质量检验（[[Document|文献]]梳理、专家筛选、缺失率剔除、相关性与因子分析）、缺失值插值以及[[Min-Max Normalization|极差标准化]]。
> - **变体与扩展** [[Combined Weighting AHP-EWM|AHP-熵权法组合赋权]]（将主观层次分析法与客观熵值法结合，兼顾理论重要性与数据区分度）、时间面板改进型熵值法。

---

> [!formula-set]- 公式链总览
> ```mermaid
> flowchart LR
>   A["原始指标矩阵 X"] --> B["极差标准化 r_ij"]
>   B --> C["计算特征比重 p_ij"]
>   C --> D["计算信息熵 e_j"]
>   D --> E["差异系数 d_j = 1 - e_j"]
>   E --> F["客观权重 w_j"]
> ```

> [!formula-step] 步骤一　指标标准化与特征比重计算
> $$r_{ij} = \frac{x_{ij} - \min_i x_{ij}}{\max_i x_{ij} - \min_i x_{ij}} \quad (\text{正向指标}), \qquad r_{ij} = \frac{\max_i x_{ij} - x_{ij}}{\max_i x_{ij} - \min_i x_{ij}} \quad (\text{负向指标})$$
> $$p_{ij} = \frac{r_{ij}}{\sum_{i=1}^{n} r_{ij}}$$
>
> **这个公式在做什么** 把不同量纲、不同方向的原始指标统一映射至 $[0, 1]$ 区间，再计算第 $i$ 个样本在第 $j$ 项指标下占全部样本总和的比重 $p_{ij}$。
>
> **符号说明** $n$ 为评价对象总数；$x_{ij}$ 为第 $i$ 个样本第 $j$ 项指标原始值；$r_{ij}$ 为标准化值；$p_{ij}$ 为归一化概率分布比重。
>
> **数学直觉** 熵值计算要求输入值构成类似概率分布的非负比例序列（各项非负且列和为 1），标准化与比重转换共同满足这一前提。
>
> > [!example]- 手算示例
> > 设 3 个样本在某正向指标上的原始值为 $(10, 20, 40)$（示例数据），极差标准化得 $r = (0, 1/3, 1)$；特征比重约为 $p = (0, 0.25, 0.75)$。当 $p_{ij}=0$ 时通常约定 $p_{ij}\ln p_{ij} = 0$（或事先对 $r_{ij}$ 加上极小平移量 $\epsilon$）。
>
> > [!formula-reading] 结果解读与注意事项
> > | 类型 | 要点 | 说明 |
> > |---|---|---|
> > | 读法 | 零值处理 | 当某样本处于指标最小值导致 $r_{ij}=0$ 时，为避免 $\ln 0$ 无定义，通常令 $0 \ln 0 = 0$ 或添加微小正数平移项。 |
> > | 注意 | 极端值敏感性 | 极差标准化依赖样本最大值与最小值，若存在孤立极端离群值，会压缩其余样本的相对差异并扭曲比重。 |

> [!formula-step] 步骤二　信息熵、差异系数与权重确定
> $$e_j = -\frac{1}{\ln n} \sum_{i=1}^{n} p_{ij} \ln p_{ij}, \qquad d_j = 1 - e_j, \qquad w_j = \frac{d_j}{\sum_{j=1}^{m} d_j}$$
>
> **这个公式在做什么** 量化每项指标的离散程度（信息熵 $e_j$），将其转化为信息效用值（差异系数 $d_j$），最后归一化得出客观权重 $w_j$。[[Argument_Zhao_Li_2026_EDR|(赵心慧和李志明, 2026)]]
>
> **符号说明** $e_j \in [0, 1]$ 为第 $j$ 项指标的信息熵；$d_j = 1 - e_j$ 为信息效用值（差异系数）；$w_j$ 为第 $j$ 项指标的最终客观权重。
>
> **数学直觉** 若所有样本在某指标上数值几乎相同，则 $p_{ij} \approx 1/n$，$e_j \to 1$，$d_j \to 0$，该指标几乎无法区分样本优劣，权重趋近于 0；反之，指标分化越显著，$e_j$ 越低，权重越大。
>
> > [!formula-reading] 结果解读与注意事项
> > | 类型 | 要点 | 说明 |
> > |---|---|---|
> > | 读法 | 熵值与权重反向 | 在 162 国教育—科技—人才指标体系中，小学毛入学率因全球普及程度高而信息熵高达 $0.995$，权重仅为 $0.022$；知识产权使用费收入跨国差异悬殊，信息熵仅 $0.660$，权重高达 $0.278$。[[Argument_Zhao_Li_2026_EDR\|(赵心慧和李志明, 2026)]] |
> > | 注意 | 高权重不等于因果关键 | 高权重仅反映数据方差大，不代表该指标在理论或政策上对目标变量具有最强因果解释力。 |

> [!software-impl] 软件实现
> - **数据来源** 跨国或区域统计面板数据库整理出的完整无缺失指标矩阵。
> - **核心包或命令** Python 使用 `numpy` / `pandas` 实现矩阵标准化与熵值计算，亦可结合 R 或 Stata 编写脚本。
> - **实现流程** 区分正负向指标并做极差标准化、处理零值、计算列比重 $p_{ij}$、求信息熵 $e_j$ 与差异系数 $d_j$、归一化输出权重 $w_j$ 及加权子系统得分。
> - **报告标准** 完整列示全部指标的名称、正负向属性、数据来源、信息熵 $e_j$ 以及最终权重系数 $w_j$。

> [!formula] Python 计算骨架
> ```python
> import numpy as np
>
> def entropy_weights(X, positive_mask):
>     X = np.asarray(X, dtype=float)
>     n, m = X.shape
>     R = np.zeros_like(X)
>     for j in range(m):
>         col = X[:, j]
>         denom = col.max() - col.min()
>         if denom == 0:
>             R[:, j] = 0.0
>         elif positive_mask[j]:
>             R[:, j] = (col - col.min()) / denom
>         else:
>             R[:, j] = (col.max() - col) / denom
>     P = R / np.where(R.sum(axis=0, keepdims=True) == 0, 1.0, R.sum(axis=0, keepdims=True))
>     with np.errstate(divide="ignore", invalid="ignore"):
>         plogp = np.where(P > 0, P * np.log(P), 0.0)
>     e = -plogp.sum(axis=0) / np.log(n)
>     d = 1.0 - e
>     return e, d / d.sum()
> ```

> [!method-stack] 数据口径
> - **数据来源** 多源公开统计库拼接时须统一单位、年度口径与国家/地区集合。
> - **时间与范围** 面板数据通常按全局合并样本统一计算熵值与权重，以保障跨年份可比性。
> - **清洗与归属** 先剔除缺失率过高或关键样本严重缺失的指标，再对剩余少量缺失值进行线性插值或权威年鉴补充。
> - **标准化** 极差标准化对量纲免疫，但须准确标注每项指标的正向或负向方向。

---

> [!method-fit] 适用判断
> - **适合使用** 需要构建跨国、跨省或多机构综合评价指数，且希望减少研究者主观赋权争议的场景。[[Argument_Zhao_Li_2026_EDR|(赵心慧和李志明, 2026)]]
> - **谨慎使用** 指标体系中包含理论极其重要但在样本内高度同质化（如义务教育普及率接近 100%）的基础性指标，或存在显著极端离群值的数据集。
> - **不适合使用** [[Sample Size Determination|样本量]]极小、数据高度离散噪声化，或需要体现明确政策价值优先顺序的评价任务。

---

> [!method-limits] 方法局限
> - **数据离散度偏倚** 过于偏向跨单位差异大的指标（如专利费用、高技术出口额），容易压低高度普及但仍具基础支撑价值的指标权重。
> - **极端值敏感性** 个别异常高值或低值会拉伸极差分母并重塑整体特征比重，影响权重稳定性。
> - **忽略指标间相关性** 若同一维度的高度相关指标被重复纳入，信息熵权重可能重复计权，需配合相关分析或因子分析先行筛选。
> - **补救方式** 采用四阶段指标质量检验、开展主客观组合赋权对比，或汇报替换等权设定后的稳健性检验。

---

> [!entry-map] 相关条目
>
> | 条目 | 类型 | 关系 |
> |:-----|:-----|:-----|
> | [[EST Integrated Development]] | 测量对象 | 通过熵值法赋权构建三大子系统综合评价指数的核心构念。 |
> | [[Coupling Coordination Model]] | 下游方法 | 接收熵值法加权合成的子系统得分，进一步测算协调度 $D$。 |
> | [[Combined Weighting AHP-EWM]] | 扩展方法 | 将熵值法客观权重与层次分析法主观权重相结合。 |
> | [[Exploratory Factor Analysis]] | 前置方法 | 在赋权前检验备选指标的结构效度与[[Internal Consistency\|内部一致性]]。 |

---

> [!evidence-grid-a] 相关研究索引
> - [[Argument_Zhao_Li_2026_EDR|赵心慧和李志明 (2026)]] — 对 1995–2020 年 162 个国家 24 项教育、科技、人才三级指标采用客观熵值法计算信息熵与权重（如高技术出口额权重 `0.257`、知识产权使用费收入权重 `0.278`），为修正耦合协调度测算提供基础得分。
> - [[Argument_He_Zhang_Wang_2026_EduEcon|何勤等 (2026)]] — 对 2016–2023 年中国 30 个省 15 项正向指标采用客观熵权法确定权重，合成教育科技人才一体化总得分及资源支撑、协同转化、产出效能分维度得分。
> - [[Argument_Zong_Fan_Wang_2026_EduEcon|宗晓华等 (2026)]] — 对 2012–2022 年中国 31 个省级行政单位[[New Quality Productive Forces|新质生产力]]三要素三级指标（含光缆密度、工业污染排放负向指标等合成）采用熵权法赋权并放大 100 倍构造综合指数。
> - [[Argument_Zhao_Liu_2026_EDR|赵红霞和刘畅 (2026)]] — 对 2017–2022 年中国 31 个省份的 24 项中国式现代化三级指标与 12 项教育科技人才一体化二级指标采用客观熵权法赋权，合成综合评价指数（全国中国式现代化均值由 0.283 升至 0.344）。
