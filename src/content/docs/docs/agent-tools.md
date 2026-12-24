---
title: Tools for your agents
description: "Install the Pitline skill and MCP server so your agents can start helpers, run jobs, share artifacts and ask you questions, then try a first prompt."
sidebar:
  label: Skill and MCP server
---

Your agents can use Pitline themselves: start helpers, run jobs, set schedules, hand you files and ask you questions. For that they need to know the commands. Install the skill, the MCP server, or both.

## Install the skill

The skill is a Markdown file that teaches an agent the `pitline` commands.

```sh frame="none"
pitline skill install
```

It writes the file for every supported agent and prints where. For one agent, add `claude`, `agents` (Codex, Pi and OpenCode), `agy` or `grok`. A file that Pitline did not write is left alone. Agents read the skill at their next launch.

## Install the MCP server

The MCP server offers the same as ten tools. Use it when your agent works better with tools than with shell commands.

```sh frame="none"
pitline mcp install claude
```

Use `codex`, `grok`, `agy` or `all` for the others. Your other MCP servers stay as they are. Start a new session afterwards.

| Tool | What an agent can do with it |
| --- | --- |
| `pitline_inspect` | List agents, read conversations and terminals, see usage, jobs and schedules. Changes nothing. |
| `pitline_send` | Send a message to another agent or a question to you. |
| `pitline_launch` | Start another agent with a task. |
| `pitline_job` | Run a command in the background. |
| `pitline_schedule` | Set a time for a command, a message or a new agent. |
| `pitline_artifact` | Hand you a file for review and read your comments. |
| `pitline_secret` | Ask you for a key, without seeing it in the chat. |
| `pitline_browser` | Use its own Chrome, if you [turned that on](/docs/agent-browsers/). |
| `pitline_vision` | Have images described. They are [sent to OpenAI](/docs/image-descriptions/). |
| `pitline_settings` | Read or change Pitline settings, if you allowed it. |

## Try it

Start a new session in Pitline and paste:

```text title="A first prompt"
Use Pitline to list the agents that run on this computer
and tell me what each one is working on. Then ask me,
through the Pitline Inbox, which one I want a summary
of.
```

The question arrives in your [Inbox](/docs/approvals/). Answer it there and the agent continues.

## What agents may not do

- Start an agent with its permission checks turned off.
- Launch in a folder outside your [launch folders](/docs/configuration/#add-project-folders).
- Close or change agents that belong to someone else.
- Change settings, unless you gave that agent access.
- Save roles, export teams or start team blueprints.

These rules prevent mistakes. An agent that runs shell commands without asking has the same rights as your user, so choose its permission mode with care.

## Check or remove

```sh frame="none"
pitline skill status
pitline mcp status
pitline skill uninstall
pitline mcp uninstall claude
```

Next: [teams and helpers](/docs/teams/), or the [command reference](/docs/cli/).
