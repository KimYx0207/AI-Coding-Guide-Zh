# CX-01 安装 Codex，打开第一个本地项目

第一次打开 Codex 时，先拿一个你熟悉的小文件做试验。你知道文件里有什么，就能判断它读到的是哪一份。等它能读对文件、解释内容，再让它动手改代码。

## 先选对安装入口

这套课从桌面应用开始。新版 ChatGPT 桌面应用里有 Codex 工作视图。旧教程和部分下载页面仍写着 Codex App。请从 [OpenAI 的桌面安装页](https://developers.openai.com/codex/app/) 跟随当前系统的链接，安装后检查能否打开本地项目。

**Windows。** 在[官方 Windows 页面](https://learn.chatgpt.com/docs/windows/windows-app)进入 Microsoft Store，核对发布者后选择「获取」或「安装」。如果公司统一分发软件，按管理员提供的入口安装。个人电脑也可以在 PowerShell 里使用商店源，先核对应用名称和发布者。

```powershell
winget show --id 9PLM9XGG6VKS -s msstore
```

确认条目与官方下载页指向的应用一致，再运行 `winget install --id 9PLM9XGG6VKS -s msstore`。这条命令同样需要商店访问权限。以后从商店的「下载」里检查更新。

**macOS。** 先在「关于本机」里看芯片和系统版本。核对官方下载页的要求，下载后按安装提示把应用放入「应用程序」，再从那里启动。如果系统提示无法验证开发者，先检查来源和签名，重新下载安装包。受公司管理的 Mac 请联系管理员。保留系统安全检查。

**Linux。** [Linux 桌面版说明](https://learn.chatgpt.com/docs/linux/linux-app)列出了可用的安装方式。先查自己的发行版和处理器架构。需要在终端里操作，可以直接看[CX-12 命令行](./CX-12-Codex-CLI辅助完整指南.md)。

## 登录后，确认正在用哪个工作区

1. 打开桌面应用，按提示使用 ChatGPT 账号登录。如果跳到浏览器，先核对域名和账号，完成登录后切回应用。
2. 如果你同时有个人和公司工作区，选择有权访问这个项目的那个。两边可用的模型、插件和网络策略可能不同。
3. 进入 Codex 视图，找添加项目或打开本地文件夹的入口。此时还不用连接 GitHub，练习也用不到 API 密钥。

如果网页显示登录完成，桌面端却一直等待，先看浏览器有没有询问「允许打开应用」。如果能登录却没有某项功能，核对当前工作区、订阅和组织设置。不要把登录码、密钥或认证文件粘到对话里。使用公司模型网关的读者可参考[认证说明](https://learn.chatgpt.com/docs/auth)，按管理员指定的方式登录。

## 用一份文件确认它读到了正确目录

### 先准备两份能互相核对的文件

在教程仓库和现有项目之外建一个空目录 `course-progress-lab`，只把 [progress.cjs](../../examples/progress-lab/progress.cjs) 和 [progress.test.cjs](../../examples/progress-lab/progress.test.cjs) 复制进去。已经做过 Claude Code 练习时，请给这次练习另建文件夹，别覆盖前一份成果。

如果你从 GitHub 打开这两个链接，先点文件页的 **Raw** 查看纯文本，再把代码复制到纯文本编辑器里，按原文件名保存。Windows 用户可以在文件资源管理器的「查看 → 显示」里打开「文件扩展名」。文件名结尾要是 `.cjs`，如果多了 `.txt`，先更正。保存整个网页会带进 HTML 标签，打开文件第一行就能看出来。

```text
course-progress-lab/
  progress.cjs        计算进度的程序
  progress.test.cjs   把实际结果和期望值逐一比较的测试
```

打开 `progress.test.cjs`，找到 `require('./progress.cjs')`。这里的 `./` 表示它要从自己所在的文件夹里找程序。两份文件一个留在下载目录、一个放在练习目录，下一课运行测试时就会报错。

### 让 Codex 找出你手里的那一行

回到桌面应用，打开 `course-progress-lab`，选择 **Local**，也就是直接使用本机文件。在 Windows 上，发送前按[官方说明](https://learn.chatgpt.com/docs/windows/windows-app)确认输入框下方选择了 **Ask for approval**，启用沙盒保护。沙盒会限制命令可以操作的范围。新建一条对话，输入下面的要求。

```text
请只阅读 progress.cjs 和 progress.test.cjs。
告诉我这个函数叫什么，测试文件中哪一组输入代表空列表。
先不要改文件，也不要运行测试。
```

你应该能在文件里找到 `progressPercent` 和 `(0, 0)`。打开测试文件，会看到一行以 `assert.equal(progressPercent(0, 0), 0` 开头。括号里前两个 0 表示完成数和总数，括号外的 0 是期望得到的进度。读到期望值只是找到了规则，程序目前能不能做到，要等下一课跑一次才知道。

如果手边还有一份已经修好的练习，单靠函数名分不出两份文件。请它再摘出计算进度的那一行，并说明计算之前有没有单独处理总数为 0 的情况。初始样例直接做除法。若看到一条提前返回 0 的判断，先看当前项目的完整路径，别在做过的副本上重复修复。

![Windows 桌面应用的打开方式菜单，File Explorer 位于 GitHub Desktop 和 Git Bash 之间](images/windows-open-in.png)

在 Windows 上，展开当前项目的「打开」菜单，选 **File Explorer**。上图截自 [OpenAI 的 Windows 使用说明](https://learn.chatgpt.com/docs/windows/windows-app)，可选的编辑器会随本机安装的软件变化。文件资源管理器打开后，先看地址栏里的完整路径，再看两个文件是否都以 `.cjs` 结尾。如果文件和路径都对，回答却给出了另一套函数名，请让它指出原文件中的那一行。

### 在同一个目录检查运行工具

Node.js 负责运行这两份程序，Git 负责记下改动前的样子。打开练习项目的终端，分别执行下面两条命令。

```bash
node --version
git --version
```

Windows 上可以从 [Node.js](https://nodejs.org/) 和 [Git](https://git-scm.com/downloads) 的官网安装缺少的工具。macOS 提示缺少 Git 或 `xcrun` 时，可运行 `xcode-select --install` 安装命令行工具。安装后重新打开桌面应用，让它重新读取系统查找程序的路径。

两条都能显示版本号后，用下面这行做最后一次核对。它只打印当前目录和其中的文件名，不会运行练习程序。

```bash
node -e "console.log(process.cwd()); console.log(require('node:fs').readdirSync('.'))"
```

第一行的路径末尾应该是 `course-progress-lab`，下一行应能找到两份 `.cjs` 文件。如果只看到一个同名子文件夹，说明你站在练习目录的上一级。先进入那个子文件夹，或从应用重新打开正确目录，再核对一次。以后遇到「明明已经保存，助手却找不到」也可以先查这一点。

## 常见卡点

| 现象 | 先检查什么 |
|---|---|
| 系统终端能找到 Node，应用内找不到 | 重开应用，确认两个终端使用同一个环境。如果项目在 Windows 盘符下，先用原生 PowerShell。如果项目依赖 Linux 子系统（WSL 2），在对应的子系统中核对工具和路径。 |
| PowerShell 提示 `npm.ps1` 被禁止 | 本课只运行 `node`，无需执行 npm 脚本。其他项目确实要用 npm 时，先查组织的脚本策略和批准的工具入口，别为一次练习放宽整机策略。 |
| Windows 询问是否允许网络访问 | 先看弹窗里的程序、路径和网络范围。只读这两份本地文件用不到对外开放端口。来源不明就取消，确实要共享本地服务时再逐项授权。 |
| macOS 请求访问其他目录或控制其他应用 | 本次只需访问练习目录。误授的权限可在「系统设置 → 隐私与安全性」里收回。 |
| 能读文件，Review 面板却是空的 | 还没有保存 Git 起点，也没有修改任何代码。下一课会带你在练习目录做第一次本地提交。 |

后续要检查自动化脚本的登录状态，使用 `codex login status` 查看命令行自己的状态。桌面端已经登录，并不足以判断脚本运行时使用的账号和工作区。

---

[教程目录](../../README.md) · [CX-02 桌面工作流](./CX-02-Codex-App桌面工作流完整指南.md)

老金 · 公众号「老金带你玩AI」 · 2026-12-12 修订 · [MIT 许可](../../LICENSE)
