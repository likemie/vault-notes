---
title: Mean Centering
aliases:
  - 均值中心化
  - 中心化处理
  - 变量中心化
summary: "在构建回归交互项前将连续解释变量与调节变量各自减去样本均值以消除非本质多重共线性并增强主效应与交互项系数可解释性的预处理方法。"
type: method
method_type: quantitative
method_family: "quantitative"
method_related_count: 5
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
  - "[[Interaction Effect]]"
related_theories: []
related_methods:
  - "[[Ordinary Least Squares]]"
  - "[[Moderator Analysis]]"
  - "[[Standard Error]]"
related_instruments: []
related_persons: []
related_facts: []
related_arguments: []
confidence: medium
status: draft
created: 2026-12-20
updated: 2026-12-20
---

---

> [!def] Mean Centering
> **均值中心化（Mean Centering，又称中心化处理）** 是回归分析中对连续型解释变量与调节变量减去各自样本均值的线性平移变换。在包含交互项的[[Ordinary Least Squares|普通最小二乘法]]（OLS）调节模型中，中心化处理用于降低自变量与交乘项之间的多重共线性，并使主效应系数解释为对方变量取样本均值时的条件边际效应。[[Argument_Qian_Cao_2026_EDR|(钱佳和曹义兰, 2026)]]

> [!method-scope] 方法范围
> - **测量或估计对象** 经零均值平移后的连续预测变量与调节变量（不改变变量方差与相关结构）。
> - **问题类型** [[Interaction Effect|交互项]]回归预处理、共线性缓解与参数可解释性改善。
> - **分析单位** 观测个体层面变量值转换。
> - **输入数据** 连续型解释变量 $X_i$ 与连续型调节变量 $W_i$。
> - **输出形式** 均值均为 0 的中心化变量 $X_i^c = X_i - \bar{X}$ 与 $W_i^c = W_i - \bar{W}$ 及其交乘项 $X_i^c \cdot W_i^c$。

---

> [!method-position] 方法定位
> - **有效性标准** 变换后变量均值为 0，方差与原始变量一致，交互项系数及整体拟合度 $R^2$ 保持不变。
> - **不声称回答的问题** 中心化属于线性平移，不会改变交互项本身的大小、显著性或因果识别条件。

---

> [!formula-step] 步骤一　总均值中心化变换
> $$X_i^c = X_i - \bar{X}, \quad W_i^c = W_i - \bar{W}$$
>
> **这个公式在做什么** 将每个观测值减去该变量的样本均值，构造以 0 为中心的新变量，再以 $X_i^c \cdot W_i^c$ 替代原始交乘项进入回归模型。
>
> **符号说明** $X_i$、$W_i$ 为原始连续变量取值；$\bar{X}$、$\bar{W}$ 为对应样本均值；$X_i^c$、$W_i^c$ 为中心化后的变量。
>
> **数学直觉** 平移坐标原点后，原本处于“变量取 0”（如科学成绩为 0、师生关系评分为 0）时的无现实意义主效应，转而对应“变量取样本均值”时的平均边际效应。

---

> [!method-limits] 方法局限
> - **仅缓解非本质共线性** 只消除由原点位置造成的交乘项共线性，无法消除不同预测变量之间原本存在的相关性。
> - **多层数据须区分口径** 在嵌套数据中需区分总均值中心化与组均值中心化，避免混同组内与组间效应。

---

> [!entry-map] 相关条目
>
> | 条目 | 类型 | 关系 |
> |:-----|:-----|:-----|
> | [[Interaction Effect]] | 概念 | 中心化处理主要服务于调节模型中交互项的参数解释与共线性缓解。 |
> | [[Ordinary Least Squares]] | 应用场景 | 调节效应回归常在 OLS 框架内先执行中心化再构建交乘项。 |
> | [[Moderator Analysis]] | 上位方法 | 连续变量调节分析的标准数据预处理步骤。 |

---

> [!evidence-grid-a] 相关研究索引
> - [[Argument_Qian_Cao_2026_EDR|钱佳和曹义兰 (2026)]] — 为减少多重共线性并使交互项系数更易解释，在检验师生关系、创造性课堂环境与作业负担调节效应时对解释变量和调节变量执行中心化处理。
