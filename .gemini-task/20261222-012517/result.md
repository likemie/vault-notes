# 新建 3 个核心候选条目、联动补链与校验结果报告

## 一、新建条目清单（共 3 条）

1. **`wiki/facts/global/Berlin Principles on Ranking of Higher Education Institutions.md`**
   - **类型 / subtype**：`fact` / `policy`（`region: global`，遵循 `wiki/templates/template-fact-policy.md`）
   - **核心内容**：系统记录 2006 年 5 月由国际排名专家组（IREG）联合德国高等教育发展中心发布的《高等教育机构排名柏林原则》，涵盖发布背景（UNESCO–CEPES 与 IHEP 于 2004 年设立 IREG）、四维规范框架（排名目的与目标、指标设计与加权、数据采集与处理、结果呈现）、“IREG 认可”自律认证机制、实施角色分工，以及关于“排名者认证排名者”利益冲突（Olds, 2008）的合法性争议；严守源文边界，未编造未核实的细则条文。
   - **材料来源**：`sources/Marginson_2007_JSIE.pdf`（pp. 322, 326；`UNESCO/IHEP, 2006`）与库内 `Argument_Jöns_Hoyler_2013_Geoforum.md`。

2. **`wiki/concepts/higher-education/Vertical and Horizontal Differentiation in Higher Education.md`**
   - **类型**：`concept`（`domain: higher-education`，遵循 `wiki/templates/template-concept.md`）
   - **核心内容**：界定高等教育系统组织维度的纵向分化（院校与国家间按声望、科研实力与资源形成的等级落差）与横向分化（院校在使命、类型与功能上的平行分工），剖析全球综合大学排名“拉大高低差距、压平横向多样性”的并行悖论，以及多方案平行分类与宽泛绩效分档的制度回应；在概念边界与概念辨析表中明确与教育社会学视角 `[[Horizontal Stratification in Higher Education]]` 的区分，并附美、德、俄跨国经济实力与 ARWU 梯队对比的实证数据表。
   - **材料来源**：`sources/Marginson_2007_JSIE.pdf`（pp. 306, 308–309, 314–316, 320, 324–326）与库内 `Argument_Marginson_2014_EJE.md`。

3. **`wiki/facts/eu/European Typology of Higher Education Institutions.md`**
   - **类型 / subtype**：`fact` / `program`（`region: eu`，遵循 `wiki/templates/template-fact-program.md`）
   - **核心内容**：记录欧盟在欧洲高等教育区框架下推进的多方案平行院校分类工程（*Institutional Profiles*, van Vught et al., 2005），涵盖欧盟委员会 2003 年通讯共识、多套平行分类方案（parallel schemes）架构、对 2005 年美国卡内基分类平行修订的制度借鉴、2006 年 OECD IMHE 跨大洲研讨，以及 2011 年向 `[[U-Multirank]]` 多维比较体系的演进（核查 `Argument_Ryttberg_Geschwind_2021_TEM.md` 后确认其仅涉及荷挪绩效管理而非欧洲院校分类，故未强行挂接）。
   - **材料来源**：`sources/Marginson_2007_JSIE.pdf`（pp. 324–325；含 `European Commission, 2003`、`van Vught et al., 2005`、`Sapp & McCormick, 2006`）与库内 `Argument_Marginson_2014_EJE.md`。

---

## 二、挂接与补链清单

1. **`wiki/arguments/journal-articles/Journal of Studies in International Education/Argument_Marginson_2007_JSIE.md`**
   - 在理论工具箱、步骤五政策路径与跨国院校分类法对照表及 frontmatter 中，完成对 `[[Vertical and Horizontal Differentiation in Higher Education]]`、`[[Berlin Principles on Ranking of Higher Education Institutions]]` 与 `[[European Typology of Higher Education Institutions]]` 的正文与元数据挂接。
2. **`wiki/facts/global/International Rankings Expert Group.md`**
   - 在 `[!org-evolution]`、`[!entry-map]` 与 `related_facts` 中补链 `[[Berlin Principles on Ranking of Higher Education Institutions]]`。
3. **`wiki/facts/eu/U-Multirank.md`**
   - 在 `[!entry-map]` 与 `related_facts` 中补链 `[[European Typology of Higher Education Institutions]]`（更新 `updated: 2026-12-22`）。
4. **`wiki/concepts/higher-education/Carnegie Classification of Institutions of Higher Education.md`**
   - 在命题三正文、`[!entry-map]` 与 `related_concepts` / `related_facts` 中补链 `[[Vertical and Horizontal Differentiation in Higher Education]]` 与 `[[European Typology of Higher Education Institutions]]`（更新 `updated: 2026-12-22`）。

---

## 三、索引同步、告警清理与校验实测结果

- **首次同步发现并即时修复的问题**：
  1. 清理 `Berlin Principles on Ranking of Higher Education Institutions.md` 与 `European Typology of Higher Education Institutions.md` 同一 Callout 内的重复引用告警（`CITATION_DUPLICATE_IN_UNIT`），保留每块单一出处。
  2. 修正 `Carnegie Classification of Institutions of Higher Education.md` 与 `Vertical and Horizontal Differentiation in Higher Education.md` 的 `[!entry-map]` 类型归组（`ENTRY_MAP_TYPE_GROUPING`）。
  3. 将 `European Typology of Higher Education Institutions.md` 末尾 `范·弗格特与齐格勒（2011）` 改写为 `范·弗格特与齐格勒于 2011 年`，消除 `EXTERNAL_CITATION_IDENTITY` 信息提示。
  4. 顺手修正 `wiki_linker.py sync` 产生的两处自动误链（`分类研究` 误链至 `Categorical Funding`、`CHE` 误链至 `Correlated and Hierarchical Effects Model`）。
- **全库标准流程**：`.venv/bin/python3 scripts/vault_index.py --standard-workflow` → `exit_code: 0`，`Entries: 6329`，`Summary: 0 error(s), 0 warning(s), 0 info item(s).`
- **定向完整校验**：`.venv/bin/python3 scripts/vault_lint.py --all-warnings --writing` 覆盖全部 3 个新建条目 + `Argument_Marginson_2007_JSIE.md` + 3 个补链条目（共 7 个文件）→ `exit_code: 0`，`Summary: 0 error(s), 0 warning(s), 0 info item(s).`
- **写作例外与约束**：未新增任何 `writing_exceptions.json` 例外，未修改 `scripts/` 下任何文件。

DONE
