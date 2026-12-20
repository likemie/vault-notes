---
title: Principal Component Analysis
aliases:
  - 主成分分析
  - PCA
summary: "通过正交线性变换将多个相关变量降维为少数互不相关主成分的多元统计方法，依据特征值、方差贡献率与载荷计算综合权重并识别数据变异的主要来源。"
type: method
method_type: quantitative
method_family: "quantitative"
method_related_count: 9
method_related_level: 0
method_related_stars: "☆"
method_related_color: "#dcfce7"
cssclasses:
  - method-manual
tags:
  - method/quantitative
  - method/statistical
related_concepts:
  - "[[Variable]]"
  - "[[Unit of Analysis]]"
  - "[[Construct Validity]]"
  - "[[Null Hypothesis]]"
related_theories: []
related_methods:
  - "[[KMO and Bartlett's Test of Sphericity]]"
  - "[[Sample Size Determination]]"
  - "[[Pearson Product-Moment Correlation]]"
  - "[[Ordinary Least Squares]]"
related_instruments: []
related_persons: []
related_facts: []
related_arguments:
  - "[[Argument_Liu_Qiu_2026_JECNUES]]"
confidence: medium
status: draft
created: 2026-12-20
updated: 2026-12-20
---

---

> [!def] Principal Component Analysis
> 主成分分析（Principal Component Analysis, PCA）是一种多[[Variable|变量]]降维与权重赋值统计方法。该方法将一组可能存在相关性的观测变量通过正交线性变换转化为一组互不相关的综合变量（主成分），依据特征值与方差贡献率排序提取核心成分，并用于度量各变量对总体变异的解释比重。[[Argument_Liu_Qiu_2026_JECNUES|(刘骥和丘霖, 2026)]]

> [!method-scope] 方法范围
> - **测量或估计对象** 多维相关指标背后的主导变异维度与各指标在综合指数中的相对权重。
> - **问题类型** 降维、指标赋权、结构探索与综合评价。
> - **[[Unit of Analysis|分析单位]]** 国家、地区、机构或个体横截面与面板样本。
> - **输入数据** 经标准化或对数处理的连续型数值变量矩阵。
> - **输出形式** 主成分特征值（Eigenvalue）、方差贡献率（Variation Proportion）、累计方差贡献率及主成分权重。

---

> [!method-position] 方法定位
> - **[[Construct Validity|构念效度]]** 仅反映输入变量之间的统计协变结构，需要结合理论框架解释主成分的实际含义。
> - **研究者判断** 指标选取、标准化方式、特征值筛选准则及旋转或赋权方案均由研究者确定。
> - **有效性标准** 实施前通常通过 KMO 检验（[[KMO and Bartlett's Test of Sphericity|Kaiser-Meyer-Olkin]]）与巴特利特球形检验（Bartlett's Test of Sphericity）判断样本是否适合做主成分分析。
> - **不声称回答的问题** 不能直接识别变量之间的因果方向，也不能替代基于理论先验的潜变量验证。

---

> [!formula-step] 关键步骤　适用性检验与主成分权重提取
> 1. 计算变量相关系数矩阵或协方差矩阵，并执行 KMO 检验与 Bartlett 球形检验。
> 2. 求解矩阵的特征值 $\lambda_i$ 与对应正交特征向量，按 $\lambda_1 \ge \lambda_2 \ge \dots \ge \lambda_p$ 排序。
> 3. 计算第 $i$ 个主成分的方差贡献率：
> $$\text{Proportion}_i = \frac{\lambda_i}{\sum_{j=1}^p \lambda_j}$$
> 4. 依据主成分载荷与方差贡献率加权归一化得到各核心指标的主成分权重。[[Argument_Liu_Qiu_2026_JECNUES|(刘骥和丘霖, 2026)]]
>
> **符号说明** $\lambda_i$ 为第 $i$ 个主成分的特征值，$p$ 为参与分析的原始变量总数。

> [!method-stack] 变量与诊断
> - **数据结构** 多个连续型指标构成的横截面或汇总观测矩阵。
> - **诊断与检验** KMO 适切性检验（一般要求高于 0.60）与 Bartlett 球形检验（要求显著拒绝单位相关矩阵[[Null Hypothesis|零假设]]，$p < 0.05$）。

---

> [!method-fit] 适用判断
> - **适合使用** 多个高度相关的指标需要降维或客观赋权，例如衡量教育、科技与人才等复合中心指标的相对贡献。[[Argument_Liu_Qiu_2026_JECNUES|(刘骥和丘霖, 2026)]]
> - **谨慎使用** 指标间相关性极弱或[[Sample Size Determination|样本量]]远小于变量数时，降维效果有限。
> - **不适合使用** 变量间呈明显非线性关系且不适合线性投影，或研究目标为因果效应识别。

---

> [!method-limits] 方法局限
> - **尺度敏感性** 对原始变量的量纲与极端值敏感，通常需先行对数化或标准化处理。
> - **解释性依赖** 提取的主成分为原始变量的线性组合，可能出现难以直接命名的混合维度。

---

> [!entry-map] 相关条目
>
> | 条目 | 类型 | 关系 |
> |:-----|:-----|:-----|
> | [[Pearson Product-Moment Correlation]] | 前置方法 | PCA 以变量间的相关矩阵为基础开展正交分解。 |
> | [[Ordinary Least Squares]] | 互补方法 | 降维或赋权后常进一步借助回归模型估计边际影响效应。 |

---

> [!evidence-grid-a] 相关研究索引
> - [[Argument_Liu_Qiu_2026_JECNUES|刘骥和丘霖 (2026)]] — 在 168 个国家或地区样本上运用 PCA（KMO = 0.811，Bartlett = 357.177，$p < 0.001$）检验教育、科技、人才三指数，发现人才指数特征值 3.018、方差贡献率 60.38%、主成分权重 68.18%。
> - [[Argument_Qian_Cao_2026_EDR|钱佳和曹义兰 (2026)]] — 对父母最高受教育水平、父母最高职业得分、家庭年收入及父母是否为党员四项指标采用因子分析提取主成分（按特征值大于 1 提取 1 个因子），归一化至 `[0, 100]` 生成家庭社会经济地位控制变量。
