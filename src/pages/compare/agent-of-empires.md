---
layout: ../../layouts/Page.astro
title: Pitline vs Agent of Empires
description: "Agent of Empires compared with Pitline: browser UI, push notifications, agents, worktrees, containers, license and limits, checked December 29, 2026."
checked: 2026-12-29
---

Both Agent of Empires and Pitline run locally on your Mac or Linux machine, work without an account, and serve a browser interface for coding agents from several vendors. Choose Agent of Empires if you want an MIT open-source tool with browser push notifications, built-in Git worktrees, container sandboxing, a repo diff viewer, or a terminal-first UI. Choose Pitline if you want a single program with no extra host program to install, structured Chat and Inbox approvals for Grok and Antigravity alongside Claude Code and Codex, one unified list across several computers, or built-in jobs, schedules, artifact reviews, and secret forms.

Checked December 29, 2026, against Agent of Empires' documentation. We make Pitline.

## What each one is

- **[Agent of Empires](https://github.com/agent-of-empires/agent-of-empires)** (AoE) is an open-source (MIT) coding-agent orchestrator with a native terminal UI (`aoe`) and a local web dashboard (`aoe serve`). It manages persistent sessions on your machine, with optional Git worktrees and container sandboxes.
- **Pitline** is a program on your Mac or Linux machine with a browser page and unified Inbox for coding agents from several vendors, plus built-in tools for teams, background jobs, schedules, reviewable artifacts, and secrets. It is early software.

## Side by side

| | Agent of Empires | Pitline |
| --- | --- | --- |
| **Agents** | Built-in [structured view](https://www.agent-of-empires.com/docs/structured-view/) (ACP) for Claude Code, Codex, OpenCode, Pi, Vibe, OMP, Kimi, Prime Agent and Gemini CLI; Grok Build and Pi via [featured plugins](https://github.com/agent-of-empires/agent-of-empires/blob/main/docs/plugins.md); Antigravity not in the structured-view table | Built-in Chat and approvals for [Claude Code, Codex, Grok, Antigravity and OpenCode](/docs/agents/); Pi in a terminal |
| **Interface & browser view** | Native terminal UI (`aoe`) and [web dashboard](https://www.agent-of-empires.com/guides/web-dashboard/) (`aoe serve`), installable as a PWA; built-in Tailscale Funnel, Tailnet HTTPS, and Cloudflare tunnel options | Browser UI on desktop and phone over a [private network](/docs/phone-access/) or your own HTTPS proxy; each agent's own [terminal](/docs/terminals/) is available inside the browser |
| **Push notifications** | [Yes](https://www.agent-of-empires.com/docs/push-notifications/), browser push (including iOS Lock Screen via PWA on a stable HTTPS URL) with inline Allow once / Deny buttons where supported | No phone push yet. Desktop browser notifications only while a Pitline tab stays open in the background |
| **Platforms & host requirements** | macOS, Linux, and Windows via WSL2; needs [one other program](https://www.agent-of-empires.com/docs/installation/) on the host (plus Node.js 22+ for Node-based structured adapters) | macOS and Linux (no Windows version; openable from a Windows browser); single program with its own keeper process |
| **Account & telemetry** | No account; optional anonymous aggregate [usage telemetry](https://www.agent-of-empires.com/docs/telemetry/), off by default and honors `DO_NOT_TRACK` | No account; no telemetry, analytics, crash reports, or update checks in the software ([security](/security/)) |
| **Worktrees, diffs & containers** | Built-in [managed Git worktrees](https://www.agent-of-empires.com/guides/worktrees/), standalone [diff view](https://www.agent-of-empires.com/guides/diff-view/) in TUI and browser, and [container sandboxing](https://www.agent-of-empires.com/guides/sandbox/) (Docker, Podman, or Apple Container) | You or your agents create worktrees (checkbox for terminal agents); diffs appear in Codex chat; containers are used for isolated [agent browsers](/docs/agent-browsers/), not agent shells |
| **Agent-to-agent & automation** | Optional local [MCP server](https://www.agent-of-empires.com/guides/mcp-control/) (off by default) to control sessions, plus [plugins](https://github.com/agent-of-empires/agent-of-empires/blob/main/docs/plugins.md) (Board, Desks, Reminders) | Built-in [teams](/docs/teams/) and [blueprints](/docs/team-blueprints/), durable [background jobs](/docs/jobs/), [schedules](/docs/schedules/), [artifact reviews](/docs/artifacts/), [inbox secret forms](/docs/secrets/), and [agent browsers](/docs/agent-browsers/) |
| **Multi-machine** | Each host runs its own dashboard; a [server switcher](https://www.agent-of-empires.com/guides/web-dashboard/) in the web UI switches between saved servers, each with its own sign-in | Pair other Mac and Linux machines as nodes to see, start, and approve their agents in one list and one Inbox ([several computers](/docs/several-computers/)) |
| **License & source** | MIT open source | Free binaries under Apache-2.0; the source code is private |

In both tools your prompts and code go to each agent's vendor when that agent runs, and your host computer has to be awake.

## Where Agent of Empires is ahead

- **Open source under MIT.** You can inspect, fork, and build the whole codebase yourself. Pitline's binaries are free under Apache-2.0, while its source code is private.
- **Browser push notifications.** It notifies a phone or desktop when an agent waits, finishes, or hits an error, with inline Allow once / Deny buttons on browsers that support them. Pitline has no phone push yet; it is planned.
- **Built-in worktrees, diffs, and container sandboxes.** Creating a session can set up a Git worktree and run the agent inside Docker, Podman, or Apple Container, with a dedicated diff viewer in both TUI and web views.
- **Terminal-first UI and Windows via WSL2.** If you live in the terminal most of the day or work on Windows with WSL2, AoE fits directly. Pitline has no Windows host version.
- **Built-in tunnel modes and broader ACP list.** `aoe serve --remote` and `--tailnet` configure HTTPS tunnels directly, and its structured view ships native adapters for tools such as Pi, Vibe, OMP, and Kimi.

## Where Pitline is ahead

- **No extra host program to install or manage.** Pitline ships as one program with its own keeper process, so there is no separate session-host tool to keep on a required version.
- **Grok and Antigravity in one Chat and Inbox alongside Claude Code and Codex.** Pitline supports structured Chat and approvals for all five without installing plugins or dropping to terminal-only mode.
- **One unified list across several computers.** Pairing secondary Mac or Linux machines puts their agents into the same sidebar, Team canvas, and Inbox instead of switching between separate per-host dashboards and sign-ins.
- **Built-in workflow plumbing for autonomous agents.** Durable [background jobs](/docs/jobs/), recurring [schedules](/docs/schedules/), reviewable [artifacts](/docs/artifacts/) with inline comments, masked [secret request forms](/docs/secrets/), and containerized [agent browsers](/docs/agent-browsers/) are part of the core product.

## Choose the other one if

- You want MIT open-source software you can read and modify.
- You need push notifications on your phone today.
- You want managed Git worktrees, container sandboxing for agent shells, or a standalone diff viewer built in.
- You prefer a terminal UI first, or run your agents on Windows under WSL2.

## Choose Pitline if

- You run Grok or Antigravity next to Claude Code and Codex and want one Chat and Inbox for all of them.
- You want a single-binary install without another host program to manage.
- You manage agents across more than one Mac or Linux machine and want them in one list.
- You want built-in jobs, schedules, artifact reviews, inbox secret forms, and agent browsers, and accept that phone push is not available yet.

You can install both on the same machine. Next: [see what each agent supports](/docs/agents/), [how to run several coding agents at once](/guides/run-several-coding-agents/), [compare more tools](/compare/), or [install Pitline](/install/).
