---
title: WSB Model
aliases:
  - WSB模型
  - WSB引文模型
  - WSB引文动力学模型
  - Wang-Song-Barabási Model
  - Wang-Song-Barabasi Model
  - Minimal Citation Model
summary: "由 Dashun Wang、Chaoming Song 与 Albert-László Barabási (2013) 提出的单篇文献引文动力学最小模型；系统整合文献指数增长、优先连接、内生适应度与对数正态衰老，推导出累积被引轨迹的封闭解析解与跨学科普适主曲线，证明成果长程终极影响仅由相对适应度支配（Wang & Barabási, 2021）。"
type: theory
theory_field: "science-policy"
theory_related_count: 33
theory_related_level: 3
theory_related_stars: "💎"
theory_related_color: "#ede9fe"
tags:
  - theme/science-policy
  - theme/network-science
  - theme/scientometrics
  - theme/citation-dynamics
related_concepts:
  - "[[Document]]"
  - "[[Heterogeneity]]"
  - "[[Citation Distribution]]"
  - "[[Citation Aging]]"
  - "[[Ultimate Impact]]"
  - "[[Sleeping Beauty in Science]]"
  - "[[Career Collective Impact]]"
  - "[[Variable]]"
  - "[[Competitiveness]]"
  - "[[Learning Economy]]"
  - "[[Research Question]]"
  - "[[Second Act in Science]]"
  - "[[Paradigm]]"
  - "[[Scaling Up]]"
related_theories:
  - "[[Price Cumulative Advantage Model]]"
  - "[[Bianconi-Barabási Model]]"
  - "[[Preferential Attachment in Academia]]"
  - "[[Universality of Citation Distributions]]"
related_methods:
  - "[[Bibliometric Analysis]]"
  - "[[Journal Impact Factor]]"
  - "[[Confidence Interval]]"
related_instruments: []
related_persons:
  - "[[Dashun Wang]]"
  - "[[Chaoming Song]]"
  - "[[Albert-László Barabási]]"
  - "[[Derek de Solla Price]]"
  - "[[Eugene Garfield]]"
  - "[[Lu Liu]]"
  - "[[Santo Fortunato]]"
related_facts:
  - "[[SciSciNet]]"
related_arguments:
  - "[[Argument_Wang_Barabasi_2021_Cambridge_Unit09]]"
  - "[[Argument_Liu_2018_Nature]]"
  - "[[Argument_Fortunato_2018_Science]]"
  - "[[Argument_Lin_2023_SciData]]"
confidence: high
status: active
created: 2026-10-31
updated: 2026-12-08
---

---

> [!theory-position] 理论定位
> - **解释对象** 单篇学术[[Document|文献]]在发表后全生命周期内的引文演化轨迹、篇际引文轨迹的剧烈[[Heterogeneity|异质性]]，以及跨学科普适引文标度律的微观生成机制。
> - **理论问题** 经典的[[Price Cumulative Advantage Model|普赖斯累积优势模型]]与[[Bianconi-Barabási Model|边康尼-巴拉巴西模型]]虽然解释了宏观[[Citation Distribution|引文分布]]的重尾特征与后发成果的反超可能，却将单篇文献的获引能力视为无限持续的过程，忽略了文献生命周期中的注意力衰减与[[Citation Aging|知识老化]]现象；同时，真实单篇文献的年度获引曲线呈现高度多样的波动形态，既有快速爆发后沉寂的跳跃衰减型，也有平稳获引型与迟滞达峰型，传统动力学模型无法用统一方程精确刻画这一微观层面的异质轨迹。
> - **理论类型** 复杂网络竞争生长理论与非平稳引文动力学生成模型。
> - **知识位置** 处于统计物理学、复杂网络科学、[[Bibliometric Analysis|科学计量学]]与科学学的交叉前沿，是连接微观注意力衰减与宏观引文分布演化的核心桥梁。

> [!claim] 核心判断
> 单篇学术文献的引文动态演化由科学系统指数增长、优先连接、内生适应度与对数正态衰老四大机制协同支配。通过对时间与被引量进行无量纲重标度，所有学科与时期的异质引文曲线均坍缩至同一条标准正态累积分布曲线上；文献终极累积被引仅由相对适应度单独决定，与载文期刊的短期曝光红利及时间衰减参数彻底脱钩。[[Argument_Wang_Barabasi_2021_Cambridge_Unit09|(Wang & Barabási, 2021, pp. 210–217)]]

> [!formula] WSB 引文动力学微观方程与累积被引闭式解
> 新成果引用既有文献 $i$ 的微观概率方程表述为：
> 
> $$\Pi_i(t) \propto \eta_i c_i(t) P_i(t)$$
> 
> 其中文献注意力随时间的衰减由对数正态存活概率函数刻画：
> 
> $$P_i(t) = \frac{1}{\sqrt{2\pi}\sigma_i t} \exp\left(-\frac{(\ln t - \mu_i)^2}{2\sigma_i^2}\right)$$
> 
> 结合文献系统总规模的指数扩张，单篇文献在发表后 $t$ 年的累积被引解析闭式解为：
> 
> $$c_i(t) = m \left(e^{\lambda_i \Phi\left(\frac{\ln t - \mu_i}{\sigma_i}\right)} - 1\right)$$
> 
> 式中 $\Phi(x)$ 为标准正态累积分布函数，$m$ 为系统平均参考文献数。当 $t \to \infty$ 时，终身总被引渐近趋近于 $c_i^\infty = m (e^{\lambda_i} - 1)$。

> [!geogebra] WSB 单篇文献引文动力学与[[Ultimate Impact|终极影响]]模拟
> - **横轴** 文献发表后时间 $t$（年）
> - **纵轴** 单篇成果累积被引频次 $c_i(t)$（次）
> - **滑块 lambda** 调节文献相对适应度（$\lambda \in [0.5, 4.5]$），决定文献长程吸引力与终极被引天花板 $c_\infty = m(e^\lambda - 1)$
> - **滑块 mu** 调节紧迫性参数（$\mu \in [0.5, 3.0]$），控制文献进入同行视野的早晚与获引达峰时点 $t_{\text{peak}} = \exp(\mu - \sigma^2)$
> - **滑块 sigma** 调节寿命/衰老参数（$\sigma \in [0.4, 1.8]$），控制注意力衰退速率与峰值后半衰期跨度
> - **参照虚线** 终极引文影响渐近上限 $c_\infty = m(e^\lambda - 1)$，揭示终极影响对时间参数的独立特征
> 
> ![[wiki/assets/geogebra/wsb_citation_model.ggb]]

---

> [!theory-origin] 提出者如何形成理论
> - **提出者与原始文本** [[Dashun Wang|王大顺]]（Dashun Wang）、[[Chaoming Song|宋超明]]（Chaoming Song）与[[Albert-László Barabási|艾伯特-拉斯洛·巴拉巴西]]（Albert-László Barabási）于 2013 年在 Science 发表研究 *Quantifying Long-Term Scientific Impact*，正式确立单篇成果引文动力学最小模型（WSB 模型）。[[Argument_Wang_Barabasi_2021_Cambridge_Unit09|(Wang & Barabási, 2021, pp. 210–213)]]
> - **原初问题** 科学界普遍使用短期被引指标（如两年期[[Journal Impact Factor|期刊影响因子]]）评估成果价值，但个体成果的引文轨迹极其复杂分散；研究者面临的核心难题在于，能否超越宏观稳态引文分布统计，构建能够准确刻画并预测任意单篇文献全周期引文轨迹的微观生成模型。
> - **理论资源与材料** 理论吸收了[[Derek de Solla Price|普赖斯]]的[[Preferential Attachment in Academia|优先连接理论]]、边康尼-巴拉巴西的网络适应度模型，以及信息计量学关于文献老化的经验观测。实证分析基于《物理评论》（Physical Review）自 1893 年创刊以来的百年全量引文网络大数据，以及涵盖自然科学各领域的跨学科期刊数据库。
> - **形成路径** 研究团队识别出驱动成果获引的四个基本机制：系统文献指数扩张、基于存量的优先连接、反映内生学术质量的适应度，以及由对数正态衰老概率支配的注意力衰减。将四大机制整合进连续时间主方程并求出解析解，推导出三参数引文轨迹公式。[[Argument_Wang_Barabasi_2021_Cambridge_Unit09|(Wang & Barabási, 2021, pp. 210–213)]]

> [!dev-timeline] 理论版本与贡献
> - **2013 — 基础 WSB 最小引文动力学模型确立** 王大顺、宋朝鸣与巴拉巴西在 Science 发文，形式化整合四大机制并推导出三参数单篇引文轨迹解析解，确立跨学科普适主曲线坍缩。[[Argument_Wang_Barabasi_2021_Cambridge_Unit09|(Wang & Barabási, 2021, pp. 210–213)]]
> - **2013 — 睡美人与双峰激活轨迹拓展** 将对数正态存活概率拓展为双峰混合分布，成功拟合[[Eugene Garfield|加菲尔德]]引文索引论著与 BCS 超导理论等非典型[[Sleeping Beauty in Science|延迟认可]]与二次爆发文献。[[Argument_Wang_Barabasi_2021_Cambridge_Unit09|(Wang & Barabási, 2021, pp. 213–214)]]
> - **2018 — 与爆发期模型结合推导[[Career Collective Impact|生涯累积影响力]]** [[Lu Liu|刘路]]（Lu Liu）等将 WSB 引文动力学模型与爆发期双状态模型结合，以 WSB 模型的对数正态被引函数作为单篇成果生命周期基准，推导出个体学者全生命周期累积影响力演化的解析方程 $g(t) = g_0(t) + \Delta g(t)$，证实爆发期增量贡献项 $\Delta g(t)$ 主导了个体生涯总影响力的差异。[[Argument_Liu_2018_Nature|(Liu et al., 2018, pp. 398–399)]]
> - **2018 — 《科学》全景综述整合静态分布与动态生长（[[Argument_Fortunato_2018_Science|Fortunato et al., 2018]]）** [[Santo Fortunato|福图纳托]]等人在《科学》发文系统梳理科学学基准模型，将 WSB 微观引文动力学方程与宏观[[Universality of Citation Distributions|引文分布普适性]]相整合，展示经微观参数重标度后跨学科成果引文时序轨迹精确重叠于标准对数正态主曲线，为成果长效影响力预测确立理论基准。
> - **2021 — 科学学实证综合与终极影响定理确立** 王大顺与巴拉巴西在《科学学》中系统集成 WSB 模型，追踪 Cell、PNAS 与 PRB 跨越二十年的实证演化，确立成果长程价值严格由适应度决定、期刊品牌溢价必然衰减的物理极限。[[Argument_Wang_Barabasi_2021_Cambridge_Unit09|(Wang & Barabási, 2021, pp. 214–217)]]
> - **2023 — 大规模工程化解算与长程预测稳健性复现** 林泽、尹亚楠、刘鲁与王大顺在构建 [[SciSciNet]] 时，研发分布式非线性拟合算法，对 36,802 篇物理学长周期成果实施 WSB 模型参数全量解算；实证验证了经验引文轨迹向标准正态累积分布主曲线的普适坍缩，证实基于 15 年历史引文训练期对终身引文的长程预测误差（MAPE）严格保持在 0.15 以下。[[Argument_Lin_2023_SciData|(Lin et al., 2023, Figure 5)]]

---

> [!entry-map] 关键概念与理论构件
> 
> | 构件 | 类型 | 在理论中的功能 |
> |:-----|:-----|:--------------|
> | **相对适应度（$\lambda_i$）** | [[Variable\|变量]]参数 | 刻画文献内生学术价值与吸引同行引用的相对[[Competitiveness\|竞争力]]，在时间无穷大时唯一决定终极引文量。 |
> | **紧迫性（$\mu_i$）** | 变量参数 | 决定文献被学术共同体关注与吸收的时间尺度，直接调控引文增长率达到峰值的早晚。 |
> | **寿命参数（$\sigma_i$）** | 变量参数 | 刻画学术共同体对文献注意力衰减的持续跨度，数值越大代表成果被引的衰老过程越平缓长久。 |
> | **对数正态存活概率（$P_i(t)$）** | 机制函数 | 表征学术同行对特定成果的引用记忆与使用衰减过程，解释文献获引概率随时间推移的必然归零。 |
> | **普适缩放函数（$\Phi(\tilde{t})$）** | 宏观规律 | 将异质引文轨迹映射为标准正态累积分布，证明看似分散随机的个体引文行为受统一动力学法则支配。 |

---

> [!theory-proposition] 命题一｜引文轨迹的篇际异质性源于适应度、紧迫性与寿命的三维正交映射
> 个体文献展现出的引文演化曲线虽然在形态上高度分异，本质上均是三维参数空间 $(\lambda_i, \mu_i, \sigma_i)$ 的特定映射。紧迫性 $\mu_i$ 控制获引达峰时序，寿命 $\sigma_i$ 决定获引衰减半衰期，相对适应度 $\lambda_i$ 决定整体振幅；三者正交独立运作，生成了从快速见顶沉寂、平稳获引到长程发光的全部经验引文轨迹。[[Argument_Wang_Barabasi_2021_Cambridge_Unit09|(Wang & Barabási, 2021, pp. 211–214)]]

> [!example|notitle]
> 在物理学全量数据库中，常规实验报告通常表现为高紧迫性（早达峰）与小寿命（快衰退），而重大理论奠基往往呈现较低紧迫性（晚达峰）与大寿命（长衰退），WSB 模型的三参数能够准确区分两类成果的演化特征。

> [!theory-proposition] 命题二｜无量纲重标度变换揭示微观引文动力学跨越学科的普适标度律
> 尽管不同学科在发表习惯、文献半衰期与团队合作规模上存在显著差异，一旦将单篇文献的自然时间与被引计数按其内生参数进行重标度（$\tilde{t}_i = \frac{\ln t - \mu_i}{\sigma_i}$ 与 $\tilde{c}_i = \frac{\ln(1 + c_i(t)/m)}{\lambda_i}$），不同学科、不同时期的数万篇文献均在统计上严格重合于标准正态累积分布曲线 $\tilde{c} = \Phi(\tilde{t})$，证实微观引用行为受跨领域普适的动力学法则支配。[[Argument_Wang_Barabasi_2021_Cambridge_Unit09|(Wang & Barabási, 2021, pp. 212–214)]]

> [!example|notitle]
> 将《物理评论》百余年论著与自然科学综合期刊成果按其各自拟合参数代入无量纲方程，原本分散交错的数千条[[Learning Economy|经验曲线]]在重标度后完全坍缩至同一条标准 $\Phi(x)$ 主曲线上。

> [!claim] [[Argument_Fortunato_2018_Science|Fortunato et al. (2018)]]
> **微观动力学生长参数与长期引文走势预测** [[Santo Fortunato|桑托·福图纳托]]（Santo Fortunato）等指出，单篇文献的引文轨迹是由适合度参数 $\lambda$、紧迫度参数 $\mu$ 和寿命衰减参数 $\sigma$ 协同决定的确定性动力学过程；WSB 模型克服了传统短期指标对学术潜力的系统性误判，证明通过早期获引数据解算微观参数能够可靠预测成果的长程终身学术影响力。[[Argument_Fortunato_2018_Science|(Fortunato et al., 2018, p. 4)]]

> [!theory-proposition] 命题三｜成果长程终极学术影响由内生适应度唯一决定而与载文期刊声誉无关
> 当考察时间跨度趋于无穷大（$t \to \infty$）时，标准正态累积分布函数趋近于极限值 $\Phi(\infty) = 1$，文献在生命周期内的终极累积被引表达为 $c_i^\infty = m (e^{\lambda_i} - 1)$。该数学推导揭示出：决定文献长程学术影响力的唯一支配变量是相对适应度 $\lambda_i$，紧迫性 $\mu_i$ 与寿命 $\sigma_i$ 仅调节获引的短期速率与波形。顶刊带来的品牌红利与初始曝光仅在发表前数年起效，长程被引均吻合于由适应度预测的理论值。[[Argument_Wang_Barabasi_2021_Cambridge_Unit09|(Wang & Barabási, 2021, pp. 214–217)]]

> [!example|notitle]
> 对发表在 Cell、PNAS 与 PRB 上但具备相近适应度（$\lambda \approx 1$）的论著进行二十年追踪，名刊论著前数年享有曝光优势，但在第二十年时各类期刊成果的累积被引分布高度重叠，最终均稳定吻合于理论极限 $c_\infty \approx 51.5$ 次。

---

> [!theory-use] 框架入口
> - **[[Research Question|研究问题]]** 单篇文献全生命周期引文预测、成果真实学术适应度反推、科研评价中长程价值与短期指标偏倚的分离诊断。
> - **分析对象与单位** 单篇学术论著及其发表后各年度新增与累积被引时序数据。
> - **需要的材料** 拥有精确发表年份、逐年被引时间戳且跨度至少 5 年以上的学术引文数据库。
> - **解释目标** 拟合成果的三参数 $(\lambda, \mu, \sigma)$，预测终极累积被引 $c_\infty$，并分离载文期刊短期曝光效应与成果内生质量。

> [!theory-framework] 命题如何转化为分析维度
> 
> | 理论依据 | 分析维度与提问 | 可观察线索与材料 | 判读规则与边界 |
> |:---------|:---------------|:-----------------|:-----------------|
> | **三维参数拟合（命题一，pp. 211–214）** | 单篇文献在时间轴上的爆发早晚、衰老跨度与总振幅由何种参数组合决定？ | 采集发表后前 5 年的逐年累积引文序列，非线性最小二乘拟合三参数。 | $\mu$ 小表征快速爆发；$\sigma$ 大表征长程抗衰老；$\lambda$ 大表征具备高内在质量。 |
> | **普适主曲线重标度（命题二，pp. 212–214）** | 成果引文轨迹是否遵从跨学科普适的对数正态衰老动力学法则？ | 计算无量纲时间 $\tilde{t}$ 与重标度被引 $\tilde{c}$，比对标准正态累积函数 $\Phi$。 | 经验数据严格贴合主曲线证实符合最小动力学机制；若出现二次抬升则提示属于睡美人或[[Second Act in Science\|二次激活]]。 |
> | **终极影响渐近推断（命题三，pp. 214–217）** | 成果的长程真实影响是否摆脱了发表期刊的声誉约束？ | 计算理论极限界限 $c_\infty = m(e^\lambda - 1)$，比对 10 年与 20 年实际累积被引。 | 长期实际被引逼近理论值 $c_\infty$ 确证适应度主导法则；短期排名与长期极限脱节反映期刊窗口偏误。 |

---

> [!theory-boundary] 局限性与适用边界
> - **适合分析** 适合分析自然科学、工程与定量社会科学中遵循跳跃衰减引文规律的单篇学术成果全周期预测。
> - **成立条件** 需要至少 3 至 5 年的早期引文历史数据才能收紧参数拟合的[[Confidence Interval|置信区间]]；发表前两年的数据对长程预测的不确定性较高。
> - **解释不足** 模型假定内在适应度 $\lambda$ 在发表之初便保持恒定，未囊括后续跨学科[[Paradigm|范式]]转移对成果价值的重新激活，无法直接解释经典睡美人的长程突发复苏。
> - **转化困难** 参数拟合高度依赖逐年精准被引数据；部分人文社会科学专著引文周期长达数十年，参数早期趋于稳定极为缓慢。
> - **不能直接推出** 终极被引高不能直接等同于理论的终极真理性，亦可能受局部引文网络复制与学派抱团行为的放大人为影响。

---

> [!debates] 理论争议
>
> > [!axis] 短期期刊影响因子 vs 长程内在适应度
> > 科学界长期争论以两年期期刊影响因子评估成果是否具备合理性。
> >
> > - **期刊评价支持派** 主张顶刊经过严密同行评议筛选，其刊载成果在发表初期即享有高关注度，代表研究前沿。
> > - **引文动力学派（[[Argument_Wang_Barabasi_2021_Cambridge_Unit09|Wang & Barabási, 2021]]）** 证明期刊声誉仅提供前两到三年的暂时曝光优势，单篇成果内在适应度才是决定二十年长程终极影响的唯一起决定性作用的物理参数。(pp. 214–217)
>
> > [!axis] 单峰跳跃衰减假设 vs 多峰复杂演化
> > 争论单篇文献引文规律是否必然遵循单一的先升后降衰退轨迹。
> >
> > - **基础 WSB 模型派（Wang et al., 2013）** 主张科学界绝大多数成果均服从单峰对数正态衰老。
> > - **非典型多峰拓展派（Ke et al., 2015; Ke & Barabási, 2021）** 指出在顶刊成果中超过 7% 呈现睡美人现象，另有成果经历二次爆发，必须引入多峰混合模型才能完整覆盖全域引文生态。[[Argument_Wang_Barabasi_2021_Cambridge_Unit09|(Wang & Barabási, 2021, pp. 213–214)]]

---

> [!evidence-grid-a|notitle] 相关研究索引
> - [[Argument_Liu_2018_Nature|Liu et al. (2018)]] — 将 WSB 引文动力学模型与爆发期模型相结合，推导出个体学者生涯累积被引影响力的封闭解析解（pp. 398–399）。
> - [[Argument_Fortunato_2018_Science|Fortunato et al. (2018)]] — 在《科学》综述中系统评述 WSB 引文动力学模型，指出其整合优先连接、知识老化与内在适合度，能够精确预测成果全生命周期引文累积轨迹（p. 4）。
> - [[Argument_Lin_2023_SciData|Lin et al. (2023)]] — 在 SciSciNet 中[[Scaling Up|规模化]]预解算数千万篇成果的 WSB 模型参数（$\mu, \sigma, c_\infty$），基于 3.68 万篇物理学论著稳健复现了引文动力学主曲线坍缩与长程低误差预测（MAPE < 0.15）。
> - [[Argument_Wang_Barabasi_2021_Cambridge_Unit09|Wang & Barabási (2021)]] — 系统推导 WSB 最小引文模型解析方程，确立跨学科普适曲线坍缩，并实证揭示终极影响由相对适应度决定的物理极限。
