---
title: Network Centrality
aliases:
  - 网络中心性
  - 社会网络中心性
  - Social Network Centrality
  - 度中心性
  - 接近中心性
  - 中介中心性
summary: "社会网络分析中刻画节点结构性地位的核心关系度量体系，涵盖度中心性、接近中心性与中介中心性三类经典指标；该概念将实体影响力从孤立个体属性转向跨节点连接形态，为世界城市、国际贸易及世界重要教育中心的国际影响力评价提供中观操作化基础。"
type: concept
domain: "science-policy"
related_count: 16
related_level: 1
related_stars: "⭐"
related_color: "#bfdbfe"
tags:
  - theme/network-science
  - theme/educational-evaluation
  - theme/global-education-governance
  - region/global
related_concepts:
  - "[[Clustering Coefficient]]"
  - "[[Discourse]]"
  - "[[Coauthorship Network]]"
  - "[[Important World Education Center]]"
  - "[[International Education]]"
  - "[[Operationalization]]"
  - "[[Flow]]"
  - "[[Soft Power]]"
related_theories:
  - "[[World-Systems Theory]]"
related_methods:
  - "[[Network Analysis]]"
related_instruments: []
related_persons:
  - "[[Immanuel Wallerstein]]"
  - "[[Joseph S. Nye Jr.]]"
related_facts:
  - "[[Web of Science]]"
  - "[[Scopus]]"
  - "[[OpenAlex]]"
related_arguments:
  - "[[Argument_Ding_Gu_2026_EDR]]"
confidence: high
status: active
created: 2026-12-20
updated: 2026-12-20
---

---

> [!def] Network Centrality
> **网络中心性（Network Centrality，又称社会网络中心性）** 指[[Network Analysis|社会网络分析]]中用于刻画单个节点在整体关系网络中所处结构性地位的一组度量概念。该概念强调主体的中心位置产生于与外部节点持续互动的关系形态，通过林顿·弗里曼（Linton C. Freeman）提出的度中心性（Degree Centrality）、接近中心性（Closeness Centrality）与中介中心性（Betweenness Centrality）三类经典指标，分别测度节点的直接连接活跃度、信息传递效率与跨节点流动控制能力。[[Argument_Ding_Gu_2026_EDR|(丁瑞常和顾明远, 2026, pp. 34–36)]]

> [!concept-lens|notitle] 概念透镜
> - **含义** 指向节点在跨境或跨主体关系网络中的结构性位置及其对信息、资源与规则流动的汇聚、扩散与中介能力。
> - **用途** 帮助研究者跳出仅统计个体存量或绝对规模的静态属性比较，在中观层面识别并量化行动者在复杂互动网络中的实际影响力。
> - **边界** 衡量的是网络关系结构与相对位置，不能替代对节点内部质量、文化认同或制度合法性的实质考察，也不同于衡量局部三元抱团程度的[[Clustering Coefficient|集聚系数]]。

> [!citation-card] 弗里曼三类网络中心性及其结构意涵
> 度中心性衡量节点与其他节点之间直接连接的数量，反映节点的直接影响力或活跃程度；接近中心性衡量节点到网络中其他所有节点的最短路径距离，反映节点在信息传递中的效率或独立性；中介中心性衡量节点出现在其他节点间最短路径上的频率，反映节点对网络中信息或资源流动的控制能力。[[Argument_Ding_Gu_2026_EDR|(丁瑞常和顾明远, 2026, p. 36)]]
>
> *Degree centrality measures the number of direct connections a node maintains with other nodes, reflecting direct influence or activity; closeness centrality measures the shortest path distances from a node to all other nodes, reflecting efficiency or independence in information transmission; betweenness centrality measures how frequently a node lies on the shortest paths between other pairs of nodes, reflecting control over information or resource flows.*

> [!boundary]- 概念边界
> - 区别于个体规模属性：在国际贸易网络与世界城市网络中，枢纽主体未必拥有最大的绝对贸易总额或人口规模，其独特地位源于跨境连接与网络桥梁作用。
> - 区别于[[Clustering Coefficient|集聚系数]]：集聚系数衡量某一节点相邻节点彼此相连的局部三元互联密度，网络中心性则关注节点在全网连接数量、全局可达路径与跨群桥梁位置上的结构优势。
> - 区别于网络密度（Network Density）：网络密度刻画全网整体连边的疏密程度，属于网络整体指标；网络中心性聚焦单个节点在网络中的相对结构地位。

---

> [!contrast-table|notitle] 概念辨析
> | 维度 | 度中心性（Degree Centrality） | 接近中心性（Closeness Centrality） | 中介中心性（Betweenness Centrality） |
> |------|--------|----------------|----------------|
> | **拓扑测度** | 与其他节点直接相连的边数或加权连边强度 | 到网络中其余所有节点的最短路径距离之和的倒数 | 出现在其他节点对最短路径上的频率 |
> | **结构功能** | 刻画直接活跃度与向心汇聚能力 | 刻画全局可达性、传递效率与独立扩散半径 | 刻画跨群桥梁地位与信息资源流动控制力 |
> | **教育中心对应维度** | 吸引力（全球优质学生、学者、机构与资本流入） | 辐射力（教育理念、标准与知识模式对外扩散潜能） | [[Discourse\|话语]]权（全球教育议程与治理规则的结构性塑造） |
> | **典型操作指标** | 跨国创新合作网络加权度中心性、国际学术引文加权入度 | 教育经典著作译介网络加权出度与覆盖半径 | 国际学术[[Coauthorship Network\|合著网络]]中介中心性 |

---

> [!feature] 核心要素
> - **度中心性与向心吸引力** 通过统计节点与其他节点的直接连接数量或加权流量，刻画行动者的直接活跃程度；在[[Important World Education Center|世界重要教育中心]]评价中对应吸引力维度，反映他国学生、学者、机构主动选择进入该节点就学、任教或建立合作的向心汇聚态势。[[Argument_Ding_Gu_2026_EDR|(丁瑞常和顾明远, 2026, p. 36)]]
> - **接近中心性与离心辐射力** 通过计算节点抵达网络中其余节点的最短路径距离，衡量信息传递效率与扩散独立性；在[[International Education|国际教育]]网络评价中转化为节点的教育理念、课程模式与制度规范向外扩散的潜能与影响半径，对应辐射力维度。[[Argument_Ding_Gu_2026_EDR|(丁瑞常和顾明远, 2026, p. 36)]]
> - **中介中心性与结构话语权** 通过测度节点位于其他节点最短路径上的频率，揭示节点对跨群信息与资源流动的枢纽控制能力；在国际教育评价中对应话语权维度，表征节点在全球教育知识流动中对优质教育标准与有效治理议题的结构性塑造作用。[[Argument_Ding_Gu_2026_EDR|(丁瑞常和顾明远, 2026, pp. 36, 40)]]
> - **多领域网络[[Operationalization|操作化]]路径** 在实证测度中可借助 VOSviewer、Gephi 等[[Network Analysis|社会网络分析]]工具，依托 [[Web of Science]]、[[Scopus]]、[[OpenAlex]] 及专利数据库构建国家合作网络、国际引文网络、学术译介网络与跨国创新合作网络，进而提取加权度中心性与中介中心性指标。[[Argument_Ding_Gu_2026_EDR|(丁瑞常和顾明远, 2026, pp. 39–41)]]

> [!logic-map]- 要素关系
> ```mermaid
> flowchart LR
>     A["度中心性（直接连接数量）"] --> D["吸引力（向心汇聚）"]
>     B["接近中心性（最短路径距离）"] --> E["辐射力（离心扩散）"]
>     C["中介中心性（最短路径频次）"] --> F["话语权（规则塑造）"]
>     D --> G["网络中心性结构地位"]
>     E --> G
>     F --> G
> ```

---

> [!concept-proposition] 命题一｜节点的中心地位产生于跨主体持续连接的关系形态，可独立于绝对规模存量存在
> **关系性位置优先** 整合世界体系分工、世界城市网络与国际贸易网络研究，强调中心地位必须置于跨国互动网络中加以观察与识别。

> [!claim] 丁瑞常、顾明远
> **跨学科关系性中心逻辑** 伊曼纽尔·[[Immanuel Wallerstein|沃勒斯坦]]（Immanuel Wallerstein）指出世界经济体系的中心优势源于保障要素从边缘向中[[Flow|心流]]动的制度能力；约翰·弗里德曼（John Friedmann）与彼得·泰勒（Peter J. Taylor）在世界城市研究中提出，城市的情境地位取决于交错节点连接与全球控制职能；国际贸易网络测算进一步表明，枢纽国家即便贸易总量居于次位，仍可凭借网络桥梁作用获得独特结构地位。由此推及教育领域，中心性属于关系性概念，须借助跨国流动与网络连接形态方可识别和测度。[[Argument_Ding_Gu_2026_EDR|(丁瑞常和顾明远, 2026, pp. 34–36)]]

---

> [!concept-proposition] 命题二｜度中心性、接近中心性与中介中心性可对应国际影响力的三维递进结构
> **中观测度与[[Soft Power|软实力]]整合** 将社会网络三类经典中心性引入国际教育评价，弥合宏观世界体系结构理论与具体可观测指标之间的理论断层。

> [!claim] 丁瑞常、顾明远
> **从流量连接到制度话语的递进映射** 宏观[[World-Systems Theory|世界体系理论]]揭示了中心地位与国际影响力的结构关联，却难以回答影响力如何测度；弗里曼的三类中心性在中观层面补足了跨境流动的观测机制。吸引力对应度中心性，为节点积累高质量资源存量与连接基础；辐射力对应接近中心性，将既有资源转化为持续外部影响半径；话语权对应中介中心性，并与[[Joseph S. Nye Jr.|约瑟夫·奈]]（Joseph S. Nye Jr.）的[[Soft Power|软实力]]理论相融合，使长期累积的吸引与扩散转化为被国际社会承认和遵循的稳定制度优势。[[Argument_Ding_Gu_2026_EDR|(丁瑞常和顾明远, 2026, pp. 36–37)]]

---

> [!contrast-table] 所有命题归纳
> | 命题类型 | 核心指向 | 适用情境 | 代表学者 |
> |---|---|---|---|
> | **关系性位置优先** | 阐明中心地位源于跨境连接与桥梁位置，区别于静态规模存量 | 世界城市、国际贸易及全球教育中心的结构识别 | 丁瑞常、顾明远 |
> | **中观测度与软实力整合** | 将度、接近与中介中心性映射为吸引力、辐射力与话语权递进框架 | 国际教育影响力理论建模与网络指标设计 | 丁瑞常、顾明远 |

---

> [!dev-timeline] 概念演变
> - **1978 — 经典框架确立** 林顿·弗里曼系统界定度中心性、接近中心性与中介中心性三类概念，奠定社会网络分析测度节点结构性地位的标准框架。[[Argument_Ding_Gu_2026_EDR|(丁瑞常和顾明远, 2026, p. 36)]]
> - **1986–2011 — 跨学科空间与贸易应用** 约翰·弗里德曼、彼得·泰勒及国际贸易学者将节点连接与网络中心性引入世界城市等级体系和全球贸易枢纽测度。[[Argument_Ding_Gu_2026_EDR|(丁瑞常和顾明远, 2026, pp. 34–35)]]
> - **2026 — 国际教育中心评价迁移** 丁瑞常与顾明远将三类网络中心性与软实力理论整合，构建世界重要教育中心评价的三维递进理论框架及国际合著、译介与跨国创新网络指标。[[Argument_Ding_Gu_2026_EDR|(丁瑞常和顾明远, 2026, pp. 36, 39–41)]]

---

> [!warning|limits] 适用局限
> 单纯的网络中心性拓扑指标仅能捕捉跨境流动的连接密度与路径位置，无法自动解释规则合法性与文化价值认同的形成机制，因此在高层级中心性评价中需要结合软实力理论与时间序列趋势校准，防止将短期跨境流量波动误判为稳定的制度型中心地位。[[Argument_Ding_Gu_2026_EDR|(丁瑞常和顾明远, 2026, pp. 36, 42)]]

---

> [!entry-map] 条目关联
>
> | 条目 | 类型 | 关系 |
> |:-----|:-----|:-----|
> | [[Network Analysis]] | 方法 | 网络中心性是社会网络分析的核心度量体系，用于量化节点的结构性位置与控制能力。[[Argument_Ding_Gu_2026_EDR\|(丁瑞常和顾明远, 2026, p. 36)]] |
> | [[Clustering Coefficient]] | 概念 | 集聚系数刻画节点邻域内的局部三元互联紧密程度，与网络中心性共同构成跨国科研与创新合作网络的互补结构指标。[[Argument_Ding_Gu_2026_EDR\|(丁瑞常和顾明远, 2026, p. 41)]] |
> | [[Coauthorship Network]] | 概念 | 国际学术合著网络是测算国家间中介中心性与知识扩散地位的重要经验载体。[[Argument_Ding_Gu_2026_EDR\|(丁瑞常和顾明远, 2026, p. 40)]] |
> | [[Important World Education Center]] | 概念 | 度中心性、接近中心性与中介中心性分别为世界重要教育中心的吸引力、辐射力与话语权提供中观测度基础。[[Argument_Ding_Gu_2026_EDR\|(丁瑞常和顾明远, 2026, p. 36)]] |
> | [[Soft Power]] | 概念 | 软实力理论在功能层面补充解释了网络中心性指标如何经由文化吸引与认同转化为制度化话语权。[[Argument_Ding_Gu_2026_EDR\|(丁瑞常和顾明远, 2026, pp. 36–37)]] |
> | [[World-Systems Theory]] | 理论 | 世界体系理论在宏观层面确立了中心与边缘的结构分工，网络中心性则在中观层面提供可观测的测度工具。[[Argument_Ding_Gu_2026_EDR\|(丁瑞常和顾明远, 2026, pp. 34, 36)]] |
> | [[Immanuel Wallerstein]] | 人物 | 沃勒斯坦关于核心与边缘劳动分工的论述为网络中心性的宏观结构分析提供了理论源头。[[Argument_Ding_Gu_2026_EDR\|(丁瑞常和顾明远, 2026, p. 34)]] |
> | [[Joseph S. Nye Jr.]] | 人物 | 奈的软实力理论与弗里曼的网络中心性框架相整合，共同支撑国际教育影响力的完整谱系。[[Argument_Ding_Gu_2026_EDR\|(丁瑞常和顾明远, 2026, p. 36)]] |

---

> [!evidence-grid-a|notitle] 相关研究索引
> - [[Argument_Ding_Gu_2026_EDR|丁瑞常和顾明远 (2026)]] — 引入弗里曼三类网络中心性，将其映射为世界重要教育中心评价的吸引力、辐射力与话语权维度，并设计国际合著中介中心性、学术引文加权入度与跨国创新网络加权度中心性等操作指标。
