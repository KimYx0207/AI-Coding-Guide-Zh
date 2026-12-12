# 01 安装 Claude Code，确认它能在项目里工作

> 老金 · 公众号「老金带你玩AI」 · 2026-12-12 修订 · [官方文档](https://code.claude.com/docs/en/setup) · [版本记录](https://github.com/anthropics/claude-code/releases/tag/v2.1.346)

装好以后要做三个检查。终端能显示版本，说明它找到了程序。登录状态能显示预期账号，说明身份选对了。最后还要在练习目录里问一个只有读过文件才答得出的问题，才能知道它能否帮你做事。

已经在用 Claude Code？直接运行 `claude --version` 和 `claude doctor`，确认版本和安装路径，再跳到“登录与验证”。如果公司统一安装软件，先查内部的安装和登录说明。

## 选一种安装方式

**Windows** 用户按 Win 键，搜索 PowerShell，打开普通窗口。**macOS、Linux** 用户打开终端。Windows 上使用 WSL（在 Windows 里运行 Linux）时，在 Linux 终端中按 Linux 的方法安装。选你平时打开项目的那个环境，避免装在 Windows 却去 WSL 里找。

下列脚本会从 Anthropic 下载并运行安装程序。先核对域名，所在单位不允许运行远程脚本时，用下方的软件包管理器或联系管理员。

Windows PowerShell

```powershell
Invoke-RestMethod https://claude.ai/install.ps1 | Invoke-Expression
```

macOS、Linux 或 WSL

```bash
curl -fsSL https://claude.ai/install.sh | bash
```

等安装程序结束，留意它给出的路径提示。关掉旧终端，新开一个窗口，逐行执行下面的命令。

```bash
claude --version
claude doctor
```

第一条应显示版本号。第二条用来诊断安装，例如检查实际启动的文件、是否存在多份安装，以及更新受阻的原因。若第一条就报“找不到命令”，先看下方的路径排查。

### 已经在用软件包管理器

沿用现有工具就好。下表每行都是一种独立的安装方式，**只选一行**。

| 环境 | 安装 | 以后更新 |
| --- | --- | --- |
| 支持 WinGet 的 Windows | `winget install Anthropic.ClaudeCode` | `winget upgrade Anthropic.ClaudeCode` |
| 支持对应 Homebrew cask 的系统 | `brew install --cask claude-code` | `brew upgrade --cask claude-code` |
| 已有 npm 的开发环境 | `npm install -g @anthropic-ai/claude-code@latest` | 再执行同一条命令 |

使用官方原生脚本安装时，Claude Code 通常会自动更新，也可以运行 `claude update`。Linux 团队若用 apt、dnf 或 apk，跟着[官方说明](https://code.claude.com/docs/en/setup#install-with-linux-package-managers)设置软件源。

只有走 npm 这条路时，才需要先检查 `node --version`。按 [2.1.346 包清单](https://registry.npmjs.org/@anthropic-ai/claude-code/2.1.346)，最低要求是 Node.js 18，安装新环境建议选还在维护的长期支持版。npm 要能安装对应平台的可选依赖。遇到退出码 126，先看 npm 是否跳过了该包的安装脚本，按报错给出的方法处理，别把所有包的脚本权限一起放开。

### 终端找不到命令，或版本一直没变

系统按 PATH 里列出的目录寻找程序。先核对实际位置，再决定要不要改 PATH。

| 在哪里查 | 查已识别的命令 | 查常见原生安装位置 |
| --- | --- | --- |
| PowerShell | `Get-Command claude -All` | `Test-Path "$HOME\.local\bin\claude.exe"` |
| Bash 或 Zsh | `type -a claude` | `ls -l "$HOME/.local/bin/claude"` |

如果右列能找到程序而中间一列找不到，在 Windows 的“编辑账户的环境变量”里，给用户 Path **新增**一行 `%USERPROFILE%\.local\bin`，保留原来的各行。Bash 或 Zsh 可以先运行 `export PATH="$HOME/.local/bin:$PATH"`，确认有效后再把同一句写进自己的 `~/.bashrc` 或 `~/.zshrc`。重新打开终端和编辑器再查一次。

若列出多个位置，先确认哪个是正在使用的版本。想切换到原生安装，可以先让新路径生效，确认老项目能打开，再用原来的包管理器卸载旧副本。保留用户配置和历史记录，详见[卸载说明](https://code.claude.com/docs/en/setup#uninstall-claude-code)。

### 在外面的终端已更新，编辑器里为什么还是旧版

不要急着再装一次。电脑里的终端和编辑器自带的终端，有可能在运行不同位置的程序。下面这组检查只查路径和版本，不需要发送模型请求。

在两个窗口各执行一次。Windows 的 PowerShell 用这三行。

```powershell
Get-Location
Get-Command claude -All | Select-Object CommandType, Source
claude --version
```

macOS、Linux 或 WSL 的 Bash、Zsh 用下面三行。

```bash
pwd
type -a claude
claude --version
```

下面是一个模拟报修单。两边都能启动，所以同事以为更新失败了。

| 窗口 | 当前目录 | 排在前面的命令 | 显示版本 |
|---|---|---|---|
| 新开的 PowerShell | `D:\demo` | 用户目录下的 `.local\bin\claude.exe` | 2.1.346 |
| 编辑器内的 PowerShell | `D:\demo` | npm 目录下的 `claude.ps1` | 2.1.311 |

如果你用官方原生脚本安装过，且上一步已确认程序确实在常见位置，可以在编辑器终端里直接指定它。PowerShell 用 `& "$HOME\.local\bin\claude.exe" --version`，Bash 或 Zsh 用 `"$HOME/.local/bin/claude" --version`。这次不需要改系统设置。

在上面的报修单里，直接指定路径能看到 2.1.346，普通命令却还显示 2.1.311。现在知道新程序已经在磁盘上了。先把编辑器的窗口全部退出，重新打开，再查一次。若第一项仍指向 npm，回到上一节检查搜索顺序。若第一项是函数或别名，则要查终端启动时加载的配置。

换个条件试试。两个窗口的版本和程序位置都一样，但一个在 `D:\demo`，另一个在 `D:\demo-old`。这时去改 PATH，解决不了读到旧项目的问题。先在编辑器打开正确的目录，再做下面的文件验证。遇到安装位置与示例不同的情况，参考[官方安装排查](https://code.claude.com/docs/en/troubleshoot-install)，以自己机器的输出为准。

## 登录与验证

**用个人或团队账号学习**，先准备已开通 Claude Code 的账号。在项目目录打开终端，运行 `claude`，按提示选择登录方式，在浏览器核对账号和组织后授权。回到终端，只有确认目录来源和内容可信时才接受信任提示。第一次可以选一个自己新建的文件夹。

**公司提供云服务或统一网关**，照管理员指定的入口登录。自 [2.1.330](https://github.com/anthropics/claude-code/releases/tag/v2.1.330) 起，使用 Enterprise Admin Console 管理的组织可以在登录时下发配置。若组织开通了相应方式，`/login` 也会提供 Google、Workforce Identity 或 Microsoft Entra ID 等入口，见 [2.1.340](https://github.com/anthropics/claude-code/releases/tag/v2.1.340)、[2.1.345](https://github.com/anthropics/claude-code/releases/tag/v2.1.345)。看不到某个选项时，先核对组织和版本。

**自己调用 API**，费用和额度由对应的服务账号承担。先在 [Console](https://platform.claude.com/) 确认计费和授权范围，按[认证说明](https://code.claude.com/docs/en/authentication)配置。`ANTHROPIC_API_KEY` 等环境变量可能让程序走另一套认证。不要把密钥写进项目、聊天、录屏或公开的排错记录。

在系统终端运行以下命令，检查登录状态。需要重新登录时用 `claude auth login`，已经在 Claude Code 里则输入 `/login`。

```bash
claude auth status
```

留意登录方式、组织和可用时的 `loginExpiresAt`（登录到期时间）。[2.1.340](https://github.com/anthropics/claude-code/releases/tag/v2.1.340) 起，Team 或 Enterprise 登录失效时通常会停下来，别等旧的 Console 登录自动接管。贴诊断信息前先删去账号、路径和组织标识。

### 让 Claude 读一份你能核对的文件

在空练习目录新建 `notes.txt`，写入“周三验收，周四发给设计组”。从该目录运行 `claude`，在会话中输入这句话。

```text
请只读取当前目录的 notes.txt，告诉我哪天验收、哪天发给谁。不要修改文件。
```

一次真实问答可能消耗额度。展开工具调用，确认读的是刚才那份文件，回答里应当分清周三和周四。接着把文件里的“周四”改为“周五”，让它重新读取。如果仍回答周四，你就知道该先检查它读的路径和内容。

| 现象 | 先做什么 |
| --- | --- |
| 登录过，问答仍提示未认证 | 在会话里用 `/status` 核对身份，检查是否有另一套凭据覆盖了登录 |
| 能登录却没有模型可用 | 用 `/model` 核对账号可用的模型、地区和组织策略，再查用量 |
| 请求超时或证书报错 | 记录出错的域名和时间，核对网络、代理和单位证书，保留证书验证 |
| 编辑器里找不到命令 | 重启编辑器，在集成终端重查路径，核对它运行在本机、WSL 还是远程主机 |

<a name="第85部分模型配置安装后的进阶配置"></a>

<a name="855-团队治理availablemodels默认模型别名映射"></a>

## 选模型时先看实际名称

如果你在找旧版的团队模型设置，请看[第 11 章的供应商与模型范围](11-企业实战完整指南.md)。

`/model` 用来查看或切换模型，`/status` 可核对本轮配置。`sonnet`、`opus` 这类简称会随供应商和版本变化。例如 [2.1.332](https://github.com/anthropics/claude-code/releases/tag/v2.1.332) 调整了部分云平台上的 Sonnet 别名和默认模型。要复现实验，记下模型的完整标识、供应商和推理强度。用 `claude --model <模型标识>` 启动前，先把尖括号和里面的文字换成自己可用的值。

需要控制推理强度时打开 `/effort`。如果选项被锁住，可能是组织设置了 `lockedEffortLevel`。管理员可以通过 `availableModels` 限制范围，用 `modelOverrides` 把模型标识映射到部署名称。参见[模型配置](https://code.claude.com/docs/en/model-config)。

## 在编辑器里接着做

VS Code 用户可以先打开项目文件夹，在“终端 → 新建终端”运行 `claude`。想在侧栏看对话和改动，再按 [VS Code 指南](https://code.claude.com/docs/en/vs-code)核对扩展发布者并安装。使用 JetBrains 系列时，按 [JetBrains 指南](https://code.claude.com/docs/en/jetbrains)安装对应插件。会话里可用 `/ide` 检查连接。

安装扩展后，打开一个文本文件。看下面这张[官方操作图](https://code.claude.com/docs/en/vs-code)，编辑器右上角黄框里的橙色图标就是 Claude Code 的入口。看不到时，先点一下文件正文，再检查扩展是否已启用。

![VS Code 编辑器右上角的 Claude Code 图标](<https://mintcdn.com/claude-code/ixJJjRL6jU0loJl0/images/vs-code-editor-icon.png?fit=max&auto=format&n=ixJJjRL6jU0loJl0&q=85&s=d06871283abe8fab813f7a5774b25be6>)

点开后，先在左边的文件列表确认项目，再看右边的对话。下面这张[扩展示例图](https://code.claude.com/docs/en/vs-code)里，Claude 已经读取和写入了文件。做本章的只读练习时，如果它也准备执行 `Write`，先停下来核对要求。阅读文件只需要 `Read`。

![VS Code 左侧是项目文件，中间是编辑区，右侧对话显示 Read 和 Write 操作](<https://mintcdn.com/claude-code/ixJJjRL6jU0loJl0/images/vs-code-extension-interface.jpg?fit=max&auto=format&n=ixJJjRL6jU0loJl0&q=85&s=2177da3ae90f8b9c30b54771df93968f>)

无论从哪个入口启动，都先重复上面的只读练习。入口选对后，就可以[用真实的失败测试练一次修错](02-基础使用完整指南.md)。

---

[返回 Claude Code 导航](快速导航卡.md) · [全部教程](../../README.md)
