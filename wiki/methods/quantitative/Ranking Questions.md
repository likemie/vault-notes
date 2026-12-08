---
title: Ranking Questions
aliases:
  - 排序题
  - rank ordering
  - rank-order question
  - ranking item
summary: "要求受访者在选项之间进行比较并确定优先级的调查题型，操作在零和模型上（提高一项的排位意味着另一项下降），适用于需要判断相对权重的场景"
type: method
method_type: quantitative
method_family: "quantitative"
method_related_count: 9
method_related_level: 0
method_related_stars: "☆"
method_related_color: "#dcfce7"
cssclasses:
  - method-manual
tags:
  - method/questionnaire
  - method/survey
  - data-collection
  - source/textbook
related_concepts:
  - "[[Variable]]"
  - "[[Problem Solving]]"
  - "[[Fitness for Purpose]]"
  - "[[Epistemology]]"
  - "[[Unit of Analysis]]"
related_arguments:
  - "[[Argument_Cohen_Manion_Morrison_2011_Routledge_Ch20]]"
related_facts: []
related_methods:
  - "[[Rating Scale]]"
  - "[[Questionnaire]]"
  - "[[Survey Research]]"
confidence: medium
status: active
created: 2026-07-21
updated: 2026-12-08
---

---

> [!def] Ranking Questions
> **排序题（Ranking Questions）** 是一种要求受访者在预设选项之间进行强制比较并确定优先级的[[Questionnaire|问卷]]题型。与[[Rating Scale|评定量表]]中各题项独立评分不同，排序题要求受访者在分配位次时权衡其他[[Variable|变量]]的相对价值、权重或重要性，操作在**零和模型**上：提高一项的排位必然意味着另一项排位下降（Ovadia, 2004, p. 406）。受访者通常将编号填入方框表示优先级（1 = 最高，2 = 第二高，以此类推），输出相互依赖的顺序数据（[[Argument_Cohen_Manion_Morrison_2011_Routledge_Ch20|Cohen et al., 2011, Ch20, pp. 123–127]]）。

> [!method-scope] 方法范围
> - **研究对象** 受访者对多个政策措施、教学因素或价值目标之间的相对优先级、重要性与权重排序。
> - **问题类型** 优先级排序、需求评估与多选项相对价值比较。
> - **[[Unit of Analysis|分析单位]]** 个体受访者的完整排序序列及各选项在样本中的位次分布。
> - **输出形式** 顺序数据（Ordinal Data）、位次频数分布、中位数与众数位次。

> [!citation-card] Ovadia 论排序题的零和模型特征
> 排序题操作在零和模型上：提高一项的排位意味着另一项下降。与评定量表中各题项独立评分不同，排序中受访者必须考虑其他变量，因为他们被要求判断相对价值、权重或重要性。（Ovadia, 2004, p. 406; [[Argument_Cohen_Manion_Morrison_2011_Routledge_Ch20|Cohen et al., 2011, Ch20, p. 123]]）
>
> *Ranking operates on a zero-sum model: to raise the ranking of one item is to lower the ranking of another. In a rating scale, by contrast, each item is rated independently, without reference to other items or variables.*

---

> [!method-position] [[Epistemology|认识论]]与方法定位
> - **知识观** 假定资源或注意力有限情境下的偏好具有竞争性，通过强制受访者做出取舍来迫使其显露真实优先级，从而克服评分题中所有选项均打高分或中间分的“不敏感”聚集问题。
> - **研究者角色** 设定可比选项集合、控制列表长度并编写无诱导性的排序指导语，确保选项处于同一可比较维度且[[Fitness for Purpose|适合目的]]。
> - **有效性标准** 选项间具备实质可比性、列表长度处于受访者认知负荷以内（通常不超过五项排序），以及后续统计方法严格匹配顺序数据尺度。
> - **不声称回答的问题** 排序不提供选项间的等距共同度量，无法反映相邻位次之间实际差距的大小，且对绝对分值随时间的变化不敏感。

> [!method-stack] 方法层级
> - **研究设计** [[Survey Research|调查研究]]、需求评估与政策优先级调研。
> - **数据收集** 纸笔或在线自陈[[Questionnaire|问卷]]中的方框编号排序题或截断前 $k$ 项排序题。
> - **分析方法** 位次频数统计、中位数、众数及秩和检验等非参数统计分析。
> - **辅助技术** 与[[Rating Scale|评定量表]]（独立赋值）、固定总和题（Constant Sum，分配连续分值表达差异程度）及多选题（Multiple Choice，仅作选择不排序）配合或对照使用。

---

> [!proc] 通用程序
> 1. **界定可比选项集合** 核查所有待排序选项是否能够合理置于同一评价维度，剔除跨维不可比较的选项（Ovadia, 2004, p. 407）。
> 2. **控制排序任务长度** Wilson and McLean（1994, p. 26）指出要求受访者排列超过五个优先级并不现实；若需保留长列表以覆盖完整议题，可要求受访者仅从中选出并排列前五项（[[Argument_Cohen_Manion_Morrison_2011_Routledge_Ch20|Cohen et al., 2011, Ch20, pp. 126–127]]）。
> 3. **编写方框编号指导语** 明确标注位次方向（例如 1 = 最高优先级），确保受访者跨[[Variable|变量]]比较后完整填写。
> 4. **采用非参数分析与审慎解释** 将结果作为相互依赖的顺序数据处理，避免将其当作等距独立变量代入复杂参数模型（Ovadia, 2004, p. 405）。

> [!method-stack] 数据与变量
> - **数据结构** 受访者 × 选项的整数位次矩阵（若列 $m$ 项且全排序，每行必为 $1$ 至 $m$ 的排列）。
> - **样本与单位** 个体受访者；每个受访者的排序向量构成内部相互依赖的测量单元。
> - **变量或测量** 顺序尺度位次变量；无绝对零点与等距属性。

> [!contrast-table] 排序题与相近题型及评分法的对比
> | 维度 | 排序题（Ranking） | 评定量表（[[Rating Scale\|Rating]]） | 固定总和题（Constant Sum） |
> |---|---|---|---|
> | **[[Variable\|变量]]间关系** | 零和模型，强制跨变量比较 | 各变量独立评分，互不影响 | 共享固定总分，兼顾权衡与程度 |
> | **标度使用** | 强制使用全部标度（十项需十个排位） | 允许打分聚集在某一端或并列 | 自由分配连续分值（如 A 7 分、B 3 分） |
> | **差异程度与变化敏感度** | 仅反映相对位置，对分数绝对变化不敏感 | 保留绝对取值，能追踪随时间变化 | 能表达选项间的差异幅度 |
> | **适合场景** | 比较相对价值或强制排出优先级 | 检查实际取值、追踪变化或参数建模 | 需要兼顾预算约束与差异幅度 |

---

> [!method-fit] 适用判断
> - **适合使用** 需要受访者在选项之间做出明确取舍、赋予相对权重（如政策优先级排序、需求评估），或需要避免受访者在评分题中普遍给出相同高分/中间分的情境（[[Argument_Cohen_Manion_Morrison_2011_Routledge_Ch20|Cohen et al., 2011, Ch20, pp. 123–127]]）。
> - **谨慎使用** 选项超过五项时需改用“仅排前五项”策略（Wilson & McLean, 1994, p. 26）；当不同选项在特定情境下具有各自适用性时，需注意强制排序可能掩盖情境依赖（[[Fitness for Purpose|适合目的]]）。
> - **不适合使用** 需要测量绝对水平、追踪变量随时间的变化幅度，或打算开展多元回归、因子分析等复杂参数统计分析的研究（Ovadia, 2004, p. 405）。

---

> [!method-limits] 方法局限
> - **列表过长不可行** 要求受访者排列超过五个优先级会带来过重认知负担（Wilson & McLean, 1994, p. 26），缩减列表又会压缩调查覆盖范围；可行折中是保留长列表但仅要求排列前五项（[[Argument_Cohen_Manion_Morrison_2011_Routledge_Ch20|Cohen et al., 2011, Ch20, pp. 126–127]]）。
> - **不可比较性问题** 不同项目往往难以置于同一量表排序；Ovadia（2004, p. 407）指出，一个人重视正义与重视爱的程度无法简单排先后，许多事项的真实答案取决于具体情境。
> - **过强区分** 强制使用全部标度会迫使受访者在实际上同等重要的项目间做出虚假区分，人为夸大项目间差异（pp. 126–127）。
> - **排名相互依赖与无共同度量** 排位缺乏等距性且因人而异：第 3 位对不同受访者的含义取决于其对第 2 位与第 4 位的理解，第 1 位在不同受访者间亦无共同度量（pp. 126–127）。
> - **统计分析局限** 排序产生相互依赖的顺序数据，无法满足独立观测与等距假设，因而不适用于复杂的参数统计分析（Ovadia, 2004, p. 405）。

---

> [!case]- 典型格式与排序评分差异案例
> **典型方框排序题示例**（请将编号 1–10 填入方框表明数学方案修订成功的优先级，1 = 最高优先级）：学校有适当材料资源；修订内容向所有教师明确传达；修订得到数学团队支持；确保必要的教师发展；学生成绩随后有所改善；提案得到所有教师同意；改善学生动机；家长批准修订；提高优等生成绩；工作更加以[[Problem Solving|问题解决]]为导向（[[Argument_Cohen_Manion_Morrison_2011_Routledge_Ch20|Cohen et al., 2011, Ch20, pp. 123–127]]）。
>
> **Ovadia (2004, p. 407) 排序对变化不敏感案例** 两位受访者对三个学生成功因素打分（满分 10 分），受访者 A 依次打 9 分（努力学习）、6 分（家庭压力）、5 分（享受学科），受访者 B 依次打 6 分、4 分、2 分。两者排序完全相同，但绝对重视程度差距显著；即便 A 的三项得分随时间分别下降 2、1、3 分，排序依然保持不变，显示排序对绝对变化不敏感（pp. 143–144）。

---

> [!entry-map] 相关理论与方法
>
> | 条目 | 类型 | 关系 |
> |:-----|:-----|:-----|
> | [[Questionnaire]] | 上位工具 | 排序题是问卷调查中用于测量相对优先级的常见结构化题型。 |
> | [[Rating Scale]] | 对比题型 | 评定量表支持各题项独立赋值与参数建模，与排序题的零和逻辑形成对照。 |
> | [[Variable]] | 关联概念 | 排序题要求受访者跨变量权衡比较，产生相互依赖的顺序变量。 |
> | [[Fitness for Purpose]] | 关联概念 | 决定特定调研目标下应选用排序题还是评分题的核心设计准则。 |

---

> [!evidence-grid-a] 相关研究索引
> - [[Argument_Cohen_Manion_Morrison_2011_Routledge_Ch20|Cohen et al. (2011, Ch20)]] — 详述排序题的零和模型、五项方法局限、排序与评分对比及 Ovadia（2004）案例（pp. 123–127, 143–144）。
