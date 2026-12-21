---
title: "Industrialization Rate of Invention Patents"
aliases:
  - 发明专利产业化率
  - 发明专利的产业化率
  - Invention Patent Industrialization Rate
summary: "发明专利产业化率衡量有效发明专利中有多大比例已用于生产并将产品投放市场。专利权人自行生产和许可他人生产都可以计入。"
type: method
method_type: quantitative
method_family: "quantitative"
method_related_count: 4
method_related_level: 0
method_related_stars: "☆"
method_related_color: "#dcfce7"
cssclasses: [method-manual]
tags: [method/quantitative, method/indicator, theme/technology-transfer]
related_concepts:
  - "[[Technology Transfer]]"
  - "[[Integration of Sci-Tech Innovation and Industrial Innovation]]"
related_facts:
  - "[[China Patent Survey]]"
related_arguments:
  - "[[Argument_Qu_2026_MEM]]"
confidence: medium
status: draft
created: 2026-12-21
updated: 2026-12-21
---

---

> [!def] Industrialization Rate of Invention Patents
> **发明专利产业化率**指在给定统计范围内，已经用于生产且产品已投放市场的发明专利占全部有效发明专利的百分比。专利权人可以自行生产，也可以许可他人完成产业化。[国家知识产权局《2022年中国专利调查报告》，第 6 页注 1](https://www.cnipa.gov.cn/attach/0/08361b2a6aef417cbe102f7d77f1f851.pdf#page=13) [[Argument_Qu_2026_MEM|(瞿振元, 2026, p. 6)]]

> [!method-scope] 指标按专利件数计算
> - **测量对象** 考察技术用于生产并进入市场的情况，可用于研究[[Technology Transfer|技术转移]]后的实际应用。
> - **分析单位** 一件有效发明专利。同一件专利用在多种产品上，也只计一次。
> - **输入数据** 统计时点、专利类型和有效状态，权利人所属类别，以及产品是否已经生产并投放市场。
> - **输出结果** 同一范围内已实现产业化的比例。比较高校与企业时，两组各用自己的有效发明专利总量作分母。

---

> [!method-position] 签订合同与产品上市是两件事
> 许可合同说明他人获准使用专利，转让合同记录专利权的转移。两种合同都不能单独证明产品已经上市。反过来，企业把自有专利用于生产并将产品投放市场，即使没有发生技术交易，也符合产业化条件。[调查报告，主要结论](https://www.cnipa.gov.cn/attach/0/08361b2a6aef417cbe102f7d77f1f851.pdf#page=13)

> [!method-stack] 先确定比较范围
> - **专利类型** 从有效专利中选出发明专利。混入实用新型和外观设计后，测得的是更大范围内的专利产业化率。
> - **权利人类别** 分别考察高校、企业和科研单位。若进一步限定为企业受让的发明专利，分子和分母都要按取得方式筛选。
> - **数据来源** [[China Patent Survey|中国专利调查]]分别收集权利人信息和单件专利信息。机构问卷的份数不能代替专利件数。

---

> [!formula-step] 用已实现产业化的件数除以有效发明专利总数
> $$R = \frac{I}{N}\times 100\%,\qquad N>0$$
>
> **分母** $N$ 是统计范围内有效发明专利的总件数。**分子** $I$ 是其中已用于生产且产品已投放市场的件数。两者采用相同的统计时点和权利人范围。[调查报告，第 6 页注 1](https://www.cnipa.gov.cn/attach/0/08361b2a6aef417cbe102f7d77f1f851.pdf#page=13)
>
> > [!example]- 手算示例　许可后尚未投产的专利怎样计数
> > 假设一家单位有 5 件有效发明专利。1 件由本单位生产并上市，1 件由获许可企业生产并上市，另有 1 件刚签许可合同，其余 2 件尚未使用。已有产品上市的共 2 件，产业化率为 $2/5 \times 100\%=40\%$。刚签合同的那件只计入分母。
>
> > [!formula-reading] 零值和缺失值含义不同
> > | 情况 | 处理 |
> > |---|---|
> > | 持有有效发明专利，且确认均未产业化 | 记为 0%。 |
> > | 没有有效发明专利 | 分母为零，比例无定义。 |
> > | 部分专利用途不明 | 单列缺失情况，不能直接判为未产业化。 |

> [!software-impl] 从明细记录核对计算结果
> 对完整名册，先按专利标识去重，筛出给定范围内的有效发明专利。再核对每件专利的产品上市情况，按组分别计数。使用抽样调查时，还要核对抽样和估计方法，不能用回收问卷的总份数直接推算全国比率。[调查报告，第 53–56 页](https://www.cnipa.gov.cn/attach/0/08361b2a6aef417cbe102f7d77f1f851.pdf#page=60)

---

> [!method-fit] 比较高校和企业时要保留各自的分母
> 瞿振元用同一年度的调查结果比较不同机构的发明专利产业化率。全国值包括多类权利人。各类权利人持有的有效发明专利数量不同，不能把几组百分比直接平均后当作全国值。[[Argument_Qu_2026_MEM|(瞿振元, 2026, p. 6)]]

> [!ref-table]- 2022 年不同范围的发明专利产业化率
> | 统计范围 | 产业化率 | 来源 |
> |---|---:|---|
> | 全国 | 36.7% | [[Argument_Qu_2026_MEM\|瞿振元 (2026, p. 6)]] |
> | 高校 | 3.9% | [[Argument_Qu_2026_MEM\|瞿振元 (2026, p. 6)]] |
> | 科研单位 | 13.3% | [调查报告，图 37](https://www.cnipa.gov.cn/attach/0/08361b2a6aef417cbe102f7d77f1f851.pdf#page=48) |
> | 企业 | 48.1% | [[Argument_Qu_2026_MEM\|瞿振元 (2026, p. 6)]] |
> | 其中企业通过转让取得的发明专利 | 21.3% | [调查报告，主要结论第五项](https://www.cnipa.gov.cn/attach/0/08361b2a6aef417cbe102f7d77f1f851.pdf#page=9) |

> [!method-limits] 产业化率不能单独解释科研人员怎样选题
> - **跨国比较** 美国高校的专利转化率是否也要求产品上市，统计期和专利类型是否一致，都需另行核实。[[Argument_Qu_2026_MEM|(瞿振元, 2026, p. 6)]]
> - **成因判断** 若要判断科研评价是否使研究人员忽略企业需求，还要检查立项时企业提出了什么问题，成果能否试制，以及谁负责后续开发。[[Argument_Qu_2026_MEM|(瞿振元, 2026, pp. 6, 8–9)]]
> - **价值判断** 每件达到条件的专利都按一件计。销售额、收益和社会效益需要另行衡量。

---

> [!entry-map] 条目关联
> | 条目 | 类型 | 关系 |
> |---|---|---|
> | [[Technology Transfer\|技术转移]] | 概念 | 区分技术交易与生产应用。 |
> | [[Integration of Sci-Tech Innovation and Industrial Innovation\|科技创新与产业创新深度融合]] | 概念 | 该指标可以反映部分成果的去向，无法说明企业是否参与立项。 |
> | [[China Patent Survey\|中国专利调查]] | 事实 | 调查按专利类型和权利人类别报告结果。 |

---

> [!evidence-grid-a] 相关研究索引
> - [[Argument_Qu_2026_MEM|瞿振元 (2026, p. 6)]] 根据高校和企业的产业化率差距，提出从选题和评价制度考察科研与生产需求的关系。
