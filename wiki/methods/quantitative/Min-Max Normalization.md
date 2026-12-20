---
title: Min-Max Normalization
aliases:
  - 离差标准化法
  - 最小-最大标准化
  - 极差标准化
  - Min-Max Scaling
summary: "通过线性变换将数值指标按最小值与最大值映射到统一区间（通常为 [0, 1]）的数据预处理方法，用于消除多源指标的量纲差异并配合权重合成复合指数。"
type: method
method_type: quantitative
method_family: "quantitative"
method_related_count: 12
method_related_level: 1
method_related_stars: "⭐"
method_related_color: "#dcfce7"
cssclasses:
  - method-manual
tags:
  - method/quantitative
  - method/statistical
  - theme/data-preprocessing
related_concepts:
  - "[[Unit of Analysis]]"
  - "[[Variable]]"
  - "[[Dependent Variable]]"
  - "[[Socioeconomic Status]]"
related_theories: []
related_methods:
  - "[[Composite Index Construction]]"
  - "[[Principal Component Analysis]]"
  - "[[Data Transformation]]"
related_instruments: []
related_persons: []
related_facts:
  - "[[UNESCO Institute for Statistics]]"
related_arguments:
  - "[[Argument_Liu_Qiu_2026_JECNUES]]"
  - "[[Argument_He_Zhang_Wang_2026_EduEcon]]"
  - "[[Argument_Qian_Cao_2026_EDR]]"
  - "[[Argument_Zhang_Wei_2026_EDR]]"
confidence: medium
status: draft
created: 2026-12-20
updated: 2026-12-21
---

---

> [!def] Min-Max Normalization
> 离差标准化法（Min-Max Normalization）是一种线性无量纲化数据预处理方法。该方法利用指标观测值的最小值与极差（最大值减最小值），将原始数据线性映射至统一区间（通常为 $[0, 1]$），常用于多源异质指标合成综合指数前的标准化与异常值处理（Shantal et al., 2023）。[[Argument_Liu_Qiu_2026_JECNUES|(刘骥和丘霖, 2026)]]

> [!method-scope] 方法范围
> - **测量或估计对象** 具有不同量纲、单位或数量级的连续型数值指标。
> - **问题类型** 数据预处理、量纲统一、特征缩放与[[Composite Index Construction|综合评价指数构建]]。
> - **[[Unit of Analysis|分析单位]]** 国家、地区、机构或个体观测记录。
> - **输入数据** 至少包含两个不同取值的数值型指标序列。
> - **输出形式** 落入 $[0, 1]$（或指定目标区间 $[a, b]$）的无量纲标准化得分。

---

> [!formula-step] 步骤一　线性极差映射与加权合成
> $$y_{ij} = \frac{x_{ij} - \min_j(x_i)}{\max_j(x_i) - \min_j(x_i)}, \qquad STI_j = \frac{\sum_{i \in j} w_i \cdot y_{ij}}{\sum_{i \in j} w_i}$$
>
> **这个公式在做什么** 左式将第 $i$ 项指标在样本 $j$ 上的原始值 $x_{ij}$ 线性缩放至 $[0, 1]$；右式将标准化后的多项子指标按权重 $w_i$ 加权平均合成综合指数（如科技指数 $STI_j$）。对于绝对相关性超过 0.95 的高相关子指标，权重下调至 $w_i = 0.5$（其余为 $w_i = 1$）以缓解多重共线性。[[Argument_Liu_Qiu_2026_JECNUES|(刘骥和丘霖, 2026)]]
>
> **符号说明** $x_{ij}$ 为国家或地区 $j$ 在指标 $i$ 上的原始值；$\min_j(x_i)$ 与 $\max_j(x_i)$ 分别为该指标的样本最小值与最大值；$y_{ij}$ 为标准化得分；$w_i$ 为指标权重。
>
> **数学直觉** 该变换严格保持原始数据的线性顺序与相对间距比例，仅平移原点并缩放单位长度。

> [!method-stack] 数据口径
> - **高相关降权配合** 合成综合指数前需检查子指标相关系数矩阵，对绝对相关性高于 0.95 的冗余指标降权处理。
> - **缺失值前置处理** 存在少量缺失值时需先行插值或移动平均外推插补，再统一确定最小值与最大值。

---

> [!method-fit] 适用判断
> - **适合使用** 需要将百分比、人数、专利数、出口额等异质单位指标合成为同一综合指数的场景。[[Argument_Liu_Qiu_2026_JECNUES|(刘骥和丘霖, 2026)]]
> - **谨慎使用** 数据中存在极端离群值时，极大值或极小值会拉伸极差，把其余正常观测压缩到极窄区间。
> - **不适合使用** 样本集合动态新增且新观测可能超出历史极值范围、同时要求固定历史标尺的纵向比较场景。

---

> [!method-limits] 方法局限
> - **极值敏感性** 单个异常极端值即可显著扭曲全体样本的标准化得分分布。
> - **跨期标尺漂移** 若每期单独按当期极值重算，不同时期得分的绝对水平不可直接纵向比较。

---

> [!entry-map] 相关条目
>
> | 条目 | 类型 | 关系 |
> |:-----|:-----|:-----|
> | [[Principal Component Analysis]] | 搭配方法 | 降维与赋权前通常先进行标准化以消除量纲影响。 |
> | [[Data Transformation]] | 上位方法 | 离差标准化属于数值[[Variable\|变量]]变换与预处理技术。 |

---

> [!evidence-grid-a] 相关研究索引
> - [[Argument_Liu_Qiu_2026_JECNUES|刘骥和丘霖 (2026)]] — 整合 WGI、[[UNESCO Institute for Statistics|UIS]] 与世界信息通信技术指标构建科技指数（$STI$）时，采用离差标准化法处理异质指标并配合高相关降权（$|r| > 0.95$ 赋权 0.5）加权合成。
> - [[Argument_He_Zhang_Wang_2026_EduEcon|何勤等 (2026)]] — 在构建省级教育科技人才一体化指标时采用极差归一化处理 15 项正向指标（式 1），并在稳健性检验中改用等权重离差标准化重测[[Dependent Variable|因变量]]（表 6 列 4）。
> - [[Argument_Qian_Cao_2026_EDR|钱佳和曹义兰 (2026)]] — 对创新能力得分、科学成绩、阅读成绩、数学成绩及家庭[[Socioeconomic Status|社会经济地位]]因子均执行离差标准化或百分制归一化并统一映射至 `[0, 100]` 区间，以消除跨学段、跨区域试卷难度差异。
> - [[Argument_Zhang_Wei_2026_EDR|张炜和魏丽娜 (2026)]] — 在构建包含 14 项指标的高等教育国家发展适配度综合指数时，对高等教育毛入学率、在校生规模、专利授权数等正向指标采用极差标准化消除量纲差异，并与逆向处理、偏离度及区间最优法组合实现等权合成。
