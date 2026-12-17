# Permissions

| Decision | Default owner | Evidence |
| --- | --- | --- |
| Scope or product tradeoff | Human | Written choice |
| Product acceptance | Manager | Actual result for the chosen state |
| Implementation and tests | Worker | Commands, outputs and gaps |
| Combined verification | Integrator | Exact revision and integration results |
| Merge, beta, production | Human, separately | Named action and revision |

An owner can explicitly delegate a named batch of merges or a beta build where repository policy allows. Specify scope, expiry and revocation. Production remains human-approved. A delegated manager may request an action from the integrator, never run it. Revalidate approvals on revision changes.

## Limits

These documents do not enforce access control. Use repository protections, isolated worktrees and narrowly scoped credentials. Only an authorized execution environment should resolve secret references. Never paste values into prompts, fixtures, reports or logs. Keep private checkouts, identifiers and unredacted screenshots outside public commits.
