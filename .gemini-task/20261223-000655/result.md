# Callout 全面审视与优化结果（Ch06）

目标文件：`wiki/arguments/books/Zhao_2018_TeachersCollegePress/Argument_Zhao_2018_TeachersCollegePress_Ch06.md`

## 1. 大段裸文字排查结果

逐段排查 YAML frontmatter 与顶层 `---` 分隔线之外的所有内容：
- 全文所有实质性段落（开篇问题、核心主张、阅读透镜、理论工具箱、研究设计、样本快照、逻辑图、四个论证步骤及子论点、核心发现、核心数据、六张原文引文卡、自述局限）均已包裹在结构化 callout 内。
- 仅文末保留脚本提取依赖的 `## 来源` 标题与来源链接列表（符合 `CALLOUTS.md` 规范）。
- **结论**：无需额外包裹裸文字，零大段未结构化散文。

## 2. 按 `CALLOUTS.md` 进行的 5 处语义与视觉层级优化

均优先采用 `CALLOUTS.md` 已注册组件，无需新增自定义 callout，确保与 `argument-callouts.css`、`type-scale.css`、`concept-study.css`、`figure.css` 及 Quartz 渲染完全兼容。

| 位置 | 调整前 | 调整后 | 关键词 / 语义匹配依据与视觉改进 |
|---|---|---|---|
| 论证步骤二 · 子论点 2（ATI 三条教训） | `[!feature]`（单行列表 + 手动“教训一/二/三”前缀） | `[!dimension]`（标准双行缩进格式，去除手动编号） | 内容从交互复杂度、性向边界、处理动态性三个分析视角拆解干预分化，符合 `dimension`（3 个以上分析视角）的语义定位；由 CSS 自动生成紫晶色 `D1`/`D2`/`D3` 徽章，与上方琥珀色 `[!dev-timeline]` 及下方 `[!evidence-grid]` 形成清晰视觉节奏，且严格采用双行缩进避免徽章重叠。 |
| 论证步骤四 · 子论点 2（18 项随机研究地区效应明细） | `[!ref-table]` | `[!row-contrast]` | `ref-table` 仅用于查阅型速查表；该表为 18 项随机研究自上而下的横向逐行对比，且末行带有 `总计（18 项随机研究）` 汇总行，与 `row-contrast`（行为主体、斑马纹、整行 hover 与末行高亮）高度契合。 |
| 论证步骤四 · 子论点 2（路易斯安那负向结果归因） | `[!warrant]-`（折叠单段） | `[!tension]`（蓝/红双栏 VS 布局 + 粗体小标题收束段） | 该块核心结构为 Forster（2016，监管威慑归因）与 Dynarski（2016，私校质量下滑归因）两方正面对立，后接公共/私人资助与地方生态因素的综合判断；升级为 `[!tension]` 完整契合“恰好两方对立 + 底部粗体收束段”的标准模板，直接展开呈现核心学术张力。 |
| 论证步骤四 · 子论点 3（家长自选择跨城市研究） | `[!contrast-table]` | `[!row-contrast]` | 原表列头为 `研究项目与学者 \| 观察环节 \| 关键分化发现`，按密尔沃基、跨城市、夏洛特逐行排列，属于**行为主体**的多研究横评；误用列对比 `contrast-table` 会给属性列错误着色，改为 `row-contrast` 修正语义与视觉错配。 |
| 文末自述局限 | `[!warning]` | `[!warning\|limits]` | 按 `CALLOUTS.md` 规范显式标注 `limits`，启用低饱和琥珀色侧线与 `LIMITATIONS` 眉标，与普通警示提示区分，提升论证页收束质感。 |

## 3. 保留项与格式核查

- **事实与引文**：原有全部事实、细节、APA 7 引文、`citation/` 外部短引用注册状态（17,933 条身份、17,908 条规范引用、8,201 条缺 DOI/ISBN/篇名，零变动）完整保留。
- **既有润色成果**：图 6-1 本地图片嵌入、18 项研究明细表、直白步骤/子论点标题、地道中文译文、首次出现缩写规范（`中文（英文全称，缩写）`）以及精简后的引号与括号英文均原样保留。
- **结构规范**：同级 callout 之间均保留空行，顶层 `---` 分隔线干净，折叠规则与 `CALLOUTS.md` 保持一致；未改动 `scripts/` 下任何脚本。

## 4. 索引与 Lint 验证结果

- 执行命令：`.venv/bin/python3 scripts/vault_index.py && .venv/bin/python3 scripts/vault_lint.py`
- 退出码：`0`
- 校验输出：`Summary: 0 error(s), 0 warning(s), 0 info item(s).`（未解决写作审查：`0`）
- 新增 `scripts/writing_exceptions.json` 豁免 ID：`0`

DONE
