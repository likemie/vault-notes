---
summary: "一种系统评估公共政策、工程项目与投资方案经济合理性的量化分析方法；通过将全部直接与间接收益与成本统一折算为货币现值并计算净现值或收益成本比，在新公共管理中被广泛用于微观决策，但因其静态已知假设与对激进创新外溢的系统性低估而在使命政策理论中受到深刻批判。"
type: method
method_type: quantitative
method_family: "quantitative"
method_related_count: 10
method_related_level: 1
method_related_stars: "⭐"
method_related_color: "#dcfce7"
cssclasses:
  - method-manual
tags:
  - method/quantitative
  - method/policy-evaluation
  - welfare-economics
  - cost-benefit-analysis
  - public-policy
  - new-public-management
related_concepts:
  - "[[New Public Management]]"
  - "[[Counterfactual]]"
  - "[[Paradigm]]"
  - "[[Grand Challenges]]"
  - "[[Alienation]]"
  - "[[Disruptive Innovation]]"
  - "[[Market Failure]]"
  - "[[Lead-and-Learn Paradigm]]"
related_theories: []
related_persons: []
related_facts: []
related_arguments:
  - "[[Argument_Kattel_Mazzucato_2018_ICC]]"
related_methods:
  - "[[Analytic Framework]]"
confidence: high
status: active
created: 2026-10-03
updated: 2026-12-21
title: Cost-Benefit Analysis
aliases:
  - 成本收益分析
  - 成本效益分析
  - CBA
  - 成本–收益分析
  - 成本效益分析法
---

---

> [!def] Cost-Benefit Analysis
> **成本收益分析（Cost-Benefit Analysis, CBA / 成本效益分析）** 是一种基于新古典福利经济学与微观经济学理论的规范性政策与项目量化评估方法；它通过将特定公共政策、基础设施投资或技术方案在整个生命周期内所引发的全部直接与间接、有形与无形的社会收益（Benefits）与社会成本（Costs）系统识别并折算为统一的货币度量单位，进而利用折现率计算其**净现值（Net Present Value, NPV）** 或**收益成本比（Benefit-Cost Ratio, BCR）**，用以判断该干预是否符合卡尔多–希克斯改进（Kaldor-Hicks Improvement）与经济效率最大化准则（Boardman et al., 2018）。在[[New Public Management|新公共管理]]（NPM）浪潮中，CBA 成为各国政府控制财政开支与审批微观项目的标准金科玉律。[[Argument_Kattel_Mazzucato_2018_ICC|(Kattel & Mazzucato, 2018, p. 798)]]

> [!math] 核心数学模型与决策准则
> **1. 净现值模型（Net Present Value, NPV）**
> $$NPV = \sum_{t=0}^{T} \frac{B_t - C_t}{(1 + r)^t}$$
> 其中，$B_t$ 为第 $t$ 期产生的全部社会收益货币化总额，$C_t$ 为第 $t$ 期的社会成本总额，$r$ 为社会贴现率（Social Discount Rate），$T$ 为评估期年限。当 $NPV > 0$ 时，项目在经济上可行。
>
> **2. 收益成本比（Benefit-Cost Ratio, BCR）**
> $$BCR = \frac{\sum_{t=0}^{T} \frac{B_t}{(1 + r)^t}}{\sum_{t=0}^{T} \frac{C_t}{(1 + r)^t}}$$
> 当 $BCR > 1$ 时，单位成本带来的社会收益大于投入，项目具有经济合理性。

---

> [!process]- 成本收益分析的标准实施链条
> ```mermaid
> flowchart LR
>     Scope["1. 界定干预范围<br>与基准对照组（Counterfactual）"] --> ID["2. 全面识别物理影响<br>（直接与间接产出/外部性）"]
>     ID --> Monetize["3. 货币化定价与估值<br>（市场价格/影子价格/WTP）"]
>     Monetize --> Discount["4. 选定社会贴现率<br>折算 NPV 与 BCR"]
>     Discount --> Sens["5. 敏感性分析与风险检验<br>（参数鲁棒性评估）"]
> ```
> 1. **[[Counterfactual|反事实]]界定** 确定政策干预存在与不存在时的两种情境基准。
> 2. **影响识别** 列出项目在环境、健康、经济与时间上的全部正负效应。
> 3. **影子价格度量** 利用支付意愿（Willingness to Pay, WTP）或避免成本法将非市场价值（如生命统计价值、洁净空气）转化为货币数值。
> 4. **贴现折现** 运用社会贴现率消除跨期资金的时间价值差异。
> 5. **敏感性检验** 测试贴现率波动与极端情境下的决策稳健性。

---

> [!tension-table] [[New Public Management|新公共管理]]微观 CBA 评估 vs. 使命导向动态演化评估深度对比
>
> | 评估维度 | 传统微观成本收益分析（CBA / NPM [[Paradigm\|范式]]） | 使命导向动态演化评估（Lead-and-Learn 范式） |
> |:---|:---|:---|
> | **基本假设** | 假设未来技术与市场结果的概率分布已知且可测。 | 承认创新充满根本不确定性（Fundamental Uncertainty）。 |
> | **视野盲区** | **青蛙视角（Frog View）** 局限于单个孤立项目的短期合规。 | **全景演化视角** 关注跨部门投资组合与全系统结构跃迁。 |
> | **对外溢效应处理** | 将非预期外溢视为分析误差或次要副产品，难以量化。 | 将跨领域技术与制度外溢视为使命政策的核心演化资产。 |
> | **贴现惩罚机制** | 高贴现率使得 20–30 年后的气候与健康长期收益几乎归零。 | 强调代际正义与不可逆生态红线，摆脱机械金融贴现。 |
> | **容错与试错** | 零容忍失败；项目受挫被判定为 CBA 预测失误与行政失职。 | 将探索性失败视为组织积累动态能力的必要学习成本。 |

> [!citation-card] 成本收益分析在应对[[Grand Challenges|重大挑战]]中的青蛙视角[[Alienation|异化]]
> 传统新公共管理改革强行将所有公共决策塞入狭隘的成本收益[[Analytic Framework|分析框架]]，形成了只盯住微观可见指标的“青蛙视角”（Frog View）。面对[[Disruptive Innovation|颠覆性创新]]与 21 世纪重大社会挑战，CBA 假设事前的成本与产出能够被精确量化预测，这在本质上抹杀了前沿探索的根本不确定性，导致公共机构不敢承担高风险探索，系统性扼杀具有巨大长期社会外溢的突破性使命。[[Argument_Kattel_Mazzucato_2018_ICC|(Kattel & Mazzucato, 2018, pp. 797–798)]]
>
> *Innovation policy needs to shift from the existing support-and-measure approach (find [[Market Failure]]; fix it with a support instrument; and measure the impact with CBA) to a [[Lead-and-Learn Paradigm|lead-and-learn approach]]... CBA assumes static efficiency and predictable outcomes, inherently penalizing bold, open-ended, high-uncertainty missions.*

---

> [!method-limits] 价值通约与生命货币化的伦理边界
> - **单一货币尺度的翻译损耗** 作为[[Utilitarianism|功利主义]]在政府与企业决策中的典型工具，成本效益分析试图通过将全部收益与成本折算为货币金额来赋予复杂社会选择以理性与严谨性，但将生命、健康、尊严等异质道德善压平至同一尺度往往引发强烈的道德反感。[[Argument_Sandel_2009_AllenLane_Ch02|(Sandel, 2009, pp. 41–46)]]
> - **忽略非财政后果的狭隘核算** 烟草巨头菲利普·莫里斯（Philip Morris）曾委托开展捷克吸烟财政成本效益研究，得出吸烟者早逝可为国库节省养老金与老年医疗支出、每年净赚 1.47 亿美元的结论；此类分析无视生命损失与家庭痛苦，引发舆论哗然并迫使企业公开道歉。[[Argument_Sandel_2009_AllenLane_Ch02|(Sandel, 2009, pp. 42–43)]]
> - **为人类生命标价的道德争议** 福特公司在 1970 年代“平托”（Pinto）油箱易爆案中援引美国国家公路交通安全管理局（National Highway Traffic Safety Administration, NHTSA）每条人命 20 万美元的估算，认定每辆车花费 11 美元加装安全装置不划算，遭陪审团裁决巨额惩罚性赔偿；2003 年美国环境保护署（Environmental Protection Agency, EPA）在空气污染标准评估中将 70 岁以上老人生命估值从 370 万美元降至 230 万美元，因被斥为“老年人折扣”而在抗议声中撤回报告。[[Argument_Sandel_2009_AllenLane_Ch02|(Sandel, 2009, pp. 43–45)]]
> - **隐性权衡的辩护与限度** 成本效益分析支持者援引限速调整的计量研究（如美国将限速从每小时 55 英里提至 65 英里，按小时工资折算通勤时间节省后相当于隐性为每条人命定价 154 万美元），主张既然社会选择不可避免地以安全换取便利，公开透明地货币化权衡更为理性；批评者则认为人们对生命标价的抗拒恰恰反映了多种道德价值难以在单一量表上通约。[[Argument_Sandel_2009_AllenLane_Ch02|(Sandel, 2009, pp. 45–46)]]

> [!evidence-grid-a] 相关研究索引
> - [[Argument_Kattel_Mazzucato_2018_ICC|Kattel and Mazzucato (2018)]] — 批判传统微观成本收益分析的静态效率假设与“青蛙视角”对使命导向创新外溢的系统性低估。
> - [[Argument_Sandel_2009_AllenLane|Sandel (2009)]] — 在[[Argument_Sandel_2009_AllenLane_Ch02|第 2 章]]中借捷克吸烟财政报告、福特平托油箱案、环保署老年折扣与限速统计生命价值研究，剖析成本效益分析背后的功利主义单一尺度困境。


