# WB-09. 用 WorkBuddy 写一个小脚本，再试两项并行修改

如果你只想把表格整理一次，可以直接做[订单练习](WB-03-WorkBuddy专家与专家团完整指南.md)。如果每周都要按同一套规则处理新文件，写成脚本更方便。这里先处理三行数据，再用一个独立练习演示两项改动怎么分别检查。

## 1. 选目录和工作方式

新建任务，选择一个空的练习文件夹。现在可以直接在任务里提出编程要求，不用寻找旧版首页的 Coding Mode 按钮。

在输入框旁的“＋ → 模式”里，想先了解代码可以用仅问答（Ask），需要先看方案可以用计划（Plan）。准备好写文件后，退出对应模式，回到可以执行任务的 Agent 模式。检查当前目录和授权提示，尤其是要运行的命令。如果确认窗口看不到完整命令，先取消。5.12.3 的发布说明记录了这一显示问题的修复。

## 2. 写一个能重复运行的报表脚本

### 2.1 准备工作

先确认电脑已有可用 Python，运行 `python --version` 查看版本。没有时按 [Python 官方下载说明](https://www.python.org/downloads/)安装受支持版本；这是本地运行环境，不是 WorkBuddy 保证内置的依赖。

在选好的练习目录保存 UTF-8 的 `data.csv`，本题使用以下三行虚构数据：

```csv
日期,部门,金额
2026-09-09,运营,200
2026-09-07,研发,120
2026-09-08,运营,100
```

排序后应依次是 9 月 7、8、9 日。按部门汇总应为：研发总金额 120、平均 120、记录数 1；运营总金额 300、平均 150、记录数 2。合计金额 420、记录数 3，作为运行后核对的参考，不是 App 实测记录。

请把下列要求交给它。

```text
只在当前练习目录创建 report.py，使用 Python 3 标准库。
读入 UTF-8 的 data.csv，按日期升序打印每条记录，再按部门输出总额、平均值和笔数。
金额缺失时告诉我行号并停止，不要自动补 0。不要改输入文件。
先展示代码和运行命令，等我看完再运行。
```

在练习目录的终端运行 `python report.py`。逐项对照上面的数字。再复制一份练习目录，在副本里把第一笔金额留空。重复运行同一条命令，程序应该指出第 2 行缺少金额。若输出了看似正常的统计，就把错误的那行、实际输出和预期一起交给它，让它只改读取金额的部分。改完后，两份数据都要重试。

## 3. 在两个目录分别改代码和使用说明

Git 用提交记录项目的一个版本。Worktree（工作树）让同一个仓库在多个目录里分别工作。下面的练习需要电脑上已安装 Git 和 Python，命令以 Windows 上的 PowerShell 为例。请另建空目录，以免和刚才的 `report.py` 混在一起。

### 3.1 准备一个有初始提交的练习仓库

在一个新建的空目录中准备两个文件，例如 `D:\workbuddy-code\worktree-demo`。不要拿已有业务仓库覆盖练习。

`report.py`：

```python
sales = [2400, 1950]
refunds = [120, 50]
print("销售额合计：", sum(sales))
```

`README.md`：

```markdown
# 门店报表练习

脚本目前只计算销售额，接下来要补上退款后的净销售额。
```

在该目录的 PowerShell 中执行：

```powershell
git init -b main
git add report.py README.md
git commit -m "Add report workshop baseline"
python report.py
git status --short
```

应该看到销售额合计为 `4350`，最后的状态为空。如果 Git 提示作者身份未设置，先为这个练习仓库设置自己的 Git 身份再提交。初始提交很重要：Worktree 要从一个真实的提交开始。

### 3.2 从同一个基础分支创建两个任务

1. 在 WorkBuddy 新建任务页，通过输入框左下角的**选择工作空间**选中练习仓库。
2. 确认分支是 `main`。普通文件夹没有 Git 分支；有 Git 仓库时才会出现可用的分支选择与 Worktree 入口。
3. 输入任务 A 的提示，展开分支菜单，打开默认关闭的 **本次使用 Worktree** 开关。
4. 在 **Base Branch（基础分支）**选择 `main`，再发送。等创建完成后，任务会开始执行。
5. 回到新建任务页，再用同一工作空间、同一 `main` 基础分支创建任务 B，也打开 Worktree。

任务 A：

```text
只修改 report.py，让它计算净销售额：销售额合计减去退款额合计。
保留现有两组数据，输出“净销售额合计：”和计算结果。
运行 python report.py，结果应为 4180。
不要修改 README.md，不安装依赖，不提交、不推送。
完成后说明实际工作目录、修改文件和运行结果。
```

任务 B：

```text
只修改 README.md，补上 python report.py 的运行方法。
解释销售额为 4350、退款额为 170，完成退款计算修复后净销售额应为 4180。
这是与 report.py 修复配套的说明；不要声称本分支的旧脚本已经输出 4180。
不要修改 report.py，不安装依赖，不提交、不推送。
完成后说明实际工作目录和修改文件。
```

任务列表会出现 Worktree 标识和各自的分支标签，分支名类似 `workbuddy/main-a3f8c2b1`。任务工作目录位于用户目录下的 `WorkBuddy/Worktrees`，具体目录以任务实际显示为准。

**这里有两个容易误会的地方**：

- 新任务从所选 Base Branch 的 **HEAD 提交**开始，不包含源工作区的未提交改动。若基础材料尚未提交，先保存到合适的提交，或明确让任务在自己的目录重新建立材料。
- Base Branch 创建后锁定，任务内也没有切换分支入口。选错基础分支时，保留已经产生的结果，重新创建正确的任务；不要在原任务里强行切分支。

### 3.3 在各自目录审阅，确认任务没有互相覆盖

打开每个任务右侧的**变更**，A 应只出现 `report.py`，B 应只出现 `README.md`。工作空间文件区应分别对应两个任务的工作目录。

需要用本地终端核对时，先确认终端当前目录是该任务的 Worktree，再运行：

```powershell
git status --short
git diff --stat
git diff
```

回到原练习目录运行 `python report.py`，此时仍应显示 `4350`：任务 A 的修改尚未带回主分支。在任务 A 的目录运行同一命令才应得到 `4180`。若原目录已经被改，先停下检查任务是否真的开启了 Worktree，以及是否让它写了原目录的绝对路径。

### 3.4 保存两个任务的成果，再合并回练习仓库

下面用 Git 把两项改动带回主分支。每次合并后先检查结果，遇到冲突就停下。

在确认任务 A 已结束、改动正确后，在 A 的工作目录执行：

```powershell
git add report.py
git commit -m "Calculate net sales"
```

在确认任务 B 已结束后，在 B 的工作目录执行：

```powershell
git add README.md
git commit -m "Document net sales calculation"
```

返回原练习目录，先用 `git worktree list` 核对路径和分支。复制两个任务的真实分支名，替换下面变量中的提示文字；不要照抄示例随机后缀。

```powershell
$taskBranchA = '从任务 A 复制的完整分支名'
$taskBranchB = '从任务 B 复制的完整分支名'
git switch main
git status --short
git diff main...$taskBranchA -- report.py
git diff main...$taskBranchB -- README.md
```

确认当前在 `main`、状态为空，且两份差异正是前面审阅过的内容，再执行：

```powershell
git merge --no-ff --no-edit $taskBranchA
if ($LASTEXITCODE -ne 0) { throw "请先处理任务 A 的合并问题" }
git merge --no-ff --no-edit $taskBranchB
if ($LASTEXITCODE -ne 0) { throw "请先处理任务 B 的合并问题" }
python report.py
git status --short
```

最终应该得到 `4180`，README 也包含相同的算式，工作目录状态为空。合并若发生冲突，先保留两个任务分支并查看冲突文件；不要用“全部接受”或强制重置代替判断。

普通任务切换分支时遇到未提交改动，WorkBuddy 会提供提交、Stash 和丢弃选项。Stash 可包含未跟踪文件；**丢弃会放弃改动**。本练习通过先审阅并提交避免这一步，不用丢弃来清场。

### 3.5 收尾前检查

回到原练习目录，运行 `git worktree list` 找到两个任务的目录，再用 `git branch --merged main` 查看哪些分支已经合入主分支。按上面的合并方式，两个任务的分支名都应出现在列表中。少了任何一个，先保留对应目录和分支，回到上一步检查合并结果。

打开主目录的 `README.md`，核对退款说明，再运行 `python report.py`，确认得到 4180。分别进入两个任务目录，检查是否还有命令在运行，再执行 `git status --short`。即使状态为空，也要确认没有唯一一份尚未妥善保存的材料。完成这些检查后再考虑清理工作树。归档任务本身不会把改动合并回去。

准备让同事一起试用时，先[核对账号、费用和资料权限](WB-10-WorkBuddy企业账号安全与对比完整指南.md)。用自己的账号就能查用量，验证共享范围则要请同事用另一个获准的测试账号配合。

---

老金 · 老金带你玩AI · [版本记录](https://www.workbuddy.cn/docs/workbuddy/Changelog) · [操作说明](https://www.workbuddy.cn/docs/workbuddy/From-Beginner-to-Expert-Guide/Function-Description/Worktree-Task) · [按任务选课](WB-00-阅读指南.md)
