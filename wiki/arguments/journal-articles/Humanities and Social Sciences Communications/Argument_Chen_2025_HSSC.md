---
summary: "基于微软学术图谱 21,271 位经济学家的长周期生涯数据，结合折损累积增益（Discounted Cumulative Gain, DCG）算法测度爆发期前后与内部的颠覆度差异，发现学者学术爆发期内的成果颠覆度显著高于其他时期；最具颠覆性成果的出现时机服从随机规律，且颠覆度峰值（入行 14–16 年）平均领先引文影响力峰值数年；更高的发文量能显著提高进入爆发期并产出颠覆性成果的概率，而爆发期内单纯累积常规高引成果反而对总体颠覆度产生竞争性挤出。"
type: argument
authors:
  - "Chen, H."
  - "Bornmann, L."
  - "Bu, Y."
source_language: en
citation: "Chen, H., Bornmann, L., & Bu, Y. (2025). Hot streaks and disruptiveness in the career of scientists: is there an association between both phenomena? Humanities and Social Sciences Communications, 12, Article 1424. https://doi.org/10.1057/s41599-025-05701-2"
year: 2025
doi: "10.1057/s41599-025-05701-2"
citation_aliases:
  - "Chen et al., 2025"
  - "Chen et al. (2025)"
isbn: ""
tags:
  - theme/science-of-science
  - theme/scientific-career
  - theme/scientometrics
  - method/quantitative
related_concepts:
  - "[[Heterogeneity]]"
  - "[[Paradigm]]"
  - "[[Sleeping Beauty in Science]]"
  - "[[Scientific Credit]]"
  - "[[Document]]"
  - "[[Emergence]]"
  - "[[Hot Streak]]"
  - "[[Creativity]]"
  - "[[Scientific Productivity]]"
  - "[[Epistemology]]"
  - "[[Exploration-Exploitation in Science]]"
  - "[[Matthew Effect in Academia]]"
  - "[[Disruption-Impact Time Lag]]"
  - "[[Operationalization]]"
  - "[[Combinatorial Novelty]]"
  - "[[Variable]]"
  - "[[Construct]]"
  - "[[Independent Variable]]"
  - "[[Research Scope]]"
  - "[[Disruptive Innovation]]"
  - "[[Motivation Crowding-Out Effect]]"
  - "[[Early-Career Researchers]]"
  - "[[Domain Specificity]]"
  - "[[Big Science]]"
related_theories:
  - "[[Chance-Configuration Theory]]"
  - "[[Preferential Attachment in Academia]]"
  - "[[Constant-Probability-of-Success Model]]"
  - "[[Random Impact Rule]]"
related_methods:
  - "[[Bibliometric Analysis]]"
  - "[[Discounted Cumulative Gain]]"
  - "[[Analytic Framework]]"
  - "[[Disruption Index]]"
  - "[[Fixed-Effect Model]]"
  - "[[Sample Size Determination]]"
  - "[[Standard Error]]"
related_instruments: []
related_persons:
  - "[[Dean Keith Simonton]]"
  - "[[Thomas Kuhn]]"
related_facts:
  - "[[Microsoft Academic Graph]]"
related_arguments:
  - "[[Argument_Sinatra_2016_Science]]"
sources:
  - "[[sources/Chen_2025_HSSC/Chen_2025_HSSC|Chen_2025_HSSC]]"
part_of:
status: draft
created: 2026-11-03
updated: 2026-12-21
subtype: journal-article
publication_type: journal-article
title: "Argument_Chen_2025_HSSC"
argument_key: "Argument_Chen_2025_HSSC"
argument_display_title: "Hot streaks and disruptiveness in the career of scientists: is there an association between both phenomena? Humanities and Social Sciences Communications, 12, Article 1424"
argument_kind: "journal-article"
argument_related_count: 39
argument_related_level: 3
argument_related_stars: "💎"
argument_related_color: "#dbeafe"
journal: "Humanities and Social Sciences Communications"
book_title: ""
publication_place: ""
publisher: ""
issuing_organization: ""
---

---

> [!question]
> 科研人员在整个学术生涯中的产出具有鲜明的[[Heterogeneity|异质性]]：有的开辟全新方向并颠覆既有知识基础，有的在既有[[Paradigm|范式]]内巩固推进已有传统，还有的作为[[Sleeping Beauty in Science|睡美人文献]]历经长期的[[Scientific Credit|学术承认]]延迟。[[Bibliometric Analysis|科学计量学]]经验[[Document|文献]]指出，直觉假定的高被引即高颠覆往往与现实脱节：高被引工作多偏向常规科学的解谜与积累，而顶尖颠覆性突破往往伴随中等引用或滞后认可。微观层面的引文与颠覆度张力引申出生涯尺度的核心议题：以高被引成果密集[[Emergence|涌现]]为特征的[[Hot Streak|学术爆发期]]，究竟仅是常规科学成果的规模扩张，还是兼具高颠覆度的[[Creativity|创造性]]阶段？最具颠覆性成果在生涯时序中的涌现遵循青年垄断还是随机分布规律？学者最具颠覆性成果与最高被引成果的时序演进如何互动？发文试错规模又如何调节学者在爆发期内获得的颠覆度增量？

> [!claim] 核心主张
> 学者在[[Hot Streak|学术爆发期]]内产出成果的颠覆度显著高于爆发期之前与之后的常态生涯阶段；顶尖颠覆性成果在学术生涯中的降临服从随机分布规律，但个体颠覆度峰值年份（入行 14–16 年）系统性领先于最高被引年份；更高的[[Scientific Productivity|科研生产力]]（发文总量）能够显著提高进入爆发期并产生颠覆性成果的概率，而爆发期内单纯累积常规高引成果反而对总体颠覆度增长产生竞争性负向抑制。

> [!concept-lens] 阅读透镜
> - **对象** [[Microsoft Academic Graph|微软学术图谱]]（Microsoft Academic Graph, MAG）中 21,271 位拥有 20 年以上研究经历、发表论著不少于 15 篇的经济学学者全生命周期产出记录，包含 241,158 篇经过被引与参考文献阈值清洗的代表性论著，并以计算机科学、地质学与生物学数据开展跨学科对照。
> - **张力** 既有计量研究表明单篇最具颠覆性的工作往往仅获中等引用；而在长周期学术生涯尺度下，高被引集聚的爆发期究竟与知识颠覆脱节，还是遵循前沿突破在先、引文承认在后的共生规律，构成理解科学创造节奏的核心张力。
> - **贡献** 首次在学者长周期全生涯尺度上确立学术爆发期兼具高颠覆度的实证特征；揭示颠覆峰值系统性早于引文峰值的颠覆—影响时序时滞规律；引入[[Discounted Cumulative Gain|折损累积增益]]算法（Discounted Cumulative Gain, DCG）有效解决多篇成果颠覆度聚合测度的技术瓶颈；为优化科技资助节奏、加大对中年探索期学者的高容错支持提供计量依据。

---

> [!framework-table] 理论工具箱
> | 理论工具 | 解释功能 |
> |----------|----------|
> | **学术爆发期理论**<br>[[Hot Streak]] | 界定创造性职业生涯中成果质量显著超越个人基线的暂态卓越时期，为将学者全生命周期划分为爆发期前、爆发期内、爆发期后三阶段提供时空[[Analytic Framework\|分析框架]]。 |
> | **机会构型理论**<br>[[Chance-Configuration Theory]] | [[Dean Keith Simonton\|迪恩·凯斯·西蒙顿]]（Dean Keith Simonton）提出的创造力认知模型（Simonton, 1989, 1991），指出重大突破源于海量随机尝试中的机遇配置；为颠覆性产出的时序随机性及发文规模对进入爆发期的正向预测作用提供理论解释。 |
> | **常规科学与科学革命理论**<br>[[Paradigm]] | [[Thomas Kuhn\|托马斯·库恩]]（Thomas S. Kuhn; Kuhn, 1962）关于常规科学解谜与科学革命范式更替的理论，为颠覆型研究（开启新方向）与巩固型研究（深化旧传统）提供[[Epistemology\|认识论]]区隔。 |
> | **探索—利用动力学**<br>[[Exploration-Exploitation in Science]] | 解释学者在爆发期前展开广泛涉猎探索、在爆发期内聚焦突破、在爆发期后利用成果红利的策略切换机制（March, 1991; Liu et al., 2021）。 |
> | **优先连接与累积优势理论**<br>[[Preferential Attachment in Academia]] / [[Matthew Effect in Academia]] | 解释为何突破性成果需要经历长周期消化才能在网络中形成声誉集聚与高被引认可，阐明[[Disruption-Impact Time Lag\|颠覆时滞]]的引文动力学机制（Barabási & Albert, 1999; Merton, 1968）。 |

> [!warrant]- 理论如何支撑论证
> 托马斯·库恩（Thomas S. Kuhn）的范式理论将科学成果区分为开辟新路径的革命性工作与巩固旧框架的常规工作，[[Disruption Index|颠覆性指数]]从引文拓扑结构上将这一区隔[[Operationalization|操作化]]，并与[[Combinatorial Novelty|组合新颖性]]区分。西蒙顿的[[Chance-Configuration Theory|机会构型理论]]与[[Constant-Probability-of-Success Model|成功恒定概率模型]]假定重大创新的涌现依赖持续尝试与盲目变异，由此推导出提高探索总量有助于触碰突破边界。结合学术爆发期理论与机会构型假说，将颠覆度测度置于学者生命周期演化视角下，形成发文尝试驱动机遇获取、爆发期迎来颠覆突破、后继工作走向常规巩固并通过优先连接迎来引文扩散的解释逻辑。

---

### 核心变量与操作化编码表

> [!index-table] 核心[[Variable|变量]]操作化定义与编码规程
> | [[Variable\|变量]]维度与分类 | [[Construct\|理论构念]]与操作化定义 | 核心教学规程、典型测量工具与纳入案例 |
> |---|---|---|
> | **颠覆度差异（因变量）**<br>（D_diff） | 学者在爆发期内的学术颠覆度相对爆发期之前的净增量，表征爆发期激发的创造性范式转换强度。 | 采用[[Discounted Cumulative Gain\|折损累积增益]]算法分别计算爆发期内与爆发期前 2 年窗口的成果颠覆度总分：$D_{diff} = DCG(D_{during}) - DCG(D_{before})$。主模型基于去除自引与噪声的 $D_5$ 指数，稳健性检验采用无参考分母的 $D_{noR}^5$、百分位排序颠覆度以及求和加总法。 |
> | **爆发期时空特征（自变量）**<br>（length_hot, start_hot_period, start_year_hot） | 学者经历学术爆发期的持续时长与在生涯序列中开启的时间节点。 | `length_hot` 为爆发期持续年数（样本均值 3.67 年）；`start_hot_period` 为从学者首次发表到爆发期起始之间的年份跨度（样本均值 13.09 年）；`start_year_hot` 为爆发期起始年份相对学者平均生涯跨度的相对偏移量。 |
> | **科研产出与生产力（自变量）**<br>（#pub_before, #pub_during, cits_num_*, D_num_*） | 学者在各阶段的发文总量、获得引用的文献数以及具有正向颠覆度成果的规模。 | `#pub_before` 与 `#pub_during` 分别记录对应时期的发文总数；`cits_num_before` 与 `cits_num_during` 为获得至少 1 次引用的论著数量；`D_num_before` 与 `D_num_during` 为颠覆度大于 0 的论著数量。 |
> | **团队协作规模（控制变量）**<br>（team_size_before, team_size_during） | 学者在爆发期前后发表成果的平均署名规模。 | 计算对应时期内单篇论著合作人数的算术平均值，控制大团队倾向于巩固、小团队倾向于颠覆对个体成果指标的影响。 |
>
> **方法说明** 借助[[Discounted Cumulative Gain|折损累积增益]]算法（DCG），引文网络衍生的单篇颠覆度得以聚合为学者阶段性指标，克服了算术平均易受低值稀释与求和法偏袒发文堆砌的缺陷。

---

> [!row-contrast] 颠覆性指数（D）的核心演进变体对比
> | 变体类型 | 典型公式表达 | 核心计算机制与校准特征 | 提出学者与文献来源 |
> |---|---|---|---|
> | **考量引文影响力的加权变体**<br>（Citation-weighted mD） | $mD = \frac{m_t}{n_t} \times \frac{N_F - N_B}{N_F + N_B + N_R}$ | 引入时间窗口 $t$ 内焦点成果被引数 $m_t$ 与焦点成果及其先驱文献被引总数 $n_t$ 的比值作为权重，调节基础引文强度的差异。 | (Funk & Owen-Smith, 2017) |
> | **共引噪声过滤变体**<br>（Noise-filtered $D_I$） | $D_I = \frac{N_F - N_B^I}{N_F + N_B^I + N_R}$ | 要求后继施引文献必须共引焦点成果及其引用的至少 $I$ 篇参考文献才计入 $N_B^I$（以 $I = 5$ 为阈值计算 $D_5$），有效剔除偶发共引。 | (Bornmann et al., 2020a) |
> | **剔除参考分母变体**<br>（Reference-free $D_{noR}$） | $D_{noR} = \frac{N_F - N_B}{N_F + N_B}$ | 移除分母中仅引用参考文献而未引焦点成果的文献规模 $N_R$，克服数值高度集中于 0 的偏态，实现更均衡的分布。 | (Wu & Yan, 2019) |
> | **分离颠覆与巩固的双指标变体**<br>（Disentangled Disruption & Consolidation） | $D^* = \frac{N_F}{N_F + N_B + N_R}$；<br>$D^\# = \frac{N_B}{N_F + N_B + N_R}$ | 将原单一差分指标解构为正向颠覆强度指标 $D^*$ 与范式巩固深化指标 $D^\#$，允许二者独立演化。 | (Leydesdorff et al., 2021) |
> | **基于知识单元与医学主题词的语义变体**<br>（Element-based Disruption, ED） | $ED = \alpha \times ED_R + (1-\alpha) \times ED_c$ | 从关键词与知识元视角测算焦点成果引致的概念变迁程度，结合直接变迁 $ED_R$ 与后继平均变迁 $ED_c$ 进行加权；其中医学主题词（Medical Subject Headings, MeSH）用于表征规范概念。 | (Wang et al., 2023) |

---

> [!method-panel] 研究设计
> | 模块 | 材料与处理方式 |
> |------|----------------|
> | **全量引文网络清洗** | 基于微软学术图谱提取学者成果的自引网络与施引拓扑，设定 $I = 5$ 阈值（即施引文献必须引用焦点成果参考文献中至少 5 篇先驱成果才计入共引集合 $N_B^5$），有效剔除引文膨胀与偶然共引噪声，生成 $D_5$ 与 $D_{noR}^5$ 指标。 |
> | **阶段产出聚合算法**<br>[[Discounted Cumulative Gain]] (DCG) | 借鉴信息检索领域的折损累积增益算法，按成果颠覆度或被引频次降序排列后施加对数位置折损权重：$DCG(D) = \sum_{i=1}^{p'} \frac{D_i}{\log_2(i+1)}$。克服算术平均数受大量低值成果稀释、直接求和偏袒单纯堆砌边缘成果的缺陷，突显顶尖成果的权重。 |
> | **时序配对与计量回归** | 以爆发期前 2 年作为基准窗口，运用配对样本 t 检验比较爆发期前、中、后的 DCG 颠覆度分布差异；进而构建包含领域[[Fixed-Effect Model\|固定效应]]的多变量回归模型，识别爆发期长度、起始时机、产出规模与团队结构对颠覆度增量的影响机制。 |
> | **跨学科有效性检验** | 将经济学核心分析框架与回归模型完整迁移至计算机科学、地质学与生物学三个学科样本中，验证爆发期高颠覆度及产出规模效应在更广泛学科情境下的稳健性。 |

> [!sample-panel]- 样本与材料快照
> | 样本层面 | 构成 |
> |----------|------|
> | **文本样本** | 微软学术图谱（MAG）中 1800 至 2019 年间的跨学科文献库，主分析纳入 241,158 篇被引不少于 5 次且参考文献不少于 5 篇的经济学学术论著。 |
> | **学者样本** | 21,271 位生涯年限不低于 20 年、发文量不低于 15 篇的成熟经济学家。主回归排除爆发期与职业生涯起点（6.4%）或终点（3.1%）重叠而缺乏 2 年前置窗口的学者，最终进入计量回归的分析样本为 19,152 位学者。 |
> | **学科选择逻辑** | 经济学成果署名普遍按姓氏字母排序，避免第一署名与通讯署名贡献权重争议；平均合著人数较少（1–2 人），学者个体贡献清晰；横跨社会科学与自然科学取向。 |
> | **跨学科对照** | 补充纳入计算机科学、地质学与生物学三个对照学科的科研人员数据，主要发现保持稳健，证实结论具备跨学科有效性。 |

---

> [!matrix-table] 核心变量描述性统计与共线性检验
> | 变量名称 | 变量符号 | [[Sample Size Determination\|样本量]]（N） | 均值 | 标准差 | 最小值 | 25% 分位数 | 中位数 | 75% 分位数 | 最大值 | 方差膨胀因子（Variance Inflation Factor, VIF） |
> |---|---|---|---|---|---|---|---|---|---|---|
> | **颠覆度差异** | $D_{diff}$ | 19,152 | 0.03 | 0.08 | −0.69 | 0.00 | 0.00 | 0.02 | 1.30 | — |
> | **爆发期时长** | length_hot | 19,152 | 3.67 | 3.33 | 1.00 | 1.00 | 3.00 | 5.00 | 29.00 | 7.47 |
> | **爆发期起始年资** | start_hot_period | 19,152 | 13.09 | 8.34 | 1.00 | 7.00 | 12.00 | 18.00 | 82.00 | 3.39 |
> | **爆发期相对年份** | start_year_hot | 19,152 | 1.27 | 9.48 | −72.00 | −3.00 | 3.00 | 8.00 | 18.00 | 1.17 |
> | **前期被引论著数** | cits_num_before | 19,152 | 0.76 | 0.81 | 0.00 | 0.00 | 0.50 | 1.00 | 13.50 | 8.57 |
> | **期内被引论著数** | cits_num_during | 19,152 | 2.41 | 1.26 | 0.67 | 1.67 | 2.00 | 3.00 | 19.80 | 8.91 |
> | **前期颠覆论著数** | D_num_before | 19,152 | 0.22 | 0.40 | 0.00 | 0.00 | 0.00 | 0.50 | 5.50 | 2.30 |
> | **期内颠覆论著数** | D_num_during | 19,152 | 0.88 | 0.78 | 0.00 | 0.33 | 1.00 | 1.20 | 15.00 | 3.52 |
> | **前期发文总数** | #pub_before | 19,152 | 1.97 | 2.18 | 0.00 | 1.00 | 1.00 | 3.00 | 52.00 | 6.64 |
> | **期内发文总数** | #pub_during | 19,152 | 11.54 | 17.75 | 1.00 | 3.00 | 6.00 | 13.00 | 512.00 | 7.33 |
> | **期内团队规模** | team_size_during | 19,152 | 1.53 | 0.56 | 1.00 | 1.00 | 1.44 | 1.85 | 12.00 | 6.78 |
> | **前期团队规模** | team_size_before | 19,152 | 1.19 | 0.83 | 0.00 | 1.00 | 1.00 | 1.67 | 12.00 | 4.11 |
>
> **检验说明** 各[[Independent Variable|自变量]]的方差膨胀因子（VIF）最高为 8.91（期内被引论著数），均低于经验门槛值 10，排除严重多重共线性干扰。变量中位数与四分位跨度呈现鲜明的重尾分布。

---

> [!logic-map]- 核心论证逻辑链
> ```mermaid
> flowchart TD
>     A["学术之谜：学术爆发期是否伴随高知识颠覆度？"] --> B["方法：D5 噪声清洗与 DCG 阶段折损加总"]
>     B --> C["步骤一：学者的颠覆性成果高度集中在学术爆发期"]
>     C --> C1["配对检验：爆发期内 DCG 颠覆度显著高于爆发期前后（p < .001）"]
>     C --> C2["机制分析：爆发期持续越长，颠覆度增量越大（β = 0.227）"]
>     B --> D["步骤二：学者的成果颠覆高峰显著早于引文高峰"]
>     D --> D1["随机规律：顶尖颠覆成果在各学术年龄段均匀随机涌现"]
>     D --> D2["时序错位：最具颠覆性论著平均比最高引文论著早发表数年"]
>     B --> E["步骤三：高频发文促进颠覆创新，常规高引反而挤出原创突破"]
>     E --> E1["计量回归：爆发期发文量正向提升颠覆度（β = 0.029）"]
>     E --> E2["替代效应：期内常规高引论著抑制颠覆度（β = -0.126）"]
>     E --> E3["微观推演：情境测算证实常规高引成果的负边际贡献（-0.097）"]
>     C & D & E --> F["政策启示：破除年龄限制，强化对中年探索期学者的高容错资助"]
> ```

---

> [!claim|step] 论证步骤一　学者的颠覆性成果高度集中在学术爆发期
> 学者在经历学术爆发期期间，其发表论著的整体颠覆度显著提高，经验证据确证学术爆发期是知识开创与引文影响高度集聚的黄金窗口。

> [!sub-claim] 1. 爆发期内的成果颠覆度显著高于爆发期前后

> [!evidence-grid] 爆发期成果颠覆度与稀缺性配对证据
> - **配对样本差异高度显著** 对 19,152 位经济学家的生涯数据测算表明，学者在爆发期内的 DCG 颠覆度显著高于爆发期前 2 年及后 2 年窗口（均值差 0.03，标准差 0.08，$p < .001$）。
> - **常态阶段水平保持平稳** 爆发期之前与爆发期之后的两个常态生涯阶段之间，成果颠覆度不存在统计学显著差异。
> - **微观开创成果高度集聚** 绝大多数经济学论著的 $D_5$ 指数紧密围绕 0 波动，高颠覆性成果在全样本中高度稀缺，爆发期成为这类开创性突破密集涌现的核心窗口。

> [!figure]- 图5：爆发期前后与爆发期内 DCG 颠覆度分布对比
> ![](https://img.mylikemie.icu/sources/Chen_2025_HSSC/figures/Chen_2025_HSSC_Fig5_DCG_Disruption_Comparison.jpg)
> *爆发期内 DCG 颠覆度分布曲线显著右移（左图、右图），而爆发期前后分布高度重合（中图），确证颠覆性突破高度集聚于爆发期窗口。*

> [!figure]- 图1与图2：样本成果 D5 指数与学者发文规模的偏态分布
> ![](https://img.mylikemie.icu/sources/Chen_2025_HSSC/figures/Chen_2025_HSSC_Fig1_D5_Distribution.jpg)
> ![](https://img.mylikemie.icu/sources/Chen_2025_HSSC/figures/Chen_2025_HSSC_Fig2_Publications_Distribution.jpg)
> *绝大部分成果的 D5 指数紧密围绕 0 轴分布；学者全生涯发文规模呈现典型的重尾偏态。*

> [!sub-claim] 2. 爆发期持续越长，学者获得的颠覆度增量越大

> [!evidence-grid] 爆发期时长分布与颠覆度增量效应
> - **时长呈现紧凑集中特征** 学者学术爆发期平均持续时长（`length_hot`）为 3.67 年（标准差 3.33 年），75% 分位数学者的爆发期窗口集中在 1 至 5 年区间。
> - **持续时间强劲拉升增量** 计量回归表明爆发期持续时间对颠覆度增量（$D_{diff}$）具有高度统计显著的正向促进效应（无参考分母模型 4 中 $\beta = 0.227, p < .001$；百分位模型 3 中 $\beta = 18.428, p < .001$）。
> - **拓展假说探索时间纵深** 较长的爆发期为学者深化探索前沿假说、拓展[[Research Scope|研究边界]]提供了充足的时间纵深，促成一系列高颠覆度代表作的连续发表。

> [!figure]- 图3与图4：学者职业生涯长度与爆发期持续时长的统计分布
> ![](https://img.mylikemie.icu/sources/Chen_2025_HSSC/figures/Chen_2025_HSSC_Fig3_Career_Lengths.jpg)
> ![](https://img.mylikemie.icu/sources/Chen_2025_HSSC/figures/Chen_2025_HSSC_Fig4_Hot_Streak_Lengths.jpg)
> *经济学家职业生涯跨度多在 20 至 50 年之间；学术爆发期持续时长大多紧凑在 1 至 5 年区间。*

---

> [!claim|step] 论证步骤二　学者的成果颠覆高峰显著早于引文高峰
> 学者产出最具颠覆性成果的时间节点服从跨生涯时序的随机分布，然而颠覆度的黄金探索窗口在学术年龄上明显早于其引文影响力的巅峰时期。

> [!sub-claim] 1. 顶尖颠覆成果在学者各学术年龄段均匀随机涌现

> [!evidence-grid] 爆发期起始时序随机性与年龄无偏证据
> - **起始年资覆盖完整生涯** 学术爆发期起始时机（`start_hot_period`）平均处于入行后第 13.09 年（标准差 8.34 年），跨度从入行第 1 年延续至第 82 年。
> - **生涯节点与增量无关** 爆发期起始占比（`start_time_hot`）和结束占比（`end_time_hot`）与颠覆度增量均无统计学显著关联。
> - **经验确证随机理论模型** 经验证据确证颠覆性突破在全生涯时序上的降临不受生理年龄垄断，支持了[[Constant-Probability-of-Success Model|成功恒定概率模型]]（Simonton, 1997, 2004）与[[Random Impact Rule|随机影响规律]]（[[Argument_Sinatra_2016_Science|Sinatra et al., 2016]]）在[[Disruptive Innovation|颠覆性创新]]中的解释力。

> [!figure]- 图7：爆发期特征（长度、起始时间比例、结束时间比例）与颠覆度增量关系
> ![](https://img.mylikemie.icu/sources/Chen_2025_HSSC/figures/Chen_2025_HSSC_Fig7_Ddiff_Hot_Streak_Characteristics.jpg)
> *按爆发期时长分组的颠覆度增量单调递增（左图），而爆发期在生涯中的起始与结束时间占比均未呈现方向性规律（中图、右图），印证颠覆突破时序降临的随机性。*

> [!sub-claim] 2. 最具颠覆性的论著平均比最高引文论著早发表数年（颠覆—影响时序时滞）

> [!phase] 颠覆探索与引文爆发的时序阶段演进
>
> - **中早期开拓探索期（入行 14–16 年）**
>
>   追踪学者前 $i$ 篇最具颠覆性成果发表年份显示，颠覆度最高的年份普遍集中在入行后第 14 至 16 年。科研人员在此时期通过开辟新假说与新路径实现关键认知创新。
>
> - **中后期吸收扩散期（引文高峰滞后数年）**
>
>   学者最高被引论著发表年份显著滞后出现于更成熟的学术阶段。随着学术界对新范式的接纳吸收与跟进拓展，前期开创工作才逐步迎来大规模引文爆发。

> [!figure]- 图6：学者前 i 篇最具颠覆性成果与最高被引成果出现的平均学术生涯年份
> ![](https://img.mylikemie.icu/sources/Chen_2025_HSSC/figures/Chen_2025_HSSC_Fig6_Disruptive_vs_Cited_Years.jpg)
> *最具颠覆性论著的发表年份稳定处于入行后 14–16 年早中期平稳带（红线），最高被引论著发表年份则随位次单调上升并显著滞后（蓝线），呈现出鲜明的引文承认时滞。*

---

> [!claim|step] 论证步骤三　高频发文促进颠覆创新，常规高引反而挤出原创突破
> 产出总量的扩张是科研人员触碰颠覆性创新边界的关键路径，然而在爆发期内部过度追求常规高引成果反而与高颠覆度产出形成替代挤出。

> [!sub-claim] 1. 爆发期内多发文通过试错提高颠覆突破概率

> [!factors] 爆发期产出特征对颠覆度增量的驱动与制约机制
> - **发文总量的试错拉动** 爆发期内的发文总量（`#pub_during`）对颠覆度增量具有高度显著的正向影响（模型 4 中 $\beta = 0.029, p < .001$；模型 3 中 $\beta = 2.026, p < .001$）。密集发表为学者提供了更广泛的概念重组与试验空间，印证了 Simonton (1989, 1991, 2004) 关于重大突破依赖海量试错规模的机会构型机制。
> - **常规高引的资源挤出** 期内被引论著数量（`cits_num_during`）呈现高度显著的负向抑制（模型 4 中 $\beta = -0.126, p < .001$）。高被引成果往往偏向既有范式内的常规解谜与渐进拓展，占用学者的认知带宽与探索精力。
> - **颠覆产出的直接提升** 期内颠覆性论著数量（`D_num_during`）对颠覆度增量具有决定性拉动作用（模型 4 中 $\beta = 1.162, p < .001$），而前期颠覆底仓（`D_num_before`）产生负向基准效应（$\beta = -0.955, p < .001$）。

> [!matrix-table] 爆发期内外颠覆度差异（D_diff）影响因素计量回归结果
> | 变量名称 | 模型 1：D5 DCG（基准） | 模型 2：D5 DCG（全控制） | 模型 3：百分位 D5 DCG | 模型 4：DnoR5 DCG（主模型） | 模型 5：D5 算术求和对照 |
> |---|---|---|---|---|---|
> | **截距项** | 0.015*** (0.004) | −0.001 (0.003) | −29.409*** (6.362) | −0.311*** (0.081) | −0.001 (0.005) |
> | **爆发期时长 (length_hot)** | — | 0.003*** (0.001) | 18.428*** (1.253) | 0.227*** (0.019) | 0.002 (0.002) |
> | **起始年资 (start_hot_period)** | — | 0.000*** (0.000) | 0.350*** (0.050) | 0.004*** (0.001) | 0.001*** (0.000) |
> | **相对起始年 (start_year_hot)** | −0.001*** (0.000) | −0.001*** (0.000) | −1.153*** (0.075) | −0.006*** (0.001) | −0.001*** (0.000) |
> | **前期被引数 (cits_num_before)** | — | −0.001 (0.002) | 5.841** (2.518) | 0.053 (0.038) | −0.000 (0.003) |
> | **期内被引数 (cits_num_during)** | −0.011*** (0.001) | −0.008*** (0.001) | −12.276*** (2.230) | −0.126*** (0.032) | −0.014*** (0.002) |
> | **前期颠覆数 (D_num_before)** | −0.015*** (0.003) | −0.016*** (0.003) | −59.355*** (2.112) | −0.955*** (0.043) | −0.008 (0.005) |
> | **期内颠覆数 (D_num_during)** | 0.029*** (0.002) | 0.029*** (0.002) | 85.637*** (3.779) | 1.162*** (0.043) | 0.040*** (0.003) |
> | **前期发文量 (#pub_before)** | — | −0.000 (0.001) | −2.902*** (0.857) | −0.031** (0.013) | −0.002 (0.001) |
> | **期内发文量 (#pub_during)** | 0.002*** (0.000) | 0.001*** (0.000) | 2.026*** (0.384) | 0.029*** (0.005) | 0.003*** (0.001) |
> | **前期团队规模 (team_size_before)**| — | −0.001 (0.001) | −2.755*** (0.713) | −0.017 (0.011) | −0.001 (0.001) |
> | **期内团队规模 (team_size_during)**| −0.001 (0.007) | −0.001 (0.007) | 1.800* (0.004) | −0.049*** (0.785) | −0.001 (0.396) |
> | **样本量（N）** | 19,152 | 19,152 | 19,152 | 19,152 | 19,152 |
> | **领域固定效应** | 是 | 是 | 是 | 是 | 是 |
> | **决定系数 ($R^2$)** | 0.189 | 0.195 | 0.782 | 0.822 | 0.281 |
> | **调整后决定系数（调整后 $R^2$）** | 0.188 | 0.194 | 0.782 | 0.822 | 0.281 |
>
> **模型说明** 括号内为稳健[[Standard Error|标准误]]；*** $p < .001$, ** $p < .01$, * $p < .05$。模型 1 与模型 2 基于原始 $D_5$ 因变量，由于数值高度聚集于 0 附近导致系数绝对值偏小；模型 3 采用百分位标准化拉开梯度；主模型（模型 4）采用无参考分母的 $D_{noR}^5$ 变体，模型解释力达 $R^2 = 0.822$；模型 5 为算术求和加总对照模型。

> [!sub-claim] 2. 爆发期内发表常规高引成果对颠覆度产生净[[Motivation Crowding-Out Effect|挤出效应]]

> [!case] 单篇成果属性对阶段颠覆度增量的边际贡献情境测算
> 基于主模型（模型 4）测算单篇成果的微观边际贡献：当学者在特定生涯阶段增发一篇具备相应特征的成果时，各回归变量联动变化对总体颠覆度增量 $D_{diff}$ 的综合影响分解如下：
>
> | 单篇成果特征分类 | 爆发期之前发表该成果对 $D_{diff}$ 的边际影响 | 爆发期之内发表该成果对 $D_{diff}$ 的边际影响 |
> |---|---|---|
> | **无引用的纯探索成果（零被引论著）** | **−0.031** | **+0.029** |
> | **获引用但非颠覆的常规成果（高引发展型）** | **+0.022** | **−0.097** |
> | **获引用且具颠覆性的突破成果（高引颠覆型）** | **−0.933** | **+1.065** |
>
> **微观算式推导与机理解析**
> - **情境 A：无引用的试错成果（零被引）**
>   - 在爆发期前发表：仅使 `#pub_before` 增加 1，其边际贡献等于 `#pub_before` 的系数，即 **−0.031**。
>   - 在爆发期内发表：使 `#pub_during` 增加 1，其边际贡献等于 `#pub_during` 的系数，即 **+0.029**。
>   - *理论含义*：在爆发期内，即便发表未获引用的试错作品，也能通过扩大尝试规模带来正向颠覆增益，支持了通过海量探索博取机遇的试错假说。
> - **情境 B：获引用但无颠覆度的常规成果（发展型）**
>   - 在爆发期前发表：使 `#pub_before` 增加 1（−0.031）、`cits_num_before` 增加 1（+0.053），综合边际贡献为 $(−0.031) \times 1 + (0.053) \times 1 + (−0.955) \times 0 = \mathbf{+0.022}$。
>   - 在爆发期内发表：使 `#pub_during` 增加 1（+0.029）、`cits_num_during` 增加 1（−0.126），综合边际贡献为 $(0.029) \times 1 + (−0.126) \times 1 + (1.162) \times 0 = \mathbf{−0.097}$。
>   - *理论含义*：在爆发期内发表纯粹巩固既有框架的常规高引工作，其综合效应为负（−0.097）。这表明学者在爆发期内将有限的认知与时间精力配置于常规高引工作，会对颠覆性范式突破产生实质性的资源挤出。
> - **情境 C：获引用且具高颠覆度的原创突破成果（颠覆型）**
>   - 在爆发期前发表：使 `#pub_before` +1、`cits_num_before` +1、`D_num_before` +1，综合贡献为 $(−0.031) + (0.053) + (−0.955) = \mathbf{−0.933}$（拉高了基线颠覆度，导致期内相对增量被动缩小）。
>   - 在爆发期内发表：使 `#pub_during` +1、`cits_num_during` +1、`D_num_during` +1，综合贡献为 $(0.029) + (−0.126) + (1.162) = \mathbf{+1.065}$。
>   - *理论含义*：爆发期内完成一项兼具高被引与高颠覆度的顶尖代表作，对个体阶段颠覆度的拉升幅度突破 1.0 单位，成为推动颠覆增量实现显著增长的关键来源。

---

> [!finding-cards] 核心发现
> 1. **爆发期颠覆度显著更高** 经济学家在学术爆发期内的成果颠覆度显著超越爆发期前与爆发期后（配对检验 $p < .001$），证实学术爆发期是质量卓越与范式革新并存的黄金窗口。
> 2. **颠覆峰值早于引文峰值** 学者最具颠覆性成果的发表时机集中于入行后 14 至 16 年的中前期，系统性早于其职业生涯中引文累积达到极值的成熟期，展现出鲜明的引文承认时滞。
> 3. **发文规模驱动创新边界** 爆发期内发文数量的提升显著正向预测颠覆度增量（$\beta = 0.029, p < .001$），支持通过高频探索与概念试错促成重大范式突破的机会构型机制。
> 4. **常规高引成果的挤出效应** 爆发期内被引论著数量的增多对整体颠覆度增量产生负向抑制（$\beta = -0.126, p < .001$；情境边际贡献 −0.097），印证了常规解谜对颠覆性探索的资源占用。

> [!stat-cards]- 核心数据
> - **21,271** 纳入全样本追踪的资深经济学家总数。
> - **19,152** 满足前后 2 年窗口对比要求并纳入计量回归分析的学者样本规模。
> - **3.67** 样本中学者学术爆发期的平均持续时长（标准差 3.33 年）。
> - **13.09** 学者从入行到迎来首个学术爆发期的平均时间跨度（标准差 8.34 年）。
> - **14–16** 学者发表前若干篇顶尖颠覆性论著的平均职业学术年龄。
> - **0.03** 学者在爆发期内相比爆发期前的 DCG 颠覆度净增量均值（标准差 0.08）。

---

> [!citation-card] 资助机构应当优化对中年探索期科研人员的容错资助
> 颠覆性产出（生涯中前期）与引文认可（生涯中后期）之间的时序脱节表明，科技资助机构应当在不同生涯阶段持续维持高容错度的探索性资助，而非将资源过度集中于初入行[[Early-Career Researchers|青年学者]]或晚期成熟团队。处于入行 14 至 16 年的中年学者正迎来其最具颠覆性的阶段，为其提供灵活的资助机制有助于激发重大的开拓性发现。此外，发文生产力与颠覆度之间的正向联系进一步强化了资助计划应当包容探索试错、鼓励科研人员积极推进发表的政策价值。
>
> *First, the temporal gap between disruptive output (early-mid career) and citation recognition (mid-late career) suggests that funding agencies could optimize support by sustaining risk-tolerant grants across career stages rather than concentrating resources on early-career researchers. For example, mid-career scientists—who our analysis shows are often entering their most disruptive phases—may benefit from flexible funding schemes that allow them to build on exploratory work initiated earlier... Second, the link between productivity and disruptiveness underscores the value of funding programs that support prolific output and iterative experimentation without penalizing incremental or failed explorations.*

> [!implication]- 科技资助政策与科研评价体系的改革推论
> - **突破青年人才计划的刚性年龄门槛** 既然最具颠覆性成果的发表峰值处于入行后 14 至 16 年（对应生理年龄多在 40 岁上下及以后），传统以 35 岁或 40 岁为硬性红线的青年人才计划恰恰将处于颠覆爆发前夕的黄金梯队排除在外。
> - **规避对短期高引指标的考核偏好** 爆发期内常规高引论著对整体颠覆度表现出负向替代效应，若科研考核过度捆绑短期被引频次，将诱导科研人员放弃高风险颠覆方向转向安全平庸的解谜型研究。
> - **设立支持海量试错的长周期稳定资助** 发文总量对颠覆度的正向拉动证实了试错规模效应，资助机构应当建立对探索失败免责的包容性评价标准，鼓励科学家通过密集的学术发表尝试拓展范式边界。

---

> [!warning] 研究局限与适用边界
> - **数据库收录范围限制** 研究主要依赖微软学术图谱，对未被完全索引的书籍、工作底稿（Working Papers）或小众期刊论著可能存在覆盖不全问题。
> - **[[Domain Specificity|学科特异性]]与泛化边界** 主样本聚焦于经济学领域（成果署名普遍按姓氏字母排序且团队规模相对较小），尽管在计算机科学、地质学与生物学中得到了相似的结论，但在数千人跨国协作的[[Big Science|大科学]]物理实验等领域的适用性仍需谨慎检验。
> - **聚合算法参数敏感性** DCG 聚合算法引入了对数衰减权重，虽然克服了均值与求和法的缺陷，但权重的阶梯设定对特定极端成果的敏感度仍依赖规范判断。
> - **颠覆性指标本身的结构演化** 现代科技文献参考文献列表整体膨胀，可能对跨年代的原始颠覆度产生系统性挤压漂移。

---

## 来源

- [[sources/Chen_2025_HSSC/Chen_2025_HSSC|Chen_2025_HSSC]]
