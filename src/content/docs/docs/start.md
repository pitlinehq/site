---
title: Your first session
description: "Start an agent in Pitline, read its work, answer a request, switch to its own terminal and back, then close the browser and pick up where you were."
sidebar:
  label: First session
---

This page takes you from an open Pitline to one finished small task. You need Pitline [installed](/install/) and at least one agent, such as Claude Code or Codex, installed and signed in on the same computer.

## Start an agent

1. Open [http://127.0.0.1:7337](http://127.0.0.1:7337).
2. Choose **＋ Agent** at the bottom of the sidebar.
3. Under **Agent**, pick the first entry for your agent: **Claude · JSON stream**, **Codex · JSON stream**, **Grok · ACP**, **Antigravity · ACP** or **opencode · JSON stream**. The names without a suffix open a terminal instead. **Claude Code** starts as a background job unless you choose **Terminal pane**.
4. Leave **Open with** on **JSON stream** or **ACP**. This is the conversation view, called Chat in these docs.
5. Under **Launch folder**, pick a project.
6. Choose **Start Claude**, or the same button with your agent's name.

The session opens, and a card for it appears in the sidebar.

:::note
The list shows only agents Pitline finds on this computer, and folders inside your launch folders. If yours is missing, see [My agent or project is missing](/docs/troubleshooting/#my-agent-or-project-is-missing).
:::

![Pitline in a browser: agents in the sidebar on the left, and the conversation of one Claude Code agent with its messages and tool calls on the right](../../../assets/shots/overview-desktop.webp)

*Sample sessions.*

## Give it a small task

Type into the message box at the bottom and send:

```text title="A first task"
Read this project and tell me in five lines what it does.
Then add one missing line to the README and show me the diff.
```

The agent's messages and tool calls appear as it works. To see more or less of the tool calls, change **Chat detail level** in **Settings** to **Conversation**, **Detailed** or **Debug**.

If you write again while the agent works, Claude, Codex, Grok and Antigravity get your message in the running turn. With OpenCode it waits until the turn ends. You can also interrupt the agent. [What each agent supports](/docs/agents/) has the full list.

## Answer a request

When the agent needs permission, its card says **needs you** and the number on **Inbox** goes up. Open the request in the session or in the Inbox, read the command, then choose **Approve** or **Deny**. The agent carries on from there.

Whether an agent asks at all depends on its own permission mode. An agent that is allowed to edit files without asking will not raise a request.

## Switch to the agent's own terminal and back

The header of the session has a switch with two sides: **Stream** (or **ACP**) and **TUI**. Choose **TUI** to use the agent's own terminal interface for the same conversation, for example for a command that only exists there. Choose **Stream** to go back.

Claude, Grok and Antigravity run in one view at a time, so switching moves the conversation. Codex and OpenCode can have both open.

## Close the browser and come back

Close the tab. The agent keeps working, because it runs on the computer and not in the page. Open the same address again and choose the card: you see what happened while you were away.

This works as long as the computer is on and awake. Pitline does not stop it from going to sleep. [What survives a restart](/docs/terminals/#what-survives) has the details.

## See agents you started elsewhere

Agents you run in your own terminal also appear in the sidebar, with their history. What you can do with them depends on the agent, and Claude Code needs hooks before you can approve its requests from here. See [What each agent supports](/docs/agents/#sessions-you-started-elsewhere).

Next: [answer requests from one place](/docs/approvals/), or [open Pitline on your phone](/docs/phone-access/).
