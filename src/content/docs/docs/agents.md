---
title: Supported agents
description: "Compare Claude Code, Codex, Grok, OpenCode and Antigravity in Pitline: views and Chat controls for sessions started in Pitline or elsewhere."
---

Every integration below offers **Chat**. **Terminal**, which gives you access to the agent’s own TUI, is available when the session runs in a Pitline terminal; sessions started elsewhere open in Chat. Chat input and approval controls depend on how the session was started; view availability and permission to control a session are separate.

| Agent | Views | Chat controls when started by Pitline | Chat controls when started elsewhere |
| --- | --- | --- | --- |
| [Claude Code](/agents/claude-code/) | Chat + agent TUI in Terminal | Messages, interruption and supported approvals. | Conversation history and lifecycle monitoring; optional hook-based tool approvals. Terminal is available when it runs in a Pitline terminal. |
| [Codex](/agents/codex/) | Chat + agent TUI in Terminal | Messages, steering, interruption and approvals. | Chat is history-only for a standalone TUI. A TUI connected to Pitline’s shared app-server can share Chat control. Terminal is available when it runs in a Pitline terminal. |
| [Grok](/agents/grok/) | Chat + agent TUI in Terminal | Messages, steering, interruption and approvals while Pitline owns the session. | Active-session discovery and read-only Chat history. Terminal is available when it runs in a Pitline terminal. |
| OpenCode | Chat + agent TUI in Terminal | Messages, interruption and permission responses. | Read-only Chat history for sessions exposed by the connected server; external sessions appear while active there. Terminal is available when it runs in a Pitline terminal. |
| [Antigravity](/agents/antigravity/) | Chat by default. TUI when run in a terminal. | Messages, steering, interruption, approvals, plans and usage. Pitline starts it as a chat session with no terminal. You can hand the conversation to Antigravity’s own TUI in a terminal and back, one at a time. | Conversations started with the Antigravity CLI elsewhere show their history, tool activity and usage in Chat, read-only. **Continue in chat** takes one over for messages and approvals; if an Antigravity terminal is running it, that terminal closes first. |

Agent software and provider credentials are installed separately. Supported actions depend on the installed agent’s protocol and session ownership.
