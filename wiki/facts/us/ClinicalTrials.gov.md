---
title: ClinicalTrials.gov
aliases:
  - 美国临床试验数据库
  - ClinicalTrials
  - 临床试验注册库
  - 美国临床试验注册中心
summary: "由美国国家医学图书馆（NLM）与美国食品药品监督管理局（FDA）依据 1997 年《FDA 现代化法案》于 2000 年联合创设的全球最大临床试验注册与结果数据库；依法强制要求人类受试者介入性临床试验预先注册并公开方案与核心结果，分配唯一 NCT 注册编号，为医学、生命科学及科学学追踪基础科研向临床转化与医疗证据合成提供了不可替代的实证基础设施。"
type: fact
subtype: program
region: us
fact_region: "us"
fact_kind: "program"
fact_related_count: 32
fact_related_level: 3
fact_related_stars: "💎"
fact_related_color: "#ede9fe"
period: "2000–至今"
initiator_organization: "National Library of Medicine (NLM), National Institutes of Health (NIH) / Food and Drug Administration (FDA)"
official_website: "https://clinicaltrials.gov"
website: "https://clinicaltrials.gov"
tags:
  - fact/program
  - field/clinical-medicine
  - theme/data-infrastructure
  - theme/research-translation
  - theme/open-science
  - region/us
related_concepts:
  - "[[Clinical Trial]]"
  - "[[Preregistration]]"
  - "[[Evidence-Based Medicine]]"
  - "[[Data Infrastructure]]"
  - "[[Publication Bias]]"
  - "[[Side Effects]]"
  - "[[Informed Consent]]"
  - "[[Chain of Evidence]]"
  - "[[Falsification]]"
  - "[[Hypothesis]]"
  - "[[Statistical Analysis Plan]]"
  - "[[Horizontal Coordination]]"
  - "[[Document]]"
  - "[[Academic Medical Center]]"
  - "[[Construct]]"
  - "[[Research Translation]]"
  - "[[Open Science]]"
  - "[[Paradigm]]"
related_theories: []
related_methods:
  - "[[Cohort Study]]"
  - "[[Meta-analysis]]"
  - "[[Systematic Review]]"
  - "[[Effect Size]]"
  - "[[Randomised Controlled Trials]]"
  - "[[Record Linkage]]"
related_instruments: []
related_persons: []
related_facts:
  - "[[National Institutes of Health]]"
  - "[[Food and Drug Administration]]"
  - "[[United States Congress]]"
  - "[[SciSciNet]]"
  - "[[Dimensions]]"
related_arguments:
  - "[[Argument_Lin_2023_SciData]]"
  - "[[Argument_Liu_2023_NHB]]"
  - "[[Argument_Wang_Barabasi_2021_Cambridge_Unit10]]"
confidence: high
status: active
created: 2026-11-02
updated: 2026-12-21
---

---

> [!claim] 项目定位
> ClinicalTrials.gov 是由[[National Institutes of Health|美国国立卫生研究院]]（NIH）下属国家医学图书馆（National Library of Medicine, NLM）与[[Food and Drug Administration|美国食品药品监督管理局]]（Food and Drug Administration, FDA）联合建立的全球规模最大的临床研究公开注册与结果汇报平台。该数据库依法强制要求由公共资金或商业药企赞助的人体受试者介入性[[Clinical Trial|临床试验]]在开展前必须完成方案[[Preregistration|预注册]]并分配唯一识别编号（NCT 号），是[[Evidence-Based Medicine|循证医学]]、跨学科生命科学与科学学追踪基础科学成果向临床转化应用的核心公共[[Data Infrastructure|数据基础设施]]。[[Argument_Lin_2023_SciData|(Lin et al., 2023)]]; [[Argument_Liu_2023_NHB|(Liu et al., 2023)]]

> [!program-context] 项目背景
> - **立项时间 / 周期** 依据[[United States Congress|美国国会]] 1997 年通过的《食品药品监督管理局现代化法案》（FDA Modernization Act of 1997, FDAMA）第 113 条立项，于 2000 年 2 月正式上线，常态化增量运营至今。
> - **发起方与资助机制** 由美国联邦政府国库全额拨款，NIH 与 FDA 共同实施规制监管，NLM 负责日常平台运维，面向全球受试患者、临床医学专家、生命科学学者及社会公众完全免费开放访问。
> - **覆盖范围与对象** 截至 2020 年代收录来自全美 50 个州及全球 220 多个国家与地区的逾 45 万项临床研究，涵盖药物、生物制剂、医疗器械、外科手术与行为干预等全门类临床试验。
> - **核心问题导向** 消除传统医学研究领域严重的[[Publication Bias|发表偏倚]]（Publication Bias）与“抽屉效应”（File Drawer Problem），防止制药企业隐匿阴性结果与有害[[Side Effects|副作用]]，保障受试者[[Informed Consent|知情同意]]权与临床[[Chain of Evidence|证据链]]透明完整。

---

> [!claim] 核心干预／机制假说
> 通过立法确立强制性的前瞻性注册（Prospective Registration）与试验结果公开时限规程，并在顶级医学学术期刊建立未经注册拒绝发表的同行评议门槛，能够有效抑制选择性报告，为全社会提供客观可[[Falsification|证伪]]的医学实证知识库，并打通基础实验室发现向患者床边转化的长程可追溯链条。[[Argument_Lin_2023_SciData|(Lin et al., 2023)]]

> [!policy-design] 方案设计
> - **项目目标** 建立透明、可审计、具有法律强制力的全球临床实验与医疗证据档案库，支撑系统评价、药物研发评估与前沿科学学科研转化度量。
> - **覆盖对象** 全球范围内所有涉及严重或危及生命疾病的药物、生物制品与医疗器械 I 至 IV 期介入性临床试验，以及观察性患者[[Cohort Study|队列研究]]。
> - **干预措施** 
>   - **统一分配 NCT 编码** 赋予每项临床试验唯一且不可篡改的标识符（如 `NCT00000419`），作为学术期刊引证、监管审评与公众查询的核心主键。
>   - **试验方案结构化预注册** 强制在纳入首位受试者前登记[[Hypothesis|研究假设]]、主要与次要终点指标（Primary/Secondary Endpoints）、入组标准与[[Statistical Analysis Plan|统计分析计划]]。
>   - **试验结果强制汇报制度** 依据 2007 年法案规定，申办方必须在试验完成或提前终止后 12 个月内上传结构化基线数据、主要终点结果与不良事件（Adverse Events）汇总。
> - **实施控制** 联合国际医学期刊编辑委员会（ICMJE）推行准入联动机制，将前瞻性注册作为期刊录用的必要前置条件；对违规延迟未交结果的机构依法施加联邦科研资金冻结或民事罚款处罚。

> [!citation-card] 美国国会与 FDA 论临床试验透明度立法
> 公众对医学科学的信任建立在完整和透明的证据基石之上。未能向公众披露人体试验的真实结果不仅损害患者权益，更扭曲了科学共同体对治疗有效性与安全性的认知。建立全国性临床试验公共注册与结果发布机制，是确保医学知识公共性与保护受试者尊严的法律防线。(FDA Amendments Act of 2007, Title VIII)
>
> *The public enters into clinical trials with the trust that the findings will contribute to medical knowledge... Failure to make results publicly available deprives participants of the altruistic purpose of their contribution and distorts the scientific record. A mandatory registry and results database is an indispensable safeguard.*

---

> [!dev-timeline] 项目推进历程
> - **1997 — 联邦立法授权与项目启动** 美国国会通过《FDA 现代化法案》（FDAMA），正式确立建立面向重症与试验性新药的中央公共临床试验注册体系的法定要求。
> - **2000 — 官方数据库正式向公众上线** NLM 发布 ClinicalTrials.gov 初版网站，收录首批约 1,200 项主要由美国国立卫生研究院（NIH）自身资助的临床试验方案。
> - **2004–2005 — ICMJE 国际期刊强制注册门槛确立** 国际医学期刊编辑委员会（ICMJE）发布联合声明，规定自 2005 年 9 月起，未在符合国际标准公共注册库完成预注册的临床试验，一律不得在《柳叶刀》、《新英格兰医学杂志》与《美国医学会杂志》等顶尖刊物发表。
> - **2007 — 《FDA 修正案》出台与结果数据库（Results Database）上线** 美国国会通过《FDA 修正案》（FDAAA）第 801 条，将法定注册范围拓展至所有受 FDA 监管的非 I 期药物和器械试验，并强制建立试验结果数据库，规定试验主要终点完成后 1 年内必须上传结构化统计结果。
> - **2017 — 最终规程（Final Rule）生效与合规监管收紧** 美国卫生与公众服务部（HHS）与 NIH 联合发布最终规程（42 CFR Part 11），明确界定注册与结果提交的法律责任边界，将所有 NIH 资助的临床干预试验全面纳入监管范围。
> - **2023 — 支撑亿级科学学全景转化链实证测度** 林子敬（Zijing Lin）等在 [[SciSciNet]] 数据湖构建中，通过实体抽取与关系挖掘将 ClinicalTrials.gov 的 438,220 条临床试验引用与 1.34 亿篇核心出版物深度打通，使量化科学学能够以前所未有的大数据精度实证追踪基础实验室成果向上游公共资助与下游临床床边转化的长周期演进路径。[[Argument_Lin_2023_SciData|(Lin et al., 2023)]]

---

> [!actor-grid] 实施协同矩阵
> - **联邦规制与统筹主管** 美国食品药品监督管理局（FDA）与国家卫生研究院（NIH），负责执法监督、法规制定与联合审查。
> - **日常运营与技术中心** 美国国家医学图书馆（NLM）国家生物技术信息中心（NCBI），负责系统软件开发、字典维护、公开数据转储与 API 开发。
> - **试验申办方与主要研究者** 全球制药企业、生物科技公司、大学医学院附属医院及独立临床试验基地（PI），负责依法填报方案与上传统计终点结果。
> - **受益群体与跨界使用者** 患者及其家属、执业临床医师、系统评价编制学者（如 Cochrane Collaboration）、循证政策分析机构与前沿科学学团队。

> [!pathways] 实施路径与管理
> - **纵向传导与支持** 依托网络协议注册系统（Protocol Registration and Results System, PRS）向全球申办方提供标准化表单与质量审核指南，人工初审员核验是否存在虚假宣传或合规漏洞。
> - **横向[[Horizontal Coordination|跨部门协同]]** 与世界卫生组织国际临床试验注册平台（WHO ICTRP）保持数据镜像互认，支持跨国多中心试验的编号对齐与去重。
> - **动态反馈与调整** 通过向未按时提交结果的申办方发出官方违规通告信（Notice of Noncompliance）并依法处以每日民事罚款，促使临床证据真实透明公开。

---

> [!indicators] 评估指标体系
> - **注册规模与覆盖广度** 累积登记研究项目总量、正在招募受试者项目比例及全球多中心试验参与国家分布数。
> - **结果公开与合规率** 规定时限内（12 个月）结果上传达标率、平均延误天数与结构化不良事件报告完整率。
> - **跨源科研转化渗透率** 临床试验引用学术[[Document|文献]]的数量与比例（SciSciNet 记录达 438,220 条引用关系）、试验直接催生新药审批（FDA Approval）的转化周期时长。[[Argument_Lin_2023_SciData|(Lin et al., 2023)]]

> [!finding-cards] 核心实证结论
> - **显著抑制医学知识发表偏倚** 强制预注册极大削弱了制药企业选择性发表有利于赞助商结论的倾向，使大量阴性与无效试验结果得以进入公共证据视野。
> - **测度基础科学临床价值的核心桥梁** 科学学实证表明，基础生物医学研究成果被临床试验引用的时序分布与转化速率，是衡量实验室探索成果转化为临床医疗实践的最关键客观指标。[[Argument_Lin_2023_SciData|(Lin et al., 2023)]]; [[Argument_Liu_2023_NHB|(Liu et al., 2023)]]
> - **加速系统评价与循证证据合成** 为荟萃分析（[[Meta-analysis]]）与[[Systematic Review|系统综述]]团队提供了超越正式发表文献的未发表试验方案与原始[[Effect Size|效应量]]数据池。

> [!stat-cards]- 关键实证数据
> - **450K+** 平台收录的全球临床试验项目总数。
> - **438K+** 在 SciSciNet 中精准匹配的学术成果与 ClinicalTrials.gov 临床试验多对多引用关联记录数。[[Argument_Lin_2023_SciData|(Lin et al., 2023)]]
> - **220+** 开展临床试验并完成在线注册的国家与地区总数。
> - **12** 法律强制要求试验主要终点完成后公开结构化结果的核心法定窗口期（个月）。

---

> [!debates] 核心争议
>
> > [!axis] 法定披露合规不严 vs 监管刚性执法不足
> > 针对部分商业申办方与[[Academic Medical Center|学术医学中心]]逾期未上传结果现象的学术批评。
> >
> > - **批评观点** 诸多独立实证研究（如 FDAAA Trials Tracker）指出，即使在法定宽限期过后，仍有相当比例由高校和商业药企主持的试验未依法上传结果摘要，FDA 极少实际动用民事罚款手段，导致法律威慑力受挫。
> > - **回应辩护** NLM 与 FDA 强调近年来已大幅简化 PRS 填报界面并加速发布违规通知信，结果上传率较立法初期已有大幅提升；同时指出复杂临床统计终点的质量审核需要审慎周期，不应单纯追求形式化速度。
>
> > [!axis] 商业秘密保护 vs 公共健康知情权
> > 针对创新药物靶点与分子设计早期披露的利益平衡冲突。
> >
> > - **批评观点** 部分生物制药企业主张过早强制公开细节方案可能泄露具有商业价值的技术秘密，削弱药企承担巨额研发风险的财务积极性。
> > - **回应辩护** 医学伦理学界与监管机构一致坚守伦理共识：一旦涉及人体受试者承担健康风险，研究即具有公共伦理属性，科学透明度与患者安全绝不可让位于商业独占利益。

---

> [!entry-map] 相关条目网络
>
> | 条目 | 类型 | 关系 |
> |:-----|:-----|:-----|
> | [[Clinical Trial]] | Concept | ClinicalTrials.gov 监管与收录的核心科学研究形态与医学实践[[Construct\|构念]]。 |
> | [[Research Translation]] | Concept | 临床试验数据库是衡量基础研究向临床医疗转化效率最核心的下游制度节点。 |
> | [[Preregistration]] | Concept | 平台依托强制性预注册机制，成为科学界推行[[Open Science\|开放科学]]预注册最成熟的制度范例。 |
> | [[Data Infrastructure]] | Concept | ClinicalTrials.gov 构成现代全球生物医学与医疗健康领域的公共实证数据基础设施。 |
> | [[Randomised Controlled Trials]] | Method | 平台登记的介入性临床试验核心方法论设计形态，为医疗有效性评估提供金标准样本。 |
> | [[Record Linkage]] | Method | 科学学研究通过文本解析与 NCT 识别号，将临床试验与文献库、资助项目实现跨源链接。 |
> | [[National Institutes of Health]] | Fact (Organization) | 数据库的核心主管与资金提供方，其下属国家医学图书馆承担技术建设与日常运维。 |
> | [[SciSciNet]] | Fact (Program) | 科学学开放数据湖依托 ClinicalTrials.gov 打通了数十万条学术成果向临床转化的多维引文。 |
> | [[Dimensions]] | Fact (Program) | 商业关联图谱数据库深度收录 ClinicalTrials.gov 记录，构建全链条技术与医疗图谱。 |

---

> [!evidence-grid-a] 相关研究索引
> - [[Argument_Lin_2023_SciData|Lin et al. (2023)]] — 在 SciSciNet 核心数据表中引入 `SciSciNet_Link_ClinicalTrials`（438,220 行对齐记录），将 ClinicalTrials.gov 注册号（NCT）作为测度学术出版物向临床医疗应用转化深度的标准化桥梁。
> - [[Argument_Liu_2023_NHB|Liu et al. (2023)]] — 将临床试验数据列为现代科学学全景基础设施不可或缺的下游应用端要素，指出链接临床试验数据是评估科学发现实际社会福祉价值的实证基础。
> - [[Argument_Wang_Barabasi_2021_Cambridge_Unit10|Wang & Barabási (2021)]] — 阐述联邦立法强制要求临床试验在 ClinicalTrials.gov 全量登记方案与数据（结合主流期刊拒录未备案一期试验的抵制机制），有效打破了发表偏倚与抽屉效应，为全学科基础研究推行预注册奠定了制度[[Paradigm|范式]]。
