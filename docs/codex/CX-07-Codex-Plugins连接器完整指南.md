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

## 升级后多看两个地方

根据 [CLI 0.175.0](https://github.com/openai/codex/releases/tag/rust-v0.175.0)，插件可在 `plugin.json` 声明自动触发的 Hook。更新后如果出现新的脚本授权，先查看触发条件和执行内容。只读查询用不到的写操作无需批准。

[CLI 0.177.0](https://github.com/openai/codex/releases/tag/rust-v0.177.0) 在云端环境里也能通过 `/plugins` 搜索安装过的 ChatGPT 插件并用自动补全提及。切换到云端后重新核对当前连接。部分[支持界面扩展的插件](https://developers.openai.com/plugins/build/extensions)还有文件查看器或编辑器，能在桌面侧栏打开，不代表命令行也有相同界面。

## 团队怎样分发自己的插件

一个项目只需要共享一份操作说明时，直接用[CX-06 技能](./CX-06-Codex-Skills可复用工作流完整指南.md)的目录就够了。如果多项技能需要和外部工具一起安装，才需要维护插件及其分发目录。

假设团队把插件放在仓库的 `plugins/` 目录，并用 `.agents/plugins/marketplace.json` 列出两个插件。

```json
{
  "name": "team-codex-plugins",
  "plugins": [
    {
      "name": "pr-review-pack",
      "source": {
        "source": "local",
        "path": "./plugins/pr-review-pack"
      },
      "policy": {
        "installation": "AVAILABLE",
        "authentication": "ON_INSTALL"
      },
      "category": "Engineering"
    },
    {
      "name": "docs-drift-pack",
      "source": {
        "source": "local",
        "path": "./plugins/docs-drift-pack"
      },
      "policy": {
        "installation": "AVAILABLE",
        "authentication": "ON_USE"
      },
      "category": "Documentation"
    }
  ]
}
```

配置时注意三处。

- `source.path` 是相对 marketplace root 的路径。
- `policy.authentication` 表达的是安装或使用时的认证时机。
- `category` 是为了让人更容易浏览，而不是安全边界。

### 对照目录检查路径

下面的目录从仓库根目录开始。

```text
repo-root/
  .agents/
    plugins/
      marketplace.json
  plugins/
    pr-review-pack/
      .codex-plugin/
        plugin.json
      skills/
        pr-review/
          SKILL.md
    docs-drift-pack/
      .codex-plugin/
        plugin.json
      skills/
        docs-drift/
          SKILL.md
```

`marketplace.json` 告诉 Codex 去哪里找插件。每个插件仍要有自己的 `.codex-plugin/plugin.json` 清单，声明名称和所包含的能力。上例只展示目录和索引，创建完整插件时还要按[官方插件文档](https://developers.openai.com/codex/plugins/)补齐清单与实际文件。

```bash
codex plugin marketplace list
codex plugin list
codex plugin add --help
codex plugin remove --help
```

前两条分别查看已配置的来源和插件。确认可信后，通过 `codex plugin marketplace add ./local-marketplace-root` 添加本地来源，将路径换成存放 `.agents` 的实际根目录。再按帮助里的名称格式安装要试用的插件。

## 停用时还要检查外部账号

先暂停依赖插件的定时任务，确认没有任务正在写入。停用插件后，再查看外部服务里的应用授权。如果不再需要访问且没有其他工作共用该连接，撤销相应授权。最后新建对话，确认停用的工具不能再读取目标记录。

---

[CX-06 技能](./CX-06-Codex-Skills可复用工作流完整指南.md) · [教程目录](../../README.md) · [CX-08 子代理协作](./CX-08-Codex-Subagents多Agent协作完整指南.md)

老金 · 公众号「老金带你玩AI」 · 2026-12-12 修订 · [MIT 许可](../../LICENSE)
