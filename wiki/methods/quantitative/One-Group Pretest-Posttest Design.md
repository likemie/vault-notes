---
title: One-Group Pretest-Posttest Design
aliases:
  - 单组前测后测设计
summary: "前实验设计中仅对单一组进行前测、干预和后测的设计，无控制组和随机分配，内部效度最低，被 Campbell and Stanley 列为展示混淆变量的坏例子"
type: method
method_type: quantitative
method_family: "quantitative"
method_related_count: 16
method_related_level: 1
method_related_stars: "⭐"
method_related_color: "#dcfce7"
cssclasses:
  - method-manual
tags:
  - method/pre-experimental
  - quantitative-research
  - design-type
related_concepts:
  - "[[Variable]]"
  - "[[Internal Validity]]"
  - "[[Unit of Analysis]]"
  - "[[School Climate Effects]]"
  - "[[Regression to the Mean]]"
  - "[[Diversity Courses]]"
  - "[[Student Attitude]]"
  - "[[Causality]]"
  - "[[Selection Bias]]"
related_methods:
  - "[[Pre-test and Post-test]]"
  - "[[Pre-Experimental Designs]]"
  - "[[Random Assignment]]"
  - "[[Pretest-Posttest Control Group Design]]"
  - "[[Quasi-Experimental Designs]]"
related_arguments:
  - "[[Argument_Cohen_Manion_Morrison_2011_Routledge_Ch16]]"
  - "[[Argument_Creswell_2022_SAGE]]"
status: draft
created: 2026-07-13
updated: 2026-12-14
---

> [!def] One-Group Pretest-Posttest Design
> 单组前[[Pre-test and Post-test|后测]]设计（One-Group Pretest-Posttest Design）是最简单的[[Pre-Experimental Designs\|前实验设计]]：仅对**单一组**参与者进行前测（O₁）、施加干预（X）、再进行后测（O₂），将 O₁−O₂ 的差异归因于干预。该设计无控制组、无[[Random Assignment\|随机分配]]，Campbell and Stanley (1963) 将其列为展示混淆[[Variable\|变量]]危及[[Internal Validity\|内部效度]]的"坏例子"（[[Argument_Cohen_Manion_Morrison_2011_Routledge_Ch16\|Cohen et al., 2011, Ch16, pp. 326–327]]）。

> [!method-scope] 方法范围
> - **研究对象** 单一组参与者——通常是已有班级或自然群体。
> - **问题类型** 干预前后是否发生了变化？（不能严格回答"变化是否由干预导致"）
> - **[[Unit of Analysis\|分析单位]]** 单组的前后测数据。
> - **输出形式** 前后测均值比较，通常以配对 t 检验报告。

> [!method-position] 在[[Pre-Experimental Designs\|前实验设计]]中的位置
> - **为何是坏例子** 教育实验永远无法达到物理科学中的控制水平。一位物理学家加热金属棒可以自信地将膨胀归因于温度升高——因为她在实验室内排除了所有其他变异来源（Pilliner, 1973）。同样的控制程度在教育实验中永远无法达到：学生特征、教师特征、[[School Climate Effects|学校氛围]]、课堂组织、测量方式、学期内的上千件其他事件都可能影响前[[Pre-test and Post-test\|后测]]差异。
> - **有效性标准** [[Internal Validity\|内部效度]]极低——无法区分干预效果与成熟、历史、测验效应、工具变化和[[Regression to the Mean|回归均值]]的混淆。
> - **不能回答的问题** 无法回答"变化是否由干预导致"——只能报告"干预前后发生了变化"，但变化可能有十几个替代解释。

> [!method-stack] 方法层级
> - **研究设计** 前实验——单组 + 前测 + 干预 + 后测。
> - **数据收集** 单组前测和后测数据。
> - **分析方法** 配对 t 检验比较前后测均值。
> - **辅助技术** 无——该设计的缺陷无法通过统计技术弥补。

> [!design-notation] 单组前[[Pre-test and Post-test\|后测]]设计
> 单一组接受前测、干预和后测，无控制组，无[[Random Assignment\|随机分配]]（pp. 326–327）：
>
> - **实验组** ==O₁== `X` ==O₂==

> [!critique-method] 教育实验 vs 物理实验的控制鸿沟
> 一位物理学家对金属棒加热，可以自信地将观察到的膨胀归因于温度升高，因为在实验室的范围内，她已**排除（即控制）了所有其他外部变异来源**（Pilliner, 1973）。
>
> 同样的控制程度在教育实验中**永远无法达到**。以一项为期十周的[[Diversity Courses|多元文化课程]]项目为例——即使后测显示对少数族裔的[[Student Attitude|态度]]比前测更宽容，可能的影响因素绝不限于课程本身：学生特征、教师特征、学校氛围、课堂组织方式、课程材料的呈现方式、态度测量的方式，以及学期内校内外发生的上千件其他事件，都可能对观察到的态度差异产生影响（p. 327）。

> [!method-fit] 适用判断
> - **适合使用** 初步探索性研究中资源和条件不足以实施真实验时；教学情境中的初步评估；作为更严格设计的预备阶段。
> - **谨慎使用** 需要任何[[Causality\|因果推断]]时——该设计几乎无法排除任何替代解释。
> - **不适合使用** 需要做出因果推断时——使用[[Pretest-Posttest Control Group Design\|前后测控制组设计]]或至少[[Quasi-Experimental Designs\|准实验设计]]。

> [!method-limits] 局限性
> - **无控制组** 无法区分干预效果与自然成熟或历史事件的影响——前[[Pre-test and Post-test\|后测]]差异可能完全来自外部因素。
> - **无[[Random Assignment\|随机分配]]** 无法排除[[Selection Bias|选择偏差]]——单组本身可能具有特定特征使其对干预异常敏感（或不敏感）。
> - **多重混淆无法分离** 成熟、历史、测验效应、工具变化、回归均值——所有这些威胁同时存在且无法分离。
> - **[[Causality\|因果推断]]几乎不可能** Campbell and Stanley (1963) 将其描述为展示混淆[[Variable\|变量]]的"坏例子"——该设计只能产生假设，不能检验假设。

> [!entry-map] 相关理论与方法
> | 条目 | 类型 | 关系 |
> |---|---|---|
> | [[Pre-Experimental Designs]] | 方法 | 所属类别——单组前[[Pre-test and Post-test\|后测]]是前实验设计的典型形式 |
> | [[Pretest-Posttest Control Group Design]] | 方法 | 升级版——增加控制组和[[Random Assignment\|随机分配]]，[[Internal Validity\|内部效度]]质的提升 |
> | [[Quasi-Experimental Designs]] | 方法 | 升级替代——增加控制组（即使非随机）即可显著改善 |
> | [[Random Assignment]] | 方法 | 缺失的关键——该设计最根本的缺陷就是缺乏随机分配 |

> [!evidence-grid-a] 相关研究索引
> - [[Argument_Creswell_2022_SAGE\|Creswell & Creswell (2022, Ch8)]] — 将单组前[[Pre-test and Post-test\|后测]]设计列为[[Pre-Experimental Designs\|前实验设计]]的一种，[[Internal Validity\|内部效度]]最低。
> - [[Argument_Cohen_Manion_Morrison_2011_Routledge_Ch16\|Cohen et al. (2011, Ch16)]] — 以 Adeyemi (1992) 博茨瓦纳社会科教师培训研究为例，展示单组前后测设计的应用和自我警惕；以 Campbell and Stanley (1963) 和 Pilliner (1973) 的类比说明其方法论缺陷。
