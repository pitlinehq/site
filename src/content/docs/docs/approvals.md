---
title: Approvals and questions
description: "Answer waiting agents from one Inbox, approve Claude Code sessions you started elsewhere, and check for waiting requests from a script."
---

The **Inbox** collects what waits for you: approvals, plans, questions, requests for secrets, and prompts in a terminal. Chats you start in Pitline appear there with no setup. Claude Code in a terminal or as a background job needs [hooks](#approve-claude-sessions-you-started-elsewhere), even if you started it in Pitline.

## Answer a request

1. Open **Inbox**. Each entry shows the agent, its project and branch, and what it wants.
2. Choose the entry to see the exact command or file.
3. Choose a button:

| Button | What it does |
| --- | --- |
| **Approve** | Allows this one request. |
| **Allow always**, **Allow for this session** | Allows this and later requests of the same kind. Shown only when the agent offers it. |
| **Deny** | Refuses it. You can add a note first, which the agent reads. |
| **Answer in terminal** | Lets go of the prompt without answering, so you can answer in the agent's own terminal. |
| **Open agent** | Opens the session, so you can read what led to the request. |

![The Inbox with four open requests. One is open and shows the exact Bash command, a field for a note, and the buttons Approve, Deny and Answer in terminal](../../../assets/shots/inbox-desktop.webp)

*Sample sessions.*

When Claude suggests a rule for commands of the same kind, such as `Bash(ls:*)`, there is one more button that approves the request and saves that rule.

A question has the agent's choices and usually a field for your own words. Pick or write an answer and choose **Submit answers**. A request for a secret has a masked field; see [Secrets for agents](/docs/secrets/).

Which requests appear is up to the agent. Pitline shows what the agent would have asked you, so anything it approves by itself in its current permission mode does not wait.

## Approve Claude sessions you started elsewhere

This makes Claude Code sessions in your own terminal send their permission prompts to the Inbox. Claude terminals and background jobs that you start in Pitline need it too; a Claude chat does not. It is off by default.

1. Install the hooks. This adds Pitline's entries to `~/.claude/settings.json` and leaves your own settings alone.

   ```sh frame="none"
   pitline integration install claude
   ```

2. Open your [configuration file](/docs/configuration/#find-the-file) and add this line at the top, above any `[section]`:

   ```toml title="config.toml"
   remote_approval = "on"
   ```

3. Restart Pitline:

   ```sh frame="none"
   pitline install-service --yes
   ```

4. Start a new Claude session. Sessions that were already open do not have the hooks.

Check the hooks with `pitline integration status claude`. It should say `installed`.

If a Claude session in a terminal starts subagents, their requests appear only in that terminal, not in the Inbox. On a [joined computer](/docs/several-computers/) they appear in Pitline first, for up to 10 minutes, and then in the terminal.

For Claude on a joined computer, see [its steps and limits](/docs/several-computers/#answer-claudes-terminals-there-from-the-inbox).

Codex and Grok have hooks too, but theirs only report what the agent does. You cannot approve those sessions from Pitline.

## If nobody answers

The card shows how much time is left.

- **A Claude session in a terminal** waits 10 minutes. Then Claude asks in its own terminal, as it would without Pitline.
- **A Claude background job** has no terminal to fall back to. The request waits up to 7 days, or until you choose **Answer in terminal**.
- **A chat you started in Pitline** waits in Pitline for your answer.

You can also answer in Claude's own terminal. If you choose Yes there, the request stays in the Inbox until that command has finished.

## Get a notification

In the **Inbox**, open **Notification preferences** and turn on **Desktop alerts when tab is hidden**. Your browser asks for permission once. You can add a sound there too. You are told about approvals, questions and messages that need a reply.

Know the limits before you rely on it:

- The Pitline tab has to be open in the background. A closed tab gets nothing.
- Browsers allow notifications only on `localhost` or HTTPS. A phone that opens `http://` and an IP address will not get them.
- The setting belongs to one browser. Turn it on in each one you use.

Push notifications that work without an open tab are planned.

## Check for waiting requests in a script

`pitline approvals` lists what is waiting and says so in its exit code: `0` for nothing, `1` for something, `2` when Pitline cannot be reached. This is useful before you restart or deploy something agents depend on.

```sh title="check-agents.sh"
pitline approvals > /dev/null
case $? in
  0) echo "nothing waits" ;;
  1) echo "an agent waits for you" ;;
  2) echo "Pitline is not running" ;;
esac
```

It counts requests that block an agent. Add `--all` to include questions the agent did not stop for, and `--json` for a script that needs the details.

Next: [answer from your phone](/docs/phone-access/), or see [what each agent supports](/docs/agents/).
