---
title: Teams and helpers
description: "Let one agent start others, send them messages, wait for their results and close them, with a worked example to paste and the limits that apply."
sidebar:
  label: Teams and helpers
---

An agent in Pitline can start another agent, give it a task, wait for the answer and use it. The helper can be from a different vendor, for example Claude Code asking Codex for a review. You see who started whom, and you can open and stop every one of them.

## Try it

Your lead agent needs to know the commands, so [install the skill](/docs/agent-tools/) first:

```sh frame="none"
pitline skill install
```

Start a new Claude or Codex session in Pitline and paste this. Change `codex` to another agent you have:

```text title="Paste into your lead agent"
Start a helper to review the uncommitted changes in this
repository. Use this command and write the prompt yourself:

pitline launch codex --chat --name "Review" --prompt "..."

Ask for bugs only, with file and line. Wait for the helper
to finish, check each finding yourself, then tell me which
ones are real. Close the helper at the end.
```

The lead becomes a team lead and moves to **Teams**, with the helper below it.

## The commands behind it

This is what the lead runs. Each command works inside an agent's session.

1. **Start** a helper. It prints the id of the new session.

   ```sh frame="none"
   pitline launch codex --chat --name "Review" --prompt "Review the uncommitted changes. Report bugs only, with file and line."
   ```

2. **Wait** until it is done. `--children` means every helper of this agent.

   ```sh frame="none"
   pitline agent wait --children --timeout 30m
   ```

3. **Read** the answer:

   ```sh title="Replace AGENT_ID with the id from step 1"
   pitline agent read AGENT_ID --last 1
   ```

4. **Ask again**, and wait for the reply:

   ```sh frame="none"
   pitline agent send AGENT_ID "Is the second finding still there on the main branch?" --wait
   ```

5. **Close** it:

   ```sh frame="none"
   pitline agent close AGENT_ID --wait
   ```

For a single question, one command does the first three steps and prints the reply:

```sh title="Start, wait and print the answer"
pitline launch codex --chat --prompt "Review the uncommitted changes. Report bugs only." --wait
```

You can run `pitline launch` from your own shell too. The agent then belongs to you and not to a lead. Without `--chat`, Codex and Grok open in a terminal, Claude starts as a background job, and Antigravity opens in Chat. To approve requests of a Claude background job in Pitline, [install the hooks](/docs/approvals/#approve-claude-sessions-you-started-elsewhere) first.

## Start a team yourself

- Tick **Team lead** when you choose **＋ Agent**, or choose **＋ Teamlead** on the **Teams** tab.
- To put an existing agent under another one, choose **Set parent…** in its menu.

Choose **Team** at the bottom of the sidebar for the canvas. It draws the agents, who started whom, and recent messages between them. **Open in new window** gives it its own window.

![The Team canvas: a lead with two helpers on the left, three independent agents on the right, and a line for a recent message](../../../assets/shots/team-canvas-desktop.webp)

*Sample sessions.*

## Let Pitline pick the agent

`pitline launch --task review` picks an agent for that kind of work, based on how much of each subscription is left. See what it would choose, and why:

```sh frame="none"
pitline route review
```

Without rules, it compares all your agents by remaining quota. To set your own order per task, add [routing rules](/docs/configuration/#choose-agents-by-task).

## Limits

- Helpers use your own subscriptions. Three helpers use about as much as three sessions you start by hand.
- An agent cannot start a helper with permission checks turned off. `pitline launch` refuses those options; only you can choose them, in the browser. Without the [login](/security/#who-can-open-pitline), Pitline can't tell whether you or an agent uses the page.
- The folder has to be inside one of your [launch folders](/docs/configuration/#add-project-folders).
- `agent wait` and `launch --wait` stop after 10 minutes unless you set `--timeout`. The most is 7 days. `agent wait` takes `30m` or `2h`; `launch --wait` and `agent send --wait` take milliseconds.
- A message to a busy agent is delivered into the running turn if the agent can take it, and otherwise waits in a queue.
- `agent close` works only for an agent's own helpers, and not while the helper works or waits for you. The conversation is kept.
- Helpers in the same folder can overwrite each other's edits. Give each one its own Git worktree if they change files.

Next: [keep a team for later](/docs/team-blueprints/), or [run long commands as jobs](/docs/jobs/).
