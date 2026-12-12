# Codex 离线练习

本目录的网页和核对程序都可以在本机使用。复制打算练习的子目录，打开副本执行。题目中的故障用来练习排查，建议保留最初的文件，以便换个办法再做一遍。

| 练习 | 从哪里开始 | 先看哪一课 |
|---|---|---|
| 体验课的两个空位 | 把 [pick.cjs](classroom/pick.cjs) 和 [replay.cjs](classroom/replay.cjs) 放在一起，在所在目录运行 `node replay.cjs`。原版六种排列只有三种符合报名规则。 | [CX-03](../../docs/codex/CX-03-Codex-Commands工作流入口完整指南.md) |
| 两张节目单 | 把 [目录](catalog/listed.txt)、[签发清单](catalog/approved.txt)、[技能说明](catalog/catalog-proof/SKILL.md) 和[核对程序](catalog/catalog-proof/scripts/compare.cjs) 按原路径保存在 `catalog` 里。在该目录运行 `node catalog-proof/scripts/compare.cjs listed.txt approved.txt`。原题有四条差异，退出码是 2。 | [CX-06](../../docs/codex/CX-06-Codex-Skills可复用工作流完整指南.md) 和 [CX-08](../../docs/codex/CX-08-Codex-Subagents多Agent协作完整指南.md) |
| 码头收声 | [下载说明和材料表](harbor/README.md)。双击本地 `index.html` 就能复现，想跑两套检查再用 Node.js。 | [CX-15](../../docs/codex/CX-15-播客章节定位器.md) |
| 南湾观察站 | [交接记录、接口迁移、模拟答卷、展台和游戏](rangers/README.md)。日期原题有两处故障，答卷故意保留错误。 | [CX-16](../../docs/codex/CX-16-工单分流与修复验证.md) 到 [CX-25](../../docs/codex/CX-25-团队权限与接入验收.md) |

模型调用和外部服务连接均为选做。离线程序不需要 API 密钥，不会访问网络。
