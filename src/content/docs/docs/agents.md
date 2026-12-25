---
title: What each agent supports
description: "What you can do in Pitline with Claude Code, Codex, Grok, Antigravity, OpenCode and Pi, for sessions you start there and sessions you started elsewhere."
sidebar:
  label: Supported agents
---

Sessions you start in Pitline can be read, answered and controlled from the browser. Sessions you started in your own terminal show their history, and how much more you can do depends on the agent. You install and sign in to each agent yourself; Pitline uses that installation and that account.

## Sessions you start in Pitline

In Chat you can read, send messages, interrupt the agent and approve or deny its requests with Claude Code, Codex, Grok, Antigravity and OpenCode. Pi has no Chat.

Steering sends text only. Send an image as a normal message, when the agent is not working.

What else works depends on the agent. For anything missing, use its own terminal: choose **TUI** in the session, or start the entry without a suffix. For Claude Code, also choose **Terminal pane**.

### Claude Code

Entry in the **Agent** list: **Claude · JSON stream**. Needs Claude Code 2.0.0 or newer.

- **Also in Chat:** steer while it works, answer its questions, approve or reject plans, attach images, change model and effort, fork the conversation.
- **Terminal:** the conversation is open in Chat or in the terminal, not in both.
- **Outside Chat:** to approve requests of a Claude terminal or background job, [install the hooks](/docs/approvals/#approve-claude-sessions-you-started-elsewhere), even if you started it in Pitline.

### Codex

Entry: **Codex · JSON stream**.

- **Also in Chat:** steer while it works, answer its questions, see its plans, attach images, change model and effort, fork the conversation.
- **Terminal:** Chat and the terminal can both be open.

### Grok

Entry: **Grok · ACP**.

- **Also in Chat:** steer while it works, see its plans, change model and effort.
- **Not in Chat:** its questions, images, forks.
- **Terminal:** Chat or the terminal, not both.

### Antigravity

Entry: **Antigravity · ACP**.

- **Also in Chat:** steer while it works, see its plans, change model and effort. You approve one request at a time.
- **Questions:** answer with a normal message; there are no buttons for the choices.
- **Not in Chat:** images, forks.
- **Terminal:** Chat or the terminal, not both.

### OpenCode

Entry: **opencode · JSON stream**.

- **In Chat:** you can approve one request, or all of the same kind.
- **Not in Chat:** steering, its questions, plans, images, another model, forks.
- **Terminal:** Chat and the terminal can both be open.

### Pi

Pi runs in a terminal only. Choose **＋ Agent**, then **Pi**. To see on its card whether it is working or idle, install the extension and start a new Pi session:

```sh frame="none"
pitline integration install pi
```

It prints where it wrote the extension. Pi picks it up on the next launch or after `/reload`.

"Its questions" means the agent's built-in question prompt. Any agent that has [the Pitline skill](/docs/agent-tools/) can also ask you through the Inbox with `pitline agent ask`.

## Sessions you started elsewhere

These are sessions you started in your own terminal on the same computer.

| Agent | What you get in Pitline |
| --- | --- |
| Claude Code | Live history. **Continue in chat** moves the conversation into Pitline and closes its terminal. Running background jobs take messages, with Claude Code 2.1.302 or newer. Approvals and plan review work after you [install the hooks](/docs/approvals/#approve-claude-sessions-you-started-elsewhere). |
| Codex | History, tool calls, plans and diffs. You can continue a saved, idle conversation by sending a message. One that is open in a Codex terminal is read-only. |
| Grok | Live history. **Continue in chat** takes the conversation over. If a Grok terminal has it open, that terminal closes and an answer in progress stops. |
| Antigravity | History, tool calls and usage. **Continue in chat** takes it over in the same way. |
| OpenCode | Read-only, and only sessions on the OpenCode server Pitline uses, at `127.0.0.1:4196`. |
| Pi | Not shown. |

If you start any of these agents inside a [Pitline terminal](/docs/terminals/), you can also type into that terminal from the message box.

## Hand a conversation to another agent

Open the menu of a card and choose **Switch agent…** to continue the same work with a different agent, for example when a limit is reached. Pitline shows what it will pass on before you confirm.

What you pass on goes to the new agent's provider: a summary, or the newest messages word for word. If you choose a summary, OpenAI may write it, through your Codex login. Choose **None** to pass on nothing.

## Limits worth knowing

- Requests from Codex and Grok sessions you started elsewhere cannot be approved from Pitline.
- Prompts raised by Claude's own teammates have to be answered in Claude's terminal.

More about each one: [Claude Code](/agents/claude-code/), [Codex](/agents/codex/), [Grok](/agents/grok/), [Antigravity](/agents/antigravity/) and [OpenCode](/agents/opencode/).
