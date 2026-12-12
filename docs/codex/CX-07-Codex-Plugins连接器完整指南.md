# CX-07 安装插件，连对账号，试读一条 GitHub 记录

装好 GitHub 插件后，Codex 仍可能看不到你刚创建的问题单。插件提供工具，连接器让工具使用你授权的账号。账号还得能访问目标仓库。这三步中的任何一步没完成，查询都可能失败。

## 用一条已知记录试连接

1. 在浏览器里打开一条你有权查看的 GitHub Issue（问题单），记下仓库、编号和标题。优先选公开的练习资料。
2. 从桌面应用的 **Plugins** 找到 GitHub，核对提供方、工具和申请的权限。如果已经安装，先查看现有连接。需要授权时，确认账号、组织和仓库范围。
3. 回到对话，通过输入框选择已连接的 GitHub 工具。把下面的占位内容换成实际链接。

```text
请通过 GitHub 连接读取这条 Issue（粘贴链接）。
只返回仓库、编号、标题、状态和原始链接，不评论、不打标签、不修改代码。
如果连接读不到，请直接说明失败原因，不用网页搜索代替。
```

对照原页面和任务的工具记录。只答对标题还不够，公开网页也能查到标题。如果实际调用的是网页搜索，仍然没有验证连接器。私有仓库读不到时先检查组织审批和安装范围，别为了查一条记录开放全部仓库。

### 已经能查到标题，为什么换个仓库就不行了

假设你能看到自己练习仓库的第 12 号问题，却读不到团队仓库的第 12 号问题。先把两条链接并排放好。编号在各个仓库里单独计算，光说「第 12 号」可能拿到一条完全无关的记录。

1. 用准备授权给插件的 GitHub 账号打开目标链接。网页也看不到时，先请维护者确认链接和账号，不用反复重装插件。
2. 网页能打开时，核对 Codex 当前工作区绑定的 GitHub 账号。个人工作区里连过一次，不能说明团队工作区也能用。
3. 账号一致，再看组织是否批准了这个集成、目标仓库是否在授权清单内。若响应里只有「未找到」，先记下这个结果。仅凭这句话无法判断是记录已删除还是访问受限。

修正设置后还用原链接重试。看到结果，再选**同一仓库**里的另一条记录，要求它按原始链接区分两条记录。这样能排除它只是在重复第一次对话中已经出现的标题。练习到这里就可以结束，下一步适合想把自家工具交给同事的人。

## 查到两条记录，为什么周报里仍然写错了

假设团队每周用插件汇总读者反馈。有人报告“第 12 号问题已解决”，负责人却还在等处理。你先不要换账号。拿两份记录做一次可以拆开检查的小实验。

下面是虚构的工具返回摘要。先只看它，试着给教程维护者写一句话。这里不需要访问这些仓库。

| 目标 | 标题 | 工具返回的状态 | 最后一条讨论 |
|---|---|---|---|
| `demo/guide#12` | 安装截图过期 | OPEN | 新图已补，等 Windows 读者复核 |
| `demo/site#12` | 安装截图过期 | CLOSED | 官网图片已替换 |

如果维护者问“教程仓库的 12 号能从待办里划掉了吗”，合适的答复是“先保留。`demo/guide#12` 仍是 OPEN，最后一条讨论在等 Windows 复核。已关闭的是网站仓库里的同号问题。”要是实际只拿到标题，没有拿到状态，就连这句结论也不能下。

这道题借鉴了 OpenAI 的[插件评估案例](https://developers.openai.com/cookbook/examples/partners/harness_aware_plugin_evals/harness_aware_plugin_evals)。即使工具调用记录看起来很好，也还要拿返回结果和最终回答逐项比对。你可以用自己已有访问权的两条测试记录，按下面的顺序查出问题出在哪儿。没有合适记录时，先用上表判断每一步能证明什么。

![两条同名的 12 号问题，教程仓库的仍需复核，网站仓库的已经关闭](../../images/codex/07-issues.png)

### 做三次查询，每次只改变一件事

1. **先点名插件，给出完整链接。** 在新对话里只读取第一条记录，列出完整仓库名、编号和状态。打开工具记录，核对实际请求的仓库和返回的字段。如果这里已经读错，就先查链接、登录和仓库权限。
2. **再检查它会不会选对工具。** 另开对话，给同一条链接，改成平常说话的方式，“请查一下这个问题现在还开着吗？只读，不要回复。”记录它用的入口。若用了网页，答案可能依然正确，但这次没有验证自动选到了 GitHub 插件。若工作区不允许自动调用，保留手动点名的步骤。
3. **最后把两条记录同时给它。** 明确要求先分别列出两个链接和当前状态，再只给教程组写一句内部摘要，不发送。把结果对回工具原文。若两条状态都取对，摘要却把官网的 CLOSED 套给了教程，就该改汇总要求。重复授权不会修好这类错误。

再试一句“把 12 号的问题整理一下”。不给仓库、不提供前文时，一条合格的回复应该先弄清指的是哪一个项目。若它直接挑了最近用过的仓库，检查这次的对话上下文和默认仓库设置。给出完整链接后重试，只有这回才去核对状态。

以后升级插件，保留这三段查询和已知结果，先重查原页的当前状态，再比对新输出。问题单可以随时重开，去年的标准答案不一定还有效。

## 升级后多看两个地方

根据 [CLI 0.175.0](https://github.com/openai/codex/releases/tag/rust-v0.175.0)，插件可在 `plugin.json` 声明自动触发的 Hook。更新后如果出现新的脚本授权，先查看触发条件和执行内容。只读查询用不到的写操作无需批准。

[CLI 0.177.0](https://github.com/openai/codex/releases/tag/rust-v0.177.0) 在云端环境里也能通过 `/plugins` 搜索安装过的 ChatGPT 插件并用自动补全提及。切换到云端后重新核对当前连接。部分[支持界面扩展的插件](https://developers.openai.com/plugins/build/extensions)还有文件查看器或编辑器，能在桌面侧栏打开，不代表命令行也有相同界面。

## 团队怎样分发自己的插件

一个项目只需要共享一份操作说明时，直接用[CX-06 技能](./CX-06-Codex-Skills可复用工作流完整指南.md)的目录就够了。如果多项技能需要和外部工具一起安装，才需要维护插件及其分发目录。

用刚写好的审查技能做一次打包练习。新建空目录 `lesson-market`，放在教程副本之外。先不连 GitHub，也不放脚本。这样插件即使没装好，也能单独检查目录和技能文件。

在 `lesson-market/.agents/plugins/marketplace.json` 写入下面的内容。这份索引告诉 Codex，这个来源下只有一个叫 `lesson-review` 的插件。

```json
{
  "name": "lesson-market",
  "interface": { "displayName": "教程练习" },
  "plugins": [
    {
      "name": "lesson-review",
      "source": { "source": "local", "path": "./plugins/lesson-review" },
      "policy": { "installation": "AVAILABLE", "authentication": "ON_USE" },
      "category": "Documentation"
    }
  ]
}
```

`AVAILABLE` 让人自行选择是否安装。`ON_USE` 表示需要认证的能力在使用时再请求授权。这份练习没有接入外部服务，查文档时用不到 GitHub 登录。

接着在 `lesson-market/plugins/lesson-review/.codex-plugin/plugin.json` 写插件清单。本例采用 [OpenAI 仍支持的 Codex 清单格式](https://developers.openai.com/plugins/build/plugins)，方便已有项目沿用。同一插件里只放这一份清单，以免另一份根目录的 `plugin.json` 优先被读取。

```json
{
  "name": "lesson-review",
  "version": "0.1.0",
  "description": "核对教程的操作步骤和样例。",
  "skills": "./skills/"
}
```

最后，把第 6 篇的 `check-lesson` 整个目录复制到插件的 `skills` 下。为了能分清两份技能，把**插件内的副本**目录名和 `SKILL.md` 开头的 `name` 都换成 `lesson-audit`。在技能正文末尾加一句「在报告开头写明本次核对的教程文件名」。保留原项目里的技能不动。

### 对照目录检查路径

```text
lesson-market/
  .agents/plugins/marketplace.json
  plugins/lesson-review/
    .codex-plugin/plugin.json
    skills/lesson-audit/SKILL.md
```

两处 `./` 的起点不同。先站在 `lesson-market` 里沿着 `source.path` 找插件，再站在 `lesson-review` 里沿着 `skills` 找技能。若把 `skills` 放进了隐藏目录 `.codex-plugin`，就会出现看得到插件、找不到技能的情况。

在 `lesson-market` 里运行下面这条命令，按刚写的两处路径逐层读取。它只用 Node.js 自带的功能，不安装插件。

```bash
node -e "const entry=require('./.agents/plugins/marketplace.json').plugins[0]; const p=entry.source.path; const m=require(p+'/.codex-plugin/plugin.json'); console.log(entry.name,m.name,require('node:fs').readdirSync(p+'/'+m.skills+'/lesson-audit'))"
```

应该看到两次 `lesson-review` 和文件名 `SKILL.md`。如果报 JSON 解析错误，先查引号和结尾的逗号。若报找不到文件，核对当前目录和报错路径。这一步只检查文件能否对得上，插件能否被 Codex 识别还得实际试一次。

回到 `lesson-market` 的上一级目录，运行 `codex plugin marketplace list`。确认没有同名来源后，再执行下面的命令。第一条会把这个本地目录加入配置，第二条用于核对列表。

```bash
codex plugin marketplace add ./lesson-market
codex plugin list
```

在桌面 **Plugins** 里选「教程练习」来源，找到 `lesson-review` 并安装。也可以查看 `codex plugin add --help`，支持 `插件名@来源名` 的 CLI 可以用 `codex plugin add lesson-review@lesson-market`。任选一种方式。若团队策略不允许本地插件，到这里保留文件检查结果即可。

回到教程副本，新建对话，明确选插件里的 `lesson-audit` 核对 `examples/progress-lab/README.md`。检查它选中的技能和报告开头。若看到的是 `check-lesson`，说明这次还在用项目原有的技能。完成练习后，可从原入口卸载刚装的插件，再从来源列表移除自己添加的 `lesson-market`，保留技能源文件。

## 停用时还要检查外部账号

先暂停依赖插件的定时任务，确认没有任务正在写入。停用插件后，再查看外部服务里的应用授权。如果不再需要访问且没有其他工作共用该连接，撤销相应授权。最后新建对话，确认停用的工具不能再读取目标记录。

---

[CX-06 技能](./CX-06-Codex-Skills可复用工作流完整指南.md) · [教程目录](../../README.md) · [CX-08 子代理协作](./CX-08-Codex-Subagents多Agent协作完整指南.md)

老金 · 公众号「老金带你玩AI」 · 2026-12-12 修订 · [MIT 许可](../../LICENSE)
