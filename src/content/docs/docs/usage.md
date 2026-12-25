---
title: Usage and quotas
description: "See tokens and estimated cost by agent, model and project, check how much of each subscription is left, and learn what the numbers do not show."
---

The **Usage** screen shows how many tokens your agents used and how much of each subscription is left. Open it at the bottom of the sidebar, or ask in a shell.

## See what was used

```sh frame="none"
pitline usage --window 7d
```

This lists tokens and estimated cost by model. The window can be `1h`, `6h`, `12h`, `24h`, `3d`, `7d`, `30d` or `all`. Add `--integration codex` for one agent.

The screen has the same numbers by agent, account, model, project, team and session.

## See what is left

```sh frame="none"
pitline usage --quotas
```

For Claude Code, Codex and Antigravity this shows how much of each limit is used, when it resets, and whether you use it faster than it resets:

| Word | Meaning |
| --- | --- |
| under | You are using less than the time that has passed. |
| on pace | About even. |
| ahead | At this speed the limit is reached before the reset. |

If Claude Code shows no limits, start one Claude session in Chat, or run `pitline integration install claude --status-line` for sessions in your own terminal.

The numbers can be a little old. **Refresh limits** on the screen, or `pitline usage --quotas --refresh`, asks again.

To make Pitline choose the agent with the most room left, see [Let Pitline pick the agent](/docs/teams/#let-pitline-pick-the-agent).

![The Usage screen with the limits of Claude Code and Codex, the estimated API value, and a week of tokens by agent](../../../assets/shots/usage-desktop.webp)

*Sample sessions.*

## What the cost means

Costs are estimates from a price list built into Pitline. If you pay by subscription, **Est. API value** says what the same tokens would cost through the API. It is not your bill.

For a model that is missing from the list, or one with another price, add your own in the [configuration](/docs/configuration/#set-a-model-price).

## Limits

- Limits are shown for Claude Code, Codex and Antigravity. Grok's command-line tool doesn't give its limit to other programs yet. OpenCode shows cost.
- To read limits, Pitline asks the agents' own programs, which may contact their providers. It does this after usage changes and when you refresh.
- History is kept for 30 days. Change `usage_retention_days` in the [configuration](/docs/configuration/#keep-history-longer) to keep up to 3,650.

Next: [choose agents by task](/docs/configuration/#choose-agents-by-task).
