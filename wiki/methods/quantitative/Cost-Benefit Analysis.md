---
title: Cost-Benefit Analysis
aliases:
  - 成本收益分析
  - 成本效益分析
  - CBA
  - 成本–收益分析
  - 成本效益分析法
summary: "一种将公共政策、工程项目与投资方案的全部收益与成本统一折算为货币现值并计算净现值或收益成本比的量化评估方法；在新公共管理与功利主义决策中应用广泛，但在应对根本不确定性与人类生命及道德价值通约时面临深刻局限。"
type: method
method_type: quantitative
method_family: "quantitative"
method_related_count: 19
method_related_level: 1
method_related_stars: "⭐"
method_related_color: "#dcfce7"
cssclasses:
  - method-manual
tags:
  - method/quantitative
  - method/model
  - method/policy-evaluation
  - welfare-economics
  - cost-benefit-analysis
  - public-policy
  - new-public-management
related_concepts:
  - "[[New Public Management]]"
  - "[[Unit of Analysis]]"
  - "[[Value of a Statistical Life]]"
  - "[[Grand Challenges]]"
  - "[[Alienation]]"
  - "[[Disruptive Innovation]]"
  - "[[Market Failure]]"
  - "[[Lead-and-Learn Paradigm]]"
  - "[[Counterfactual]]"
  - "[[Paradigm]]"
  - "[[Mission-Oriented Innovation Policy]]"
  - "[[Human Dignity]]"
  - "[[Commensuration]]"
related_theories:
  - "[[Utilitarianism]]"
related_persons:
  - "[[Jeremy Bentham]]"
related_facts: []
related_arguments:
  - "[[Argument_Kattel_Mazzucato_2018_ICC]]"
  - "[[Argument_Sandel_2009_AllenLane_Ch02]]"
  - "[[Argument_Sandel_2009_AllenLane]]"
related_methods:
  - "[[Analytic Framework]]"
confidence: high
status: active
created: 2026-10-03
updated: 2026-12-30
---

---

> [!def] Cost-Benefit Analysis
> **成本收益分析（Cost-Benefit Analysis, CBA / 成本效益分析）** 是一种基于新古典福利经济学与[[Utilitarianism|功利主义]]单一价值尺度理念的规范性政策与项目量化评估方法；它通过将公共政策、基础设施投资或安全规制方案在整个生命周期内引发的全部直接与间接、有形与无形的社会收益与社会成本系统识别并折算为统一的货币度量单位，再利用社会贴现率计算**净现值（Net Present Value, NPV）** 或**收益成本比（Benefit-Cost Ratio, BCR）**，用以判断干预是否符合卡尔多–希克斯改进（Kaldor-Hicks Improvement）与经济效率最大化准则（Boardman et al., 2018）。在[[New Public Management|新公共管理]]（New Public Management, NPM）浪潮中，CBA 成为各国政府控制财政开支与审批微观项目的标准工具。[[Argument_Kattel_Mazzucato_2018_ICC|(Kattel & Mazzucato, 2018, p. 798)]]; [[Argument_Sandel_2009_AllenLane_Ch02|(Sandel, 2009, p. 41)]]

> [!method-scope] 方法范围
> - **研究对象** 公共政策、基础设施工程、环境与安全规制标准、企业产品安全改造以及公共财政投资项目。
> - **问题类型** 事前可行性评估、事后经济效率评价与备选方案的净货币效益排序。
> - **[[Unit of Analysis|分析单位]]** 单项政策干预、工程项目、规制标准或特定生命周期内的财政预算单元。
> - **输出形式** 货币化净现值（NPV）、收益成本比（BCR）、[[Value of a Statistical Life|统计生命价值]]估值及敏感性分析区间。

> [!citation-card] 成本收益分析在应对[[Grand Challenges|重大挑战]]中的青蛙视角[[Alienation|异化]]
> 传统新公共管理改革强行将所有公共决策塞入狭隘的成本收益[[Analytic Framework|分析框架]]，形成了只盯住微观可见指标的青蛙视角（Frog View）。面对[[Disruptive Innovation|颠覆性创新]]与 21 世纪重大社会挑战，CBA 假设事前的成本与产出能够被精确量化预测，这在本质上抹杀了前沿探索的根本不确定性，导致公共机构不敢承担高风险探索，系统性扼杀具有巨大长期社会外溢的突破性使命。[[Argument_Kattel_Mazzucato_2018_ICC|(Kattel & Mazzucato, 2018, pp. 797–798)]]
>
> *Innovation policy needs to shift from the existing support-and-measure approach (find [[Market Failure]]; fix it with a support instrument; and measure the impact with CBA) to a [[Lead-and-Learn Paradigm|lead-and-learn approach]]... CBA assumes static efficiency and predictable outcomes, inherently penalizing bold, open-ended, high-uncertainty missions.*

---

> [!formula] 核心数学模型与决策准则
> **1. 净现值模型（Net Present Value, NPV）**
> $$NPV = \sum_{t=0}^{T} \frac{B_t - C_t}{(1 + r)^t}$$
> 其中，$B_t$ 为第 $t$ 期产生的全部社会收益货币化总额，$C_t$ 为第 $t$ 期的社会成本总额，$r$ 为社会贴现率（Social Discount Rate），$T$ 为评估期年限。当 $NPV > 0$ 时，项目在经济上可行。
>
> **2. 收益成本比（Benefit-Cost Ratio, BCR）**
> $$BCR = \frac{\sum_{t=0}^{T} \frac{B_t}{(1 + r)^t}}{\sum_{t=0}^{T} \frac{C_t}{(1 + r)^t}}$$
> 当 $BCR > 1$ 时，单位成本带来的社会收益大于投入，项目具有经济合理性。

---

> [!proc] 成本收益分析的标准实施流程
> 1. **[[Counterfactual|反事实]]界定** 确定政策干预存在与不存在时的两种情境基准。
> 2. **影响识别** 列出项目在环境、健康、经济与时间上的全部直接与间接正负效应。
> 3. **影子价格度量** 利用支付意愿（Willingness to Pay, WTP）或避免成本法将非市场价值（如统计生命价值、洁净空气）转化为货币数值。
> 4. **贴现折算** 运用社会贴现率消除跨期资金的时间价值差异，计算 NPV 与 BCR。
> 5. **敏感性检验** 测试贴现率波动与极端情境下的决策稳健性。

---

> [!tension-table] [[New Public Management|新公共管理]]微观 CBA 评估 vs. 使命导向动态演化评估对比
>
> | 评估维度 | 传统微观成本收益分析（CBA / NPM [[Paradigm\|范式]]） | 使命导向动态演化评估（Lead-and-Learn 范式） |
> |:---|:---|:---|
> | **基本假设** | 假设未来技术与市场结果的概率分布已知且可测。 | 承认创新充满根本不确定性（Fundamental Uncertainty）。 |
> | **视野盲区** | **青蛙视角（Frog View）** 局限于单个孤立项目的短期合规。 | **全景演化视角** 关注跨部门投资组合与全系统结构转型。 |
> | **对外溢效应处理** | 将非预期外溢视为分析误差或次要副产品，难以量化。 | 将跨领域技术与制度外溢视为使命政策的核心演化资产。 |
> | **贴现惩罚机制** | 高贴现率使得 20–30 年后的气候与健康长期收益几乎归零。 | 强调代际正义与不可逆生态红线，摆脱机械金融贴现。 |
> | **容错与试错** | 零容忍失败；项目受挫被判定为 CBA 预测失误与行政失职。 | 将探索性失败视为组织积累动态能力的必要学习成本。 |

---

> [!method-fit] 适用判断
> - **适合使用** 边界清晰、概率分布相对可测、收益与成本均具备可靠市场价格或可比货币口径的微观工程项目与财政预算比较。
> - **谨慎使用** 涉及长期生态红线、人类生命安全定价或跨部门技术外溢的公共政策，须辅以多准则评估与伦理审议。[[Argument_Sandel_2009_AllenLane_Ch02|(Sandel, 2009, pp. 41–46)]]
> - **不适合使用** 面临根本不确定性的前沿[[Mission-Oriented Innovation Policy|使命导向创新政策]]，以及道德善与[[Human Dignity|人格尊严]]无法无损折算为货币的规范抉择。[[Argument_Kattel_Mazzucato_2018_ICC|(Kattel & Mazzucato, 2018, pp. 797–798)]]; [[Argument_Sandel_2009_AllenLane_Ch02|(Sandel, 2009, pp. 41–48)]]

---

> [!method-limits] 方法局限与伦理边界
> - **静态效率假设与创新外溢低估** 传统 CBA 依赖事前精确量化预测与高贴现率，将长期技术与制度外溢视作误差，系统性惩罚高风险、长周期的使命导向公共探索。[[Argument_Kattel_Mazzucato_2018_ICC|(Kattel & Mazzucato, 2018, pp. 797–798)]]
> - **单一货币尺度的换算失真** 作为[[Utilitarianism|功利主义]]在政府与企业决策中的典型工具，CBA 将生命、健康与尊严等异质道德善压平至同一货币尺度，常在换算中遗漏关键道德考量并引发强烈反感。[[Argument_Sandel_2009_AllenLane_Ch02|(Sandel, 2009, pp. 41–46)]]
> - **狭隘财政核算的伦理盲区** 菲利普·莫里斯（Philip Morris）委托评估吸烟对捷克国家预算的影响，得出烟民早逝可为国库节省养老金与老年医疗支出、每年净赚 1.47 亿美元的结论，因无视生命损失与家庭痛苦而引发公关危机并迫使企业公开道歉。[[Argument_Sandel_2009_AllenLane_Ch02|(Sandel, 2009, pp. 42–43)]]
> - **为人类生命标价的道德争议** 福特公司在 1970 年代平托油箱易爆案中援引美国国家公路交通安全管理局（National Highway Traffic Safety Administration, NHTSA）每条人命 20 万美元的估算，判定每辆车花 11 美元加装安全装置不划算，遭陪审团裁决巨额惩罚性赔偿；2003 年美国环境保护署（Environmental Protection Agency, EPA）在空气污染标准评估中将 70 岁以上老人生命估值从 370 万美元降至 230 万美元，因遭抗议老年人折扣而撤回报告。[[Argument_Sandel_2009_AllenLane_Ch02|(Sandel, 2009, pp. 43–45)]]
> - **隐性权衡辩护与价值不可[[Commensuration|通约]]** 支持者援引美国限速调整的计量研究（Ashenfelter & Greenstone, 2004：限速由每小时 55 英里提至 65 英里，按时薪折算省时收益相当于隐性为每条人命定价 154 万美元），主张既然社会用安全换便利不可避免，公开货币化权衡更为理性；批评者则认为人们对生命标价的抗拒恰恰反映了多种道德价值难以在单一量表上[[Commensuration|通约]]。[[Argument_Sandel_2009_AllenLane_Ch02|(Sandel, 2009, pp. 45–46)]]

---

> [!entry-map] 相关理论与方法
>
> | 条目 | 类型 | 关系 |
> |:-----|:-----|:-----|
> | [[Utilitarianism]] | 理论 | 为将异质收益与成本折算为单一价值尺度并加总比较提供古典伦理哲学基础。[[Argument_Sandel_2009_AllenLane_Ch02\|(Sandel, 2009, p. 41)]] |
> | [[Commensuration]] | 概念 | 揭示将不同质态（含生命与安全）折算为同一货币公分母的社会建构与道德争议。[[Argument_Sandel_2009_AllenLane_Ch02\|(Sandel, 2009, pp. 41–46)]] |
> | [[New Public Management]] | 概念 | 推动 CBA 成为政府财政审批与微观项目绩效评估常规标准的公共行政范式。[[Argument_Kattel_Mazzucato_2018_ICC\|(Kattel & Mazzucato, 2018, p. 798)]] |
> | [[Lead-and-Learn Paradigm]] | 概念 | 针对 CBA 静态效率局限提出的动态演化与使命导向政策评估替代思路。[[Argument_Kattel_Mazzucato_2018_ICC\|(Kattel & Mazzucato, 2018, pp. 797–798)]] |
> | [[Jeremy Bentham]] | 人物 | 提出单一效用尺度与总账加总原则的古典功利主义创始人。[[Argument_Sandel_2009_AllenLane_Ch02\|(Sandel, 2009, pp. 34, 41)]] |

---

> [!evidence-grid-a] 相关研究索引
> - [[Argument_Kattel_Mazzucato_2018_ICC|Kattel and Mazzucato (2018)]] — 批判传统微观成本收益分析的静态效率假设与青蛙视角对使命导向创新外溢的系统性低估。
> - [[Argument_Sandel_2009_AllenLane|Sandel (2009)]] — 在[[Argument_Sandel_2009_AllenLane_Ch02|第 2 章]]中借捷克吸烟财政报告、福特平托油箱案、环保署老年人折扣与限速统计生命价值研究，剖析成本效益分析背后的功利主义单一尺度困境。
