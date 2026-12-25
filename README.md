# AgentOrg

English | [简体中文](README.zh-CN.md) · [Website](https://leizikang.github.io/AgentOrg/) · [Changelog](CHANGELOG.md)

**Give Gemini the product questions and Codex the engineering decisions.**

> [Try a 60-second review](https://leizikang.github.io/AgentOrg/#exercise) — should a chart show last night's peak?

![AgentOrg role diagram](assets/readme-hero.svg)

- Turn an idea into one brief with observable outcomes.
- Keep technical advice out of the manager's feedback.
- Give each worker a separate worktree and an agreed write set.
- Ask for product and engineering evidence independently.
- Catch overlapping paths and stale reviews before integration.
- Keep release approval with the human owner by default.

| Product review | Engineering review |
| --- | --- |
| [Should the peak disappear?](examples/gemini-codex/) Compare a small chart with its intended meaning. | [Can these two jobs run together?](examples/parallel-development/) Find a shared write before either worker edits it. |

```mermaid
flowchart LR
  H[Human owner] --> M[Gemini]
  M -->|Brief| W[Codex]
  W -->|Actual output| M
  M -->|Product review| I[Integrator]
  W -->|Engineering review| I
  I -->|Verified candidate| H
```

## Quick start

No installation is needed for the Markdown workflow. Use a project you control. Read each role in its own session and adapt the templates to your existing rules. Keep private working copies outside version control.

| Step | Files to use |
| --- | --- |
| 1. Describe the user decision | [Manager](skills/agent-manager/SKILL.md) · [Brief](templates/brief.md) · [Gemini instructions](templates/GEMINI.md) |
| 2. Hand the same brief to engineering | [Worker](skills/agent-worker/SKILL.md) · [Project instructions](templates/AGENTS.md) |
| 3. Compare actual results | [Review](templates/review.md) · [Manual status board](templates/session-status.html) |
| 4. Verify the combined change | [Integrator](skills/agent-integrator/SKILL.md) · [Permissions](docs/permissions.md) |

Optional local checks use Node.js 22+ with no package installs.

```sh
git clone https://github.com/LeiZiKang/AgentOrg.git
cd AgentOrg
node scripts/check-handoff.mjs examples/gemini-codex/packet.json
node --test
```

<details><summary>Check your own packet</summary>

Copy the sample JSON locally. Set the candidate revision, worker IDs and slash-separated repository-relative paths. List directories without trailing slashes or globs. Each review needs the same revision, a pass and a description of evidence. Supply your file in place of the example. Exit 0 means structurally ready for human review, 1 indicates issues and 2 indicates unreadable input. Try the [conflicting packet](examples/parallel-development/conflict.json) to see a failure.

</details>

## Security and known limits

This kit issues no model calls, dispatches no agents and grants no permissions. The checker compares declared paths case-insensitively and cannot resolve symlink aliases, inspect edits, authenticate evidence or enforce policy. The board is a manual snapshot. Keep credentials out of all packets. Enforce permissions in your development and hosting tools.

## Changelog & update cadence

Snapshot through the most recent chart refresh. Maintainers can regenerate it with `node scripts/update-changelog-chart.mjs`.

![Update cadence](assets/changelog-activity.svg)

[MITNC-1.1](LICENSE) · [Changelog](CHANGELOG.md)
