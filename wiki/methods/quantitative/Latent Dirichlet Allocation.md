---
title: Latent Dirichlet Allocation
aliases:
  - LDA
  - 潜在狄利克雷分配
  - 潜在狄利克雷分配模型
summary: "无监督概率主题建模方法，将每篇文档视作若干潜在主题的混合分布、每个主题视作词语的概率分布，广泛用于大样本政策文本的主题识别与注意力时空演进测度。"
type: method
method_type: quantitative
method_family: "quantitative"
method_related_count: 0
method_related_level: 0
method_related_stars: "☆"
method_related_color: "#dcfce7"
cssclasses:
  - method-manual
tags:
  - method/quantitative
  - method/model
  - theme/text-mining
  - theme/policy-analysis
confidence: medium
status: draft
created: 2026-12-20
updated: 2026-12-20
---

---

> [!def] Latent Dirichlet Allocation
> 潜在狄利克雷分配（Latent Dirichlet Allocation, LDA）是一种无监督概率主题建模方法，在大样本政策文本量化分析中常用于识别潜在政策主题、刻画政府注意力的时空演进与选择性关注规律，并与[[Network Analysis|社会网络分析]]联用。[[Argument_Wei_2026_JSHE|(魏韵等, 2026)]]

> [!method-scope] 方法范围
> - **测量或估计对象** 语料库中的潜在主题分布及文档层主题权重。
> - **问题类型** 探索性主题发现与时序/区域分布比较。
> - **分析单位** 政策文本语料与文档集合。
> - **输入数据** 经分词与停用词过滤后的纯文本语料。
> - **输出形式** 主题—词语概率分布与文档—主题权重分布。

---

> [!method-fit] 适用判断
> - **适合使用** 缺乏先验主题词锚点、需要自下而上探索大样本政策文本议题结构的场景（如体育政策与人才政策文本分析）。[[Argument_Wei_2026_JSHE|(魏韵等, 2026)]]
> - **替代选择** 若研究者具备明确的理论维度或政策子议题先验知识，可改用半监督的[[Anchored Correlation Explanation|锚定相关解释模型]]（A-CorEx）以增强主题语义一致性。

---

> [!entry-map] 相关条目
>
> | 条目 | 类型 | 关系 |
> |:-----|:-----|:-----|
> | [[Anchored Correlation Explanation]] | 替代方法 | 相比无监督 LDA，A-CorEx 允许通过锚定词注入领域知识并引导主题识别。 |
> | [[Network Analysis]] | 配套方法 | 政策注意力研究常将 LDA 与社会网络分析结合使用。 |

---

> [!evidence-grid-a] 相关研究索引
> - [[Argument_Wei_2026_JSHE|魏韵等 (2026)]] — 在综述既有政策文本挖掘路径时指出，既往研究（如刘顺等, 2025；顾帅等, 2026）常借助 LDA 模型揭示政府注意力配置的时空演进与失衡逻辑，并据此引入锚定相关解释模型开展对比研究。
