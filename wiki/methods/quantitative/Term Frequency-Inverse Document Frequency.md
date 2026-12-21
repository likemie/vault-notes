---
title: Term Frequency-Inverse Document Frequency
aliases:
  - TF-IDF
  - 词频—逆文档频率
  - 词频-逆文档频率
summary: "信息检索与文本挖掘中用于评估词语在单篇文档内重要程度的加权指标，结合词频与逆文档频率提取区分度较高的关键术语；在政策文本分析中常与主题建模联合使用。"
type: method
method_type: quantitative
method_family: "quantitative"
method_related_count: 8
method_related_level: 0
method_related_stars: "☆"
method_related_color: "#dcfce7"
cssclasses:
  - method-manual
tags:
  - method/quantitative
  - method/indicator
  - theme/text-mining
  - theme/policy-analysis
related_concepts:
  - "[[Document]]"
  - "[[Automaticity]]"
  - "[[Unit of Analysis]]"
related_methods:
  - "[[Anchored Correlation Explanation]]"
  - "[[Network Analysis]]"
  - "[[BERTopic Topic Modeling]]"
related_arguments:
  - "[[Argument_Wei_2026_JSHE]]"
  - "[[Argument_Han_2026_STMR]]"
confidence: medium
status: draft
created: 2026-12-20
updated: 2026-12-21
---

---

> [!def] Term Frequency-Inverse Document Frequency
> 词频—逆文档频率（Term Frequency-Inverse [[Document]] Frequency, TF-IDF）是一种常用于信息检索与[[Automaticity|自动化]]文本分析的加权统计指标（Manning et al., 2008）。该方法综合考察词语在特定文档中的出现频率（Term Frequency）以及在全语料库中的稀缺程度（Inverse Document Frequency），用以提取能够代表文档特征的关键术语。[[Argument_Wei_2026_JSHE|(魏韵等, 2026)]]

> [!method-scope] 方法范围
> - **测量或估计对象** 政策文本或语料库中词语在单篇文档内的相对重要性与区分度。
> - **问题类型** 关键词提取、特征加权与文本表征。
> - **[[Unit of Analysis|分析单位]]** 经分词与去停用词处理后的词语—文档对。
> - **输入数据** 清洗并分词后的多文档纯文本语料库。
> - **输出形式** 非负实数权重矩阵。

---

> [!method-position] 方法定位
> - **研究者判断** 分词词典、停用词表（过滤高频无实质含义的通用动词）以及关键词截断数量均需研究者结合领域知识确定。
> - **不声称回答的问题** 无法直接捕捉词语间的深层语义关联或句法语境，亦不能单独替代主题建模或人工语义解读。

---

> [!entry-map] 相关条目
>
> | 条目 | 类型 | 关系 |
> |:-----|:-----|:-----|
> | [[Anchored Correlation Explanation]] | 配套方法 | 主题模型输出权重后，常结合 TF-IDF 算法提取关键术语。 |
> | [[Network Analysis]] | 配套方法 | 特征词语权重或主题向量可进一步用于构建共现网络。 |
> | [[BERTopic Topic Modeling]] | 扩展应用 | 将 TF-IDF 改进为类别词频—逆文档频率（c-TF-IDF），按聚类主题合并计算特征词权重。 |

---

> [!evidence-grid-a] 相关研究索引
> - [[Argument_Wei_2026_JSHE|魏韵等 (2026)]] — 在对 31 个省份“十五五”规划纲要开展主题建模后，运用 TF-IDF 算法提取各主题的关键术语。
> - [[Argument_Han_2026_STMR|韩飞等 (2026)]] — 在 BERTopic 模型中采用类别词频—逆文档频率（c-TF-IDF）计算 238 部创新政策文本各主题的特征词权重，并以 0.65 为阈值筛选保留 18 个核心主题。
