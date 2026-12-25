# AgentOrg

[English](README.md) | 简体中文 · [项目主页](https://leizikang.github.io/AgentOrg/?lang=zh) · [更新记录](CHANGELOG.md)

**让 Gemini 把产品问题想清楚，让 Codex 独立做技术决策。**

> [试一次产品验收](https://leizikang.github.io/AgentOrg/?lang=zh#exercise) · 昨晚的峰值，今天早上还要标出来吗？

![角色分工](assets/readme-hero.svg)

- 一份任务说明写清楚用户想看到的结果。
- Manager 不给代码或技术建议，验收只讨论可观察的行为。
- 每个执行者独占工作区，提前约定可修改的文件范围。
- 产品和工程各自提供证据，独立验收。
- 集成前检查路径冲突和过期评审。
- 默认由人分别授权合并、内测和正式发布。

| 产品验收 | 工程验收 |
| --- | --- |
| [隔夜峰值案例](examples/gemini-codex/) · 看小图有没有误导用户。 | [并行开发案例](examples/parallel-development/) · 在动手前发现共享文件冲突。 |

```mermaid
flowchart LR
  H[Human owner] --> M[Gemini]
  M -->|Brief| W[Codex]
  W -->|Actual output| M
  M -->|Product review| I[Integrator]
  W -->|Engineering review| I
  I -->|Verified candidate| H
```

## 快速开始

只用 Markdown 无需安装。分别把角色说明交给对应会话，按项目已有规则选用模板。私人工作记录留在 Git 之外。

| 步骤 | 材料 |
| --- | --- |
| 1. 讨论用户需要做的判断 | [Manager](skills/agent-manager/SKILL.md) · [任务说明](templates/brief.md) · [Gemini 配置](templates/GEMINI.md) |
| 2. 把同一份任务说明交给工程 | [执行者](skills/agent-worker/SKILL.md) · [工程约定](templates/AGENTS.md) |
| 3. 核对实际结果 | [验收表](templates/review.md) · [手动看板](templates/session-status.html) |
| 4. 验证合并后的整体效果 | [集成者](skills/agent-integrator/SKILL.md) · [权限说明](docs/permissions.md) |

可选的本地检查使用 Node.js 22+，无需安装依赖。

```sh
git clone https://github.com/LeiZiKang/AgentOrg.git
cd AgentOrg
node scripts/check-handoff.mjs examples/gemini-codex/packet.json
node --test
```

<details><summary>检查自己的交接文件</summary>

复制示例 JSON，填写候选版本、执行者标识和相对仓库根目录的路径。目录末尾不加斜杠，不使用通配符。两份验收应指向同一版本，均通过并附证据说明。将命令中的示例路径换为自己的文件。退出码 0 表示可以交给人进一步评审，1 表示存在问题，2 表示输入无法读取。可以用[冲突样例](examples/parallel-development/conflict.json)试一次失败场景。

</details>

## 安全与已知限制

本项目不会调用模型、启动 Agent 或授予权限。检查脚本忽略路径大小写，只核对声明，无法解析符号链接别名、检查真实改动、鉴别证据或强制执行权限。看板是手动更新的快照。交接材料不存密钥，权限由开发环境与托管平台实际控制。

## 更新记录与节奏

图表展示上次生成时的提交历史，维护者可运行 `node scripts/update-changelog-chart.mjs` 更新。

![Update cadence](assets/changelog-activity.svg)

[MITNC-1.1](LICENSE) · [Changelog](CHANGELOG.md)
