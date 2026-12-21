# `Argument_Marginson_2007_JSIE.md` 源论证内链错位修正结果（20261222-015231）

## 一、全篇排查与修改前后对照

排查目标文件：`wiki/arguments/journal-articles/Journal of Studies in International Education/Argument_Marginson_2007_JSIE.md`

### 1. `CHE` 误链修正
- **Frontmatter（修改前第 48 行 -> 修改后第 59 行）**：
  - 修改前：`related_methods` 中含 `- "[[Correlated and Hierarchical Effects Model]]"`
  - 修改后：移除 `related_methods` 中的 `"[[Correlated and Hierarchical Effects Model]]"`，并在 `related_facts` 中新增 `- "[[CHE University Ranking]]"`（经 `wiki_relations.py sync` 自动对齐至第 59 行）。
- **正文（修改前第 136 行 -> 修改后第 135 行）**：
  - 修改前：`与德国 [[Correlated and Hierarchical Effects Model\|CHE]] 交互排名（Center for Higher Education Development, 2005）。`
  - 修改后：`与德国 [[CHE University Ranking\|CHE]] 交互排名（Center for Higher Education Development, 2005）。`
- **同类排查**：全篇其余含裸 `CHE` 的句子（原第 108、399、401、406、415、416、417、441 行）均已通过官方 `scripts/wiki_linker.py exclude` 命令登记针对 `wiki/methods/quantitative/Correlated and Hierarchical Effects Model.md` 的句子例外，避免同步时在其他行重新误链。

### 2. `ISI` 误链修正
- **Frontmatter（修改前第 38 行）**：
  - 修改前：`related_concepts` 中含 `- "[[Import Substitution Industrialisation]]"`
  - 修改后：移除 `"[[Import Substitution Industrialisation]]"`。
- **正文（修改前第 213 行 -> 修改后第 212 行）**：
  - 修改前：`此外，汤森集团自己既出期刊又管 [[Import Substitution Industrialisation|ISI]] 收录门槛，外界质疑其可能优待自家期刊，只是这一点难以直接核实。`
  - 修改后：取消错误 wikilink，保留纯文本 `ISI`（因 `Web of Science` 词条别名不含 `ISI`，实测 `wiki_linker.py sync --fix-display` 会自动清理 `[[Web of Science|ISI]]` 别名不匹配链接并尝试重链至 `Import Substitution Industrialisation`，故采用取消误链并登记全篇 `ISI` 句子例外的稳定方案）。
- **同类排查**：全篇所有含 `ISI` 的句子（原第 137、212、213、223、445、471、473 行共 8 句）均已通过官方 `scripts/wiki_linker.py exclude` 命令登记针对 `wiki/concepts/comparative-education/Import Substitution Industrialisation.md` 的句子例外。

## 二、新增链接排除项明细（通过 `scripts/wiki_linker.py exclude` 登记）

未修改 `scripts/` 下任何 Python 脚本代码；仅通过 sanctioned 命令 `.venv/bin/python3 scripts/wiki_linker.py exclude` 向 `scripts/link_exceptions.json` 写入 `Argument_Marginson_2007_JSIE.md` 的 **16 条**句子例外：
- 针对 `wiki/methods/quantitative/Correlated and Hierarchical Effects Model.md`：**8 条**（覆盖原第 108、399、401、406、415、416、417、441 行含 `CHE` 的可见句子）。
- 针对 `wiki/concepts/comparative-education/Import Substitution Industrialisation.md`：**8 条**（覆盖原第 137、212 [2 句]、213、223、445、471、473 行含 `ISI` 的可见句子）。

## 三、同步与校验实测结果

1. **完整标准工作流**：执行 `.venv/bin/python3 scripts/vault_index.py --standard-workflow`
   - 索引更新完成：`Entries: 6337`，`Journal registry: 185 journals; 0 error(s).`
   - `vault_lint.py` 汇总：**`Summary: 0 error(s), 0 warning(s), 0 info item(s).`**
2. **防回弹复检**：工作流跑完后检索 `Argument_Marginson_2007_JSIE.md`：
   - `Correlated and Hierarchical Effects Model`：0 处
   - `Import Substitution Industrialisation`：0 处
   - `CHE University Ranking`：第 59 行（`related_facts`）与第 135 行（`[[CHE University Ranking\|CHE]]`）均完好保留。
3. **目标文件定向校验**：
   - `.venv/bin/python3 scripts/vault_lint.py --all-warnings --path "wiki/arguments/journal-articles/Journal of Studies in International Education/Argument_Marginson_2007_JSIE.md"`：涉及 `Argument_Marginson_2007_JSIE.md` 为 **0 error / 0 warning / 0 info**。
   - `.venv/bin/python3 scripts/vault_lint.py --writing "wiki/arguments/journal-articles/Journal of Studies in International Education/Argument_Marginson_2007_JSIE.md"`：**`Summary: 0 error(s), 0 warning(s), 0 info item(s).`**

DONE
