---
title: Publication Bias
aliases:
  - 发表偏差
  - 发表偏倚
  - 文件抽屉效应
  - File Drawer Effect
summary: "正面或显著结果比零结果或负面结果更可能被发表或传播的系统性倾向，导致已发表文献库系统性高估干预的真实有效性；元分析中常结合漏斗图、Egger检验、剪补法与失安全数进行综合诊断与稳健性校正"
type: concept
domain: "research-methodology"
related_count: 72
related_level: 7
related_stars: "💎💎⭐"
related_color: "#ddd6fe"
tags:
  - publication-bias
  - file-drawer-effect
  - meta-analysis
  - research-methodology
  - evidence-based-education
related_concepts:
  - "[[Document]]"
  - "[[Epistemology]]"
  - "[[Developer Effect]]"
  - "[[Implementation Fidelity]]"
  - "[[Researcher Degrees of Freedom]]"
  - "[[Variable]]"
  - "[[Preregistration]]"
  - "[[Evaluator Independence]]"
  - "[[Learning Styles]]"
  - "[[Cumulative Knowledge Base]]"
  - "[[Evidence-Based Policy-Making]]"
  - "[[Gray Literature]]"
  - "[[Visible Learning]]"
  - "[[Hypothesis]]"
  - "[[Epistemic Cognition]]"
  - "[[Data Infrastructure]]"
  - "[[Paradigm]]"
  - "[[Evidence-Based Education]]"
  - "[[Knowledge Mobilisation]]"
  - "[[Heterogeneity]]"
  - "[[Typicality]]"
  - "[[Null Hypothesis]]"
  - "[[Zone of Desired Effects]]"
  - "[[Higher-Order Thinking Skills]]"
  - "[[Literature Search]]"
  - "[[Survivorship Bias]]"
related_theories: []
related_methods:
  - "[[Statistical Significance]]"
  - "[[Effect Size]]"
  - "[[Meta-analysis]]"
  - "[[Funnel Plot]]"
  - "[[Trim and Fill Method]]"
  - "[[Fail-Safe N]]"
  - "[[Standard Error]]"
  - "[[Blinding]]"
  - "[[Sample Size Determination]]"
  - "[[Confidence Interval]]"
  - "[[Randomised Controlled Trials]]"
  - "[[Literature Map]]"
  - "[[Meta-meta-analysis]]"
  - "[[Systematic Review]]"
  - "[[Research Synthesis]]"
  - "[[Random-Effects Model]]"
  - "[[Experimental Research]]"
  - "[[Quasi-Experimental Designs]]"
  - "[[Intervention Research]]"
related_persons:
  - "[[Ivan Snook]]"
  - "[[John Hattie]]"
  - "[[Dashun Wang]]"
  - "[[Albert-László Barabási]]"
  - "[[Santo Fortunato]]"
  - "[[Christof Wecker]]"
related_facts:
  - "[[What Works Clearinghouse]]"
  - "[[Creation of REES]]"
related_arguments:
  - "[[Argument_Wolf_2020_JREE]]"
  - "[[Argument_Cartiff_2021_JEP]]"
  - "[[Argument_Revai_2022_ChangingLandscape]]"
  - "[[Argument_Snook_2009_NZJES]]"
  - "[[Argument_Cohen_Manion_Morrison_2011_Routledge_Ch17]]"
  - "[[Argument_Kraft_2023_ER]]"
  - "[[Argument_Hattie_2010_NZJES]]"
  - "[[Argument_Wang_Barabasi_2021_Cambridge_Unit10]]"
  - "[[Argument_Fortunato_2018_Science]]"
  - "[[Argument_Wecker_2016_ZfE]]"
  - "[[Argument_Zhao_2025_JIntell]]"
  - "[[Argument_Higgins_2016_ROE]]"
  - "[[Argument_Cowen_2019_ERE]]"
  - "[[Argument_Higgins_2016_IJRME]]"
  - "[[Argument_Wang_Barabasi_2021_Cambridge_Unit11]]"
  - "[[Argument_Barrenechea_2023_JEC]]"
  - "[[Argument_Hattie_Hamilton_2018_Corwin]]"
  - "[[Argument_Hattie_Hamilton_2020_AsGoodAsGold]]"
  - "[[Argument_Xie_2021_ECNUROE]]"
confidence: high
status: active
created: 2026-05-02
updated: 2026-12-18
---

> [!def] Publication Bias
> 发表偏倚（Publication Bias），也称文件抽屉效应（File Drawer Effect），指具有[[Statistical Significance\|统计显著性]]或正向结论的研究比零效应或负面结果的研究更有可能被学术期刊接收、发表或传播的系统性倾向。在教育实证与教学干预评估中，发表偏倚意味着公开学术[[Document|文献]]库中的加权平均[[Effect Size\|效应量]]往往系统性高估了干预措施的真实有效性；[[Meta-analysis|元分析]]研究者通常通过[[Funnel Plot\|漏斗图]]、Egger 线性回归、[[Trim and Fill Method\|剪补法]]与[[Fail-Safe N\|失安全数]]等多重统计工具对发表偏倚进行系统性审计与效应量下调校正（Rosenthal, 1991; [[Argument_Wolf_2020_JREE\|Wolf et al., 2020, p. 429]]）。

> [!concept-lens|notitle] 概念透镜
> - **含义** 学术出版与资助体系对显著和正面结果的选择性偏好，使公开证据池系统性右偏并脱离真实因果分布。
> - **用途** 帮助[[Meta-analysis\|元分析]]研究者识别和校正证据库的不完整性，为政策制定者提供“公开证据本身可能已被筛选”的警惕与审慎依据。
> - **边界** 发表偏倚不等于有意学术造假，它往往源于学术期刊的出版偏好、研究者的发表激励或资助方的经济利益驱动。

> [!citation-card] [[Epistemology\|认识论]]元分析中的发表偏倚稳健性检验
> 绘制[[Standard Error\|标准误]]与 Fisher's Z 漏斗图并结合剪补法虚拟填补 6 项缺失研究后，效应量从 $d = 0.509$ 下调为 $d = 0.342$，依然高度显著；失安全数检验表明需要 2,593 项未发表的零效应研究才能推翻结论，确立了因果促学效应经受住了发表偏倚的稳健性考验。[[Argument_Cartiff_2021_JEP\|(Cartiff et al., 2021, pp. 484–485)]]
>
> *Visual inspection of the funnel plot suggested possible publication bias. Duval and Tweedie’s trim and fill procedure imputed six studies, adjusting the overall effect to d = 0.342 (95% CI [0.155, 0.528]), which remained statistically significant. Rosenthal’s fail-safe N indicated that 2,593 null-effect studies would be needed to reduce the effect size to non-significance.*

> [!boundary]- 概念边界
> - 不等于选择性报告偏倚（Selective Outcome Reporting） 发表偏倚指整篇研究由于非显著而被锁在“文件抽屉”中（研究级 Study-level）；选择性报告偏倚指同一篇研究内部研究者选择性报告达到显著的结果指标而隐瞒不显著指标（发现级 Finding-level）。[[Argument_Wolf_2020_JREE\|(Wolf et al., 2020, p. 441)]]
> - 不等于[[Developer Effect\|开发者效应]]（Developer Effect） 发表偏倚是开发者效应的一个子机制（约贡献 66%），但开发者效应还涵盖干预[[Implementation Fidelity\|实施保真度]]高、测量工具过度对齐等其他实质机制。
> - 不等于[[Researcher Degrees of Freedom\|研究者自由度]]（Researcher Degrees of Freedom） 研究者自由度发生在数据收集与分析阶段（如灵活调整协[[Variable\|变量]]或离群值剔除标准），而发表偏倚发生在成果投稿与同行评审的传播环节。

---

> [!contrast-table] 偏倚类型与方法学属性辨析
> | 偏倚类型 | 发生阶段 | 作用层级 | 核心机制 | 典型校正与防范方案 |
> |---|---|---|---|---|
> | **[[Publication Bias\|发表偏倚]]（Publication Bias）** | 成果投稿与出版传播 | 研究级（整篇手稿未面世） | 期刊偏好正面“好故事”、资助方压制零结果 | 剪补法、失安全数、[[Preregistration\|研究预注册]]、注册报告 |
> | **选择性报告偏倚（Selective Reporting）** | 数据整理与手稿撰写 | 指标级（单篇内隐瞒部分指标） | 仅汇报 $p < .05$ 的结局变量，隐藏不显著测量 | 方案预注册、多结局指标全量核对表 |
> | **[[Researcher Degrees of Freedom\|研究者自由度]]（Researcher Degrees of Freedom）** | 数据分析与模型建构 | 过程级（模型与样本调试） | p-hacking、事后合理化假设（HARKing）、反复调整缩尾阈值 | [[Blinding\|盲态]]分析、多分析团队验证、预注册分析计划 |
> | **[[Developer Effect\|开发者效应]]（Developer Effect）** | 干预研发、实施与评估全周期 | 方案级（研发者亲自主导实验） | 开发者额外支持提高保真度、自编测验过度对齐、对负面结果选择性发表 | 强制[[Evaluator Independence\|第三方独立评估]]、采用标准化统考测验 |

---

> [!feature] 发表偏倚的多重诱因与生态后果
> [[Argument_Wolf_2020_JREE\|Wolf et al. (2020, p. 429)]] 与 [[Argument_Revai_2022_ChangingLandscape\|Révai (2022, p. 22)]] 揭示了教育研究中发表偏倚的多重动因及其系统性危害：
> - **学术发表压力与期刊偏好** 研究者面临晋升与学术考评压力，商业学术期刊系统性偏爱“引人注目、反常识、显著”的理论证实性研究，零效应与复现研究往往被拒稿。
> - **资助者与开发者的利益驱动** 商业教学产品提供方与项目方有极强动机压制负面评估；即使是受雇的评估团队，也容易因顾及委托方关系而弱化不利结论。
> - **商业化教改热潮与药企式偏倚镜像（Commercial Educational Fads）** [[Argument_Snook_2009_NZJES|Snook et al. (2009, p. 97)]] 指出，教育实证[[Meta-analysis|元分析]]严重依赖公开发表文献，其偏倚机制与医药工业中药企资助试验如出一辙：在利润丰厚的商业化教改热潮中（如商业包装的“[[Learning Styles|学习风格]]”测评、咨询方案与特定教材），未能证实预期积极效果的独立研究往往被束之高阁（文件抽屉效应），而公开见刊的大多是带有商业或理论偏好的正面成果。这种出版过滤致使元分析纳入的文献天然带有系统性正向偏差，进而诱导政策制定者做出盲目采纳昂贵商业项目的错误决策。
> - **阻滞[[Cumulative Knowledge Base\|累积性知识库]]建构** 出版生态对显著正向结果的偏爱导致实证证据碎片化，排斥了零结果与情境复现研究，阻碍了教学改进所需[[Cumulative Knowledge Base\|累积性知识库]]（Cumulative Knowledge Base）的生成，使[[Evidence-Based Policy-Making|循证决策]]者难以辨识真实可靠的有效实践（Burkhardt & Schoenfeld, 2003）。

---

> [!tools] 发表偏倚核心诊断与校正方法族
> - **[[Funnel Plot\|漏斗图]]（Funnel Plot）目视诊断** 以[[Effect Size\|效应量]]为横轴、[[Sample Size Determination\|样本量]]或[[Standard Error\|标准误]]为纵轴绘制散点图；在无偏倚情境下散点呈对称倒漏斗状；若左下角（小样本零结果/负结果）出现明显缺失，提示存在偏倚。
> - **Egger 线性回归检验** 对漏斗图的不对称性进行定量参数检验，以标准化效应量对测量精度进行回归，通过截距项显著性判定漏斗图是否存在统计学不对称。
> - **[[Trim and Fill Method\|剪补法]]（Duval & Tweedie Trim and Fill）** 非参数迭代算法，首先“剪除”导致不对称的极端研究以估计对称中心，随后沿中心对称轴“虚拟填补”缺失的对侧研究，重新计算校正后的合并效应量与[[Confidence Interval\|置信区间]]。[[Argument_Cartiff_2021_JEP\|(Cartiff et al., 2021, p. 484)]]
> - **Rosenthal [[Fail-Safe N\|经典失安全数]]（Fail-Safe N）** 计算需要多少项效应为零的[[Gray Literature|未发表研究]]，才能将当前元分析的合并显著性水平压低至临界值（$\alpha = .05$）；失安全数远超 $5k + 10$ 时，表明结论抗偏倚性强。[[Argument_Cohen_Manion_Morrison_2011_Routledge_Ch17\|(Cohen et al., 2011, Ch17, p. 355)]]
> - **Orwin 失安全数** 针对效应量大小而非单纯 p 值的指标，计算需要多少项零效应研究才能将加权平均效应量降低至具有实质教学意义的阈值以下（如 $d = 0.20$）。[[Argument_Cartiff_2021_JEP\|(Cartiff et al., 2021, p. 485)]]
> - **极端离群值缩尾（Winsorization）** 在开展偏倚检验前，对 Grubbs' 检验检出的极端离群效应量进行缩尾处理（如将 $d = 3.2$ 缩尾至次大值 $d = 2.6$），防止单项极端值扭曲漏斗图基线。

---

> [!concept-proposition] 命题一｜学术发表系统的正向偏好通过压制零效应导致[[Meta-analysis|元分析]]平均[[Effect Size|效应量]]系统性虚高
> **证据池扭曲与效应虚增机制** 探讨学术期刊与资助生态对显著结果的偏爱如何系统性抬高公开文献库中的平均[[Effect Size\|效应量]]，导致教育实践的有效性被普遍高估。

> [!claim] Kraft, M. A.
> **实证效应分布右偏与干预失败率低估** 基于全美[[Randomised Controlled Trials\|随机对照试验]]（RCT）大样本经验分布指出，已发表文献中的效应量分布已被发表偏倚整体推向较大的正向数值；文献中显示的“36% 效应量低于 0.05”实质上严重低估了教育干预的实际失败率。小样本研究若只发现微弱效应，往往因统计功效不足与结果非显著而被埋没于文件抽屉中。[[Argument_Kraft_2023_ER\|(Kraft, 2023, p. 186)]]

> [!claim] Wolf, R., et al.
> **发表偏倚对[[Developer Effect\|开发者效应]]的实质驱动** 运用权重函数模型检验 [[What Works Clearinghouse\|WWC]] 实证库证实，发表偏倚解释了约 66% 的开发者效应。商业出版生态对显著正面结果的选择性接收，使得独立评估的零效应更难见刊，在未经严密校正的情况下，单纯依赖公开文献综合得出的教育干预决策潜藏巨大的虚假有效性风险。[[Argument_Wolf_2020_JREE\|(Wolf et al., 2020, p. 442)]]

> [!claim] [[Argument_Snook_2009_NZJES|Snook et al. (2009, p. 97)]]; [[Argument_Hattie_2010_NZJES|Hattie (2010, p. 88)]]
> **商业偏倚镜像与宏观二阶综合的偏倚继承** 约翰·[[Ivan Snook|斯努克]]等学者指出，商业学术出版对正向结果的偏好与医药研发中的药企偏倚高度相似；当缺乏对未发表文献的严格检索与事后统计校正时，进入[[Meta-analysis|元分析]]的公开文献天然带有正向偏向。[[John Hattie|哈蒂]]在《[[Visible Learning|可见的学习]]》中直接对 800 余项元分析进行二阶合并，却未能对这些元分析是否经过[[Funnel Plot|漏斗图]]或[[Trim and Fill Method|剪补法]]校正进行系统审查。尽管哈蒂（2010）抗辩称同行评审本身就是一种质量控制，但批评者指出同行评审机制恰恰是优先发表显著正向结果、加剧文件抽屉效应的制度源头；二阶综合非但未能消除发表偏倚，反而使底层文献池的系统性虚高在宏观排行榜中被固化和合法化。

> [!claim] [[Dashun Wang|Wang, D.]], & [[Albert-László Barabási|Barabási, A.-L.]]
> **知识空白认知扭曲与负面数据隐匿** 指出发表偏倚对显著正向结果的系统性筛选，在宏观知识图谱层面引发了严重的认知陷阱：[[Literature Map|文献图谱]]中的拓扑空白并不意味着前沿无人涉足，许多空白往往是前人多次尝试但因零效应或反常数据而沉入“文件抽屉”的负面记录；这种负面数据的系统性隐匿使得学者无法将正向结论置于全量实验背景中核验，不仅导致后继研究盲目重蹈覆辙，更损害了实证结论的可复现性与证据强度。[[Argument_Wang_Barabasi_2021_Cambridge_Unit10|(Wang & Barabási, 2021, pp. 227–229)]]

> [!claim] [[Santo Fortunato|Fortunato, S.]], et al.
> **发表筛选对错误假说的经典化定论效应** 福图纳托等在评述科学出版生态时指出，发表偏倚不仅导致效应量虚高，更深刻扭曲了科学自我纠错进程：由于期刊与资助系统系统性倾向于发表证实假设的阳性结果，并系统性压制未能复现或呈零效应的阴性结果，导致即便某个假说最初仅源于统计假象，缺乏反例制衡的学术传播链条也会将其迅速“确立”并固化为长周期内难以动摇的学科经典定论（Canonization of False [[Hypothesis|Hypotheses]]）。[[Argument_Fortunato_2018_Science|(Fortunato et al., 2018, p. 5)]]

---

> [!concept-proposition] 命题二｜多重统计校正与剪补模型可有效检验结论稳健性并还原真实因果边界
> **稳健性诊断与剪补下调** 探讨如何通过[[Funnel Plot\|漏斗图]]、[[Trim and Fill Method\|剪补法]]与[[Fail-Safe N\|失安全数]]等多重统计手段穿透发表偏倚的迷雾，判定核心因果结论是否具有超越发表偏倚的稳健性。

> [!claim] Cartiff, B. M., et al.
> **多重诊断与剪补下调确立因果效应抗偏倚稳健性** 在关于[[Epistemic Cognition\|认识论认知]]干预的一阶[[Meta-analysis\|元分析]]中，漏斗图目视不对称性与 Egger 线性回归检验显著提示文献库中存在潜在的抽屉效应；研究者进而调用 Duval & Tweedie 剪补法虚拟填补了 6 项缺失研究，使总体效应量从 $d = 0.509$ 保守下调为 $d = 0.342$（$95\% \text{ CI } [0.155, 0.528]$），下调后的效应量依然高度显著且处于稳健的中等促进区间；同时 Rosenthal 经典失安全数高达 2,593，Orwin 失安全数表明需要 46 项零效应研究才能将平均效应压低至 $0.20$ 基准以下。这一多重互证规程确立了即使在存在显著发表偏倚的情况下，认识论认知干预的核心因果价值依然具有坚实的统计稳健性。[[Argument_Cartiff_2021_JEP\|(Cartiff et al., 2021, pp. 484–485)]]

---

> [!concept-proposition] 命题三｜[[Meta-meta-analysis|二阶元分析]]复合放大商业出版偏倚，唯有依托独立于期刊出版的开放[[Data Infrastructure|数据基础设施]]方能从源头终结抽屉效应
> **基础设施独立性与一级全量数据归档** 探讨商业学术出版的篇幅与显著性筛选如何导致元数据剥离与偏倚放大，以及中央标准化[[Data Infrastructure|数据基础设施]]如何重塑证据合成[[Paradigm|范式]]。

> [!claim] [[Christof Wecker|Wecker, C.]], et al.
> **商业出版扭曲与全量证据数据基础设施** 商业学术期刊出于篇幅限制常强制删减主要研究的基础统计数据（如实验组与对照组[[Sample Size Determination|样本量]] $n_E, n_C$、标准差 $s_E, s_C$），且因偏好显著正向结果而系统性拒收零效应研究；以 Hattie 为代表的“二阶[[Meta-meta-analysis|元元分析]]”直接抓取各商业期刊发表的一阶元分析进行简单二次汇总，不仅无法消除发表偏倚，反而使抽屉效应与数学估算误差在层级综合中被复合放大。解决该问题的根本出路在于将实证结果归档与商业期刊出版彻底分离，由学术界建立跨机构的中央开放[[Data Infrastructure|数据基础设施]]（Zentrale Datenbank），强制无条件收集所有经资助实证研究的方法、原始数据矩阵与标准化[[Effect Size|效应量]]（统一采用 Hedges' $g$）；同时在学术评价制度中将数据存缴认定为“适合成果清单的学术产品”（Publikationslisten），从而阻断文件抽屉效应，推动[[Evidence-Based Education|循证教育]]走向动态、透明的一阶元分析。[[Argument_Wecker_2016_ZfE|(Wecker et al., 2016, pp. 34–36)]]

---

> [!contrast-table] 所有命题归纳
> | 命题类型 | 核心指向 | 适用情境 | 代表学者 |
> |---|---|---|---|
> | **证据扭曲命题** | 出版与资助生态对显著正面结果的偏好导致文献库效应量系统性虚夸，掩盖真实失败率；压制阴性结果致使错误假说被固化为经典定论；二阶综合面临直接继承并复合放大发表偏倚的制度风险 | 元分析效应量解释、宏观证据库审查、循证政策评估、科学自我纠错评估 | [[Argument_Wolf_2020_JREE\|Wolf et al. (2020)]]; [[Argument_Kraft_2023_ER\|Kraft (2023)]]; [[Argument_Snook_2009_NZJES\|Snook et al. (2009)]]; [[Argument_Hattie_2010_NZJES\|Hattie (2010)]]; [[Argument_Fortunato_2018_Science\|Fortunato et al. (2018)]]; [[Argument_Wang_Barabasi_2021_Cambridge_Unit10\|Wang & Barabási (2021)]] |
> | **稳健性检验命题** | 结合剪补法、失安全数与回归检验可量化偏倚下调幅度，确立核心因果推论的稳健性边界 | 元分析偏倚审计、敏感性分析与稳健性报告 | [[Argument_Cartiff_2021_JEP\|Cartiff et al. (2021)]]; [[Argument_Zhao_2025_JIntell\|Zhao et al. (2025)]] |
> | **基础设施独立归档命题** | 商业出版篇幅与显著性偏爱剥离原始统计量，二阶元分析复合放大偏倚；需建立独立于期刊出版的中央数据基础设施实现全量归档 | 循证证据库建设、科研数据治理与动态一阶元分析 | [[Argument_Wecker_2016_ZfE\|Wecker et al. (2016)]] |

---

> [!dev-timeline] 发表偏倚的概念演变
> - **1940 — Pratt and Rhine 最早检测** 在对 145 项超感知觉实验的[[Systematic Review|系统性综述]]中首次估计未发表研究对汇总效果的影响，开启了对抽屉效应的方法学关注。[[Argument_Higgins_2016_ROE|(Higgins, 2016, p. 35)]]
> - **1991 — Rosenthal [[Fail-Safe N|经典失安全数]]** 提出量化文件抽屉效应的经典方法，通过计算推翻显著结论所需零效应研究数量评估证据稳健性。[[Argument_Cohen_Manion_Morrison_2011_Routledge_Ch17|(Cohen et al., 2011, Ch17, p. 355)]]
> - **1995 — Vevea & Hedges 权重函数模型** 提出针对[[Meta-analysis|元分析]]中不同 p 值区间赋予权重的参数化统计校正模型。
> - **2000 — Duval & Tweedie [[Trim and Fill Method|剪补法]]普及** 提出基于对称性的非参数剪除与虚拟填补算法，成为国际元分析审计发表偏倚的标准配置。
> - **2009 — Snook et al. 药企镜像批判与二阶偏倚累积** 约翰·[[Ivan Snook|斯努克]]等学者指出教育元分析严重依赖公开发表文献，其偏倚机制与医药工业中药企压制负面试验如出一辙；批判宏观二阶综合在未对一阶研究开展[[Funnel Plot|漏斗图]]或剪补法审查的情况下直接合并均值，使文件抽屉效应在层级综合中被放大。[[Argument_Snook_2009_NZJES|(Snook et al., 2009, p. 97)]]
> - **2010 — Hattie 同行评审质控辩护** [[John Hattie|约翰·哈蒂]]回应批评，援引 Schulze (2004) 说明控制偏倚是元分析的核心关切，并主张高度依赖公开发表文献恰恰是通过同行评审机制实现质量控制的有效途径。[[Argument_Hattie_2010_NZJES|(Hattie, 2010, p. 88)]]
> - **2016 — Wecker et al. 批判[[Meta-meta-analysis|二阶元分析]]偏倚倍增与中央[[Data Infrastructure|数据基础设施]]方案** 揭示商业期刊篇幅与显著性偏好对实证元数据的剥离，指出二阶元分析复合放大发表偏倚，提出独立于商业出版的中央标准化证据数据库并倡导将数据存缴计入学术成果清单（Publikationslisten）。[[Argument_Wecker_2016_ZfE|(Wecker et al., 2016, pp. 34–36)]]
> - **2018 — Fortunato et al. 假说经典化定论效应** 科学学跨学科综述指出发表筛选对阴性结果的压制会使脆弱的错误假说被同行机制逐步固化为共同体内的学科经典定论（Canonization of False Hypotheses）。[[Argument_Fortunato_2018_Science|(Fortunato et al., 2018, p. 5)]]
> - **2020 — Wolf et al. 解构[[Developer Effect|开发者效应]]** 将权重函数模型应用于开发者与独立评估[[Effect Size|效应量]]比较，证实发表偏倚贡献了开发者效应的 66%。[[Argument_Wolf_2020_JREE|(Wolf et al., 2020, p. 442)]]
> - **2021 — Cartiff et al. 多方法严密诊断[[Paradigm|范式]]** 在《教育心理学杂志》（JEP）元分析中建立包含离群值缩尾、[[Funnel Plot|漏斗图]]、Egger 回归、剪补法、Rosenthal 及 Orwin 双失安全数的多工具互证规范。[[Argument_Cartiff_2021_JEP|(Cartiff et al., 2021, pp. 484–485)]]
> - **2021 — Wang & Barabási 科学学视角与知识图谱空白扭曲** 从宏观知识网络拓扑切入，揭示发表偏倚导致文件抽屉隐匿大量负面实验，使拓扑空白被误判为未探蓝海；强调公开并比对全量负面数据是提升复现性与破除跟风聚集的关键。[[Argument_Wang_Barabasi_2021_Cambridge_Unit10|(Wang & Barabási, 2021, pp. 227–229)]]
> - **2022 — Révai [[Knowledge Mobilisation|知识动员]]系统批评** 将发表偏倚从统计学技术问题提升至知识动员生态危机高度，揭示出版商偏好对[[Cumulative Knowledge Base|累积性知识库]]的阻滞。[[Argument_Revai_2022_ChangingLandscape|(Révai, 2022, p. 22)]]
> - **2023 — Kraft 教育 [[Randomised Controlled Trials|RCT]] 经验基准** 基于大规模试验实证分布，指出发表偏倚导致教育实证文献中的项目有效率被严重虚夸。[[Argument_Kraft_2023_ER|(Kraft, 2023, p. 186)]]

---

> [!warning] 统计校正模型的前提假设与适用局限
> - **权重函数模型与[[Trim and Fill Method|剪补法]]的模型假设** Vevea-Hedges 权重模型高度依赖发表概率与 p 值区间的先验假设；剪补法假定[[Funnel Plot|漏斗图]]不对称完全源于发表偏倚，但在真实研究中，小样本研究质量较差、干预强度更高或研究间实质[[Heterogeneity|异质性]]同样会导致漏斗图不对称，机械剪补可能过度下调真实效应。[[Argument_Wolf_2020_JREE|(Wolf et al., 2020, p. 442)]]
> - **官方清算机构（[[What Works Clearinghouse|WWC]]）数据的[[Typicality|特殊性]]** 由于美国联邦项目资助合同强制要求提交结题评估报告，美国强效清算中心（WWC）库容中包含了大量独立评估的零效应报告；因此一般商业期刊文献库中的发表偏倚通常远比 WWC 数据严重。
> - **假阳性随机误差与发表偏倚的叠加** 即使所有单个研究均属无偏估计，按照常规统计显著性检验标准，每 20 个无偏估计中预期仍有 1 个错误拒绝[[Null Hypothesis|零假设]]；在发表偏倚筛选下，这类偶然显著的错误结果仍会留存在学术文献中（[[Argument_Cowen_2019_ERE|Cowen, 2019]]）。

> [!critique] 同行评审质控神话与二阶综合中的偏倚累加
> 围绕宏观[[Research Synthesis|证据综合]]是否有效控制了发表偏倚，学界爆发了尖锐的方法论交锋：
> - **同行评审的筛选假象** [[John Hattie|哈蒂]]（[[Argument_Hattie_2010_NZJES|Hattie, 2010, p. 88]]）辩称，依赖已发表文献并通过同行评审把关是“最大化质量控制”的合理手段。然而，[[Ivan Snook|斯努克]]等（[[Argument_Snook_2009_NZJES|Snook et al., 2009, p. 97]]）针锋相对地指出，同行评审制度本身正是诱发文件抽屉效应的核心机制之一：期刊编辑与同行评审专家系统性偏爱具有[[Statistical Significance|统计显著性]]与新颖结论的研究，导致大量严密执行但得出零效应的实证研究被拒之门外。将同行评审等同于“免受发表偏倚”属于严重的[[Epistemology|认识论]]误判。
> - **二阶综合的偏倚无防线继承** 在一阶[[Meta-analysis|元分析]]中，研究者通常借助漏斗图、Egger 检验与剪补法主动探查并校正偏倚；但在跨数百项元分析的宏观二阶综合中，若不对底层元分析的偏倚控制状态进行逐项审计，未受校正的发表偏倚就会作为既定输入流入数据库，使得最终合成的宏观[[Effect Size|效应量]]（如 $d > 0.40$ 的 [[Zone of Desired Effects|Hinge Point]]）系统性虚高。

> [!critique] 基础设施层面的系统性治理方案：中央证据数据库
> [[Argument_Wecker_2016_ZfE|Wecker et al. (2016, pp. 34–36)]] 在对 Hattie 可见学习的方法学批判中，指出仅靠事后统计校正无法彻底解决发表偏倚，必须从科研基础设施层面建立中央证据数据库：
> - **商业出版篇幅限制与元数据剥离** 商业学术期刊对版面篇幅的严苛限制导致刊发文稿普遍删去主要研究的基础统计表（如 $n_E, n_C, s_E, s_C$），使后续[[Meta-analysis|元分析]]丧失严谨加权与[[Standard Error|标准误]]计算的依据；加之期刊对显著性结果的偏爱，形成商业出版维度的系统性偏倚源。
> - **[[Meta-meta-analysis|二阶元分析]]对发表偏倚的复合放大** 像 Hattie 式的二阶元元分析对各商业期刊发表的一阶元分析进行简单再合并，非但不能稀释发表偏倚，反而使初始偏倚与模型估算错误在二次合成中成倍累加。
> - **不分发表状态的全量归档与出版清单激励** 建议将实证研究归档与商业期刊出版彻底分离，由学术共同体建立中央[[Data Infrastructure|数据基础设施]]（Zentrale Datenbank），强制无条件收集所有经资助研究的方法、全量原始数据矩阵与标准化[[Effect Size|效应量]]（统一采用 Hedges' $g$）；同时在制度上将数据存缴直接认定为“适合列入出版物清单的学术成果”（Publikationslisten; Stanat, 2012），从激励机制根源消除文件抽屉效应，为动态一级元分析奠定透明基石。

---

> [!empirical-divider]

> [!ref-table]- [[Meta-analysis\|元分析]]发表偏倚诊断与校正实证结果
> <span class="concept-other-empirical-table-marker" aria-hidden="true"></span>
>
> | 研究 | 样本与情境 | 研究设计 | 偏倚检验工具与指标 | 关键校正结果 | 不确定性或显著性 | 解释边界 |
> |---|---|---|---|---|---|---|
> | [[Argument_Cartiff_2021_JEP\|Cartiff et al. (2021)]] | 认识论认知干预文献库，26 项实验与准实验（28 个独立样本、$N = 4,373$） | [[Random-Effects Model\|随机效应]]元分析多重偏倚诊断 | [[Funnel Plot\|漏斗图]]、Egger 检验、Duval & Tweedie [[Trim and Fill Method\|剪补法]]、Rosenthal 与 Orwin [[Fail-Safe N\|失安全数]] | 漏斗图呈现不对称且 Egger 检验显著；剪补法虚拟填补 6 项研究后效应量从 $d = 0.509$ 下调为 $d = 0.342$；失安全数 $N_{fs} = 2{,}593$；Orwin $N_{fs} = 46$（目标 $d = 0.20$） | 剪补后 $95\% \text{ CI } [0.155, 0.528], p < .001$，仍高度显著 | 严谨的多工具互证证实认识论干预即使扣除潜在发表偏倚后，依然保持稳健的中等因果促进效应（pp. 484–485） |
> | [[Argument_Zhao_2025_JIntell\|Zhao et al. (2025)]] | 生成式 AI 促进[[Higher-Order Thinking Skills\|高阶思维]]的 29 项实验与准[[Experimental Research\|实验研究]]（59 个[[Effect Size\|效应量]]） | 一阶元分析偏倚审计 | 漏斗图目视诊断结合 Egger 线性回归截距检验 | 漏斗图散点大体围绕均值对称分布；Egger 回归截距检验统计量 $t = 1.871, p = 0.066$ | $p > 0.05$ 未达统计显著水平 | 参数检验排除了严重发表偏倚对合并促学效应（$g = 0.609$）的实质性扭曲（pp. 9–10） |
> | [[Argument_Wolf_2020_JREE\|Wolf et al. (2020)]] | [[What Works Clearinghouse\|WWC]] 收录的中小学数学与阅读干预 [[Randomised Controlled Trials\|RCT]]/[[Quasi-Experimental Designs\|QED]] 研究库 | 权重函数模型校正 | Vevea-Hedges 权重函数模型、亚组效应对比 | 开发者研究原始 $ES = +0.292$，校正后 $+0.276$；独立研究原始 $ES = +0.177$，校正后 $+0.200$；组间差异由 0.115 降为 0.076 | 独立研究校正前后差异达显著（$p < .05$） | 证实发表偏倚约解释 66% 的[[Developer Effect\|开发者效应]]，且独立评估更容易受制于期刊选择性发表（p. 442） |
> | [[Argument_Higgins_2016_IJRME\|Higgins and Katsipataki (2016)]]（引 Polanin et al., 2016） | 教育与心理学领域[[Meta-analysis\|元分析]]中的已发表与未发表研究比较 | 二阶综述与发表偏倚幅度汇总 | 已发表研究与未发表研究[[Effect Size\|效应量]]差值 | 已发表与未发表研究之间的典型发表偏倚约为 $0.18$ | $95\% \text{ CI } [0.10, 0.25]$ | 提示未经未发表[[Literature Search\|文献检索]]或偏倚校正的公开文献综合可能系统性高估干预成效（p. 240） |

---

> [!evidence-grid-a|notitle] 相关研究索引
> - [[Argument_Fortunato_2018_Science|Fortunato et al. (2018)]] — 在《科学》综述中剖析发表偏倚与同行评议筛选对科学自我纠错的系统性损害，揭示阴性结果压制诱发错误假说经典化（Canonization of False Hypotheses）的生态机制。
> - [[Argument_Cartiff_2021_JEP|Cartiff et al. (2021)]] — 在[[Epistemic Cognition|认识论认知]][[Meta-analysis|元分析]]中建立[[Funnel Plot|漏斗图]]、Egger 检验、Duval & Tweedie [[Trim and Fill Method|剪补法]]及双[[Fail-Safe N|失安全数]]的多重诊断[[Paradigm|范式]]，确立[[Effect Size|效应量]]经剪补下调（$d = 0.509 \to 0.342$）后依然稳健的实证典范。
> - [[Argument_Wolf_2020_JREE|Wolf et al. (2020)]] — 运用 Vevea-Hedges 权重函数模型检验发表偏倚对[[Developer Effect|开发者效应]]的贡献（解释约 66%），揭示独立评估在出版生态中遭遇的选择性发表风险。
> - [[Argument_Zhao_2025_JIntell|Zhao et al. (2025)]] — 结合漏斗图与 Egger 线性回归检验（$t = 1.871, p = 0.066$）对生成式 AI [[Higher-Order Thinking Skills|高阶思维]]促学效应展开稳健性核查。
> - [[Argument_Kraft_2023_ER|Kraft (2023)]] — 基于全美教育 [[Randomised Controlled Trials|RCT]] 大规模经验分布，指出发表偏倚导致文献库中干预“失败率”被系统性低估。
> - [[Argument_Revai_2022_ChangingLandscape|Révai (2022, p. 22)]] — 从[[Knowledge Mobilisation|知识动员]]复杂系统维度剖析学术出版偏好对教育[[Cumulative Knowledge Base|累积性知识库]]建构的结构性阻滞。
> - [[Argument_Wecker_2016_ZfE|Wecker et al. (2016)]] — 对 Hattie 元分析展开方法学批判，提出建立无条件全量归档的“中央证据数据库”作为从源头治理发表偏倚的基础设施方案。
> - [[Argument_Cohen_Manion_Morrison_2011_Routledge_Ch17|Cohen et al. (2011, Ch17)]] — 教育研究方法经典教材，系统阐述 Rosenthal 文件抽屉方法与元分析偏倚争议。
> - [[Creation of REES]] — 实证教育研究[[Preregistration|预注册]]（REES）制度，旨在通过研究设计前置公开防范发表偏倚与选择性报告。
> - [[Argument_Snook_2009_NZJES|Snook et al. (2009)]] — 结合医药工业药企偏倚镜像，系统批判二阶综合重度依赖公开文献导致发表偏倚被层级放大，揭露缺乏未发表研究审查的方法论漏洞。
> - [[Argument_Hattie_2010_NZJES|Hattie (2010)]] — 回应 Snook et al. 批评，援引 Schulze (2004) 阐明元分析对偏倚控制的方法论关切，辩护同行评审对文献库的质量把关功能。
> - [[Argument_Wang_Barabasi_2021_Cambridge_Unit10|Wang & Barabási (2021)]] — 阐释正结果偏好对前沿空白探索的扭曲，并在[[Argument_Wang_Barabasi_2021_Cambridge_Unit11|第 23 章]]指出科学学依赖发表数据陷入[[Survivorship Bias|幸存者偏差]]，主张打通专利与基金全量申请底表以还原完整科研管线。
> - [[Argument_Barrenechea_2023_JEC|Barrenechea et al. (2023)]] — 系统性综述反思文献语种局限与发表偏倚，指出仅依赖国际英文数据库可能遗漏非英语国家未翻译的本土实证改革经验（p. 5）。
> - [[Argument_Cowen_2019_ERE|Cowen (2019)]] — 指出常规显著性检验下 1/20 的假阳性无偏估计会借发表偏倚存留于文献，且 RCT 与系统综述仍受研究者假设与对照组选择偏倚影响。
> - [[Argument_Hattie_Hamilton_2018_Corwin|Hattie and Hamilton (2018)]] — 指出期刊偏好显著正向结果导致教育元分析易产生假阳性，主张建立研究预注册库并以 $d > 0.40$ 过滤噪声（pp. 47–48）。
> - [[Argument_Hattie_Hamilton_2020_AsGoodAsGold|Hattie and Hamilton (2020a)]] — 承认文件抽屉问题是《[[Visible Learning|可见的学习]]》将显著门槛设在 $d > 0.40$ 以过滤假阳性的重要原因，并呼吁建立类似医学界的全球教育研究预注册库（p. 18）。
> - [[Argument_Higgins_2016_IJRME|Higgins and Katsipataki (2016)]] — 援引 Polanin et al. (2016) 指出教育与心理学元分析中已发表与未发表研究的典型发表偏倚约为 0.18（95% CI 0.10–0.25），说明文件抽屉问题会推高公开综合效应量（p. 240）。
> - [[Argument_Xie_2021_ECNUROE|Xie (2021)]] — 指出中美教育技术[[Intervention Research|干预研究]]均存在小效应或零结果难以发表的偏倚问题，建议政府或第三方机构建立公开数据库收录无显著差异的评估结果。
