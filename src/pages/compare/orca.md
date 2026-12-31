---
layout: ../../layouts/Page.astro
title: Pitline vs Orca
description: "Orca compared with Pitline: desktop and phone apps, browser UI, push notifications, worktrees, remote servers, telemetry and license, checked December 31, 2026."
checked: 2026-12-31
---

Both Orca and Pitline let you run coding agents from several vendors on your own computers, chat with them or drop into a terminal, and let one agent start and coordinate other agents. Choose Orca if you want an MIT open-source desktop app (including Windows), beta iOS and Android companion apps with push notifications, built-in Git worktrees and diff reviews, SSH or bring-your-own Cloud VM workspaces, or native GitHub, Linear, Jira, and Slack bot integrations. Choose Pitline if you want a browser-first single program with nothing to install on phones or other computers (including on headless Linux servers), zero telemetry by default, approval prompts kept on by default in one Inbox, or built-in reviewable artifacts and masked Inbox secret forms.

Checked December 31, 2026, against Orca's documentation. We make Pitline.

## What each one is

- **[Orca](https://github.com/stablyai/orca)** is an open-source (MIT) desktop environment for coding agents on macOS, Windows, and Linux, with beta iOS and Android companion apps, a headless remote server (`orca serve` / `orca-ide serve`), SSH worktrees, experimental bring-your-own Cloud VM recipes, and Orca Bots.
- **Pitline** is a single program on your Mac or Linux machine that serves a browser page and unified Inbox for coding agents from several vendors, plus built-in tools for teams, background jobs, schedules, reviewable artifacts, and secrets. It is early software.

## Side by side

| | Orca | Pitline |
| --- | --- | --- |
| **Form factor & client install** | Native desktop app plus [iOS and Android companion apps](https://orca.dev/docs/mobile) (beta) and [Remote Orca Server](https://orca.dev/docs/remote-servers) (beta); desktop app can serve a paired web client, while the server-only Linux install omits browser panes, dictation, and the paired web client | Browser-first web UI served by one binary on macOS or Linux (including headless servers); nothing to install on phones, tablets, or other computers |
| **Agents** | [40+ preconfigured CLI agents](https://orca.dev/docs/agents/supported) (plus any CLI agent or custom ACP agent); [structured Chat UI](https://orca.dev/docs/agents/native-chat) for 22+ including Claude Code, Codex, Grok, Antigravity, OpenCode, Pi, Gemini CLI, Cursor, and GitHub Copilot. New launches pre-fill permission-bypass flags until changed in Settings | Built-in Chat and approvals for [Claude Code, Codex, Grok, Antigravity, and OpenCode](/docs/agents/); Pi in a terminal. Keeps each agent's own permission prompts by default and sends them to one [Inbox](/docs/approvals/) |
| **Chat & terminal** | Both [Chat UI and raw terminal](https://orca.dev/docs/agents/native-chat). Terminal-backed chats switch in place; structured chat tabs have no in-place terminal view and use `Open a copy in terminal` to start a new terminal copy | Open any session's [terminal](/docs/terminals/) in the browser (**TUI**). For Codex and OpenCode, Chat and terminal can stay open together; for Claude Code, Grok, and Antigravity, the session is in one or the other |
| **Platforms** | macOS (Apple Silicon and Intel), Windows (`.exe`, with WSL in the desktop app), and Linux (AppImage, AUR, or Linux x64/arm64 server tarball) | macOS and Linux (no Windows host version; openable from a Windows browser). Linux ARM64 builds exist but have not been tested on real ARM hardware yet |
| **Phone & push notifications** | Beta [iOS and Android apps](https://orca.dev/docs/mobile) with [push notifications](https://orca.dev/docs/notifications) (via APNs/FCM; host push can be disabled with `ORCA_MOBILE_PUSH_MODE=disabled`) | Browser only on a phone over a [private network](/docs/phone-access/). No phone push yet (planned); desktop browser alerts work only while a Pitline tab stays open in the background |
| **Remote access & account** | [Local, SSH targets, Remote Orca Servers, and experimental BYO Cloud VMs](https://orca.dev/docs/ways-to-run) (Orca does not sell managed VPS hosting). LAN or Tailscale pairing needs no account; Orca Relay (cellular / any Wi-Fi) and server-hosted Bots connectors require signing in to Orca | No Pitline account, relay, or cloud sign-in. Reach your host over Tailscale, WireGuard, or your own HTTPS proxy with a token ([phone access](/docs/phone-access/)), and pair extra Mac or Linux machines as nodes into one list and Inbox ([several computers](/docs/several-computers/)) |
| **Worktrees & code review** | Built-in parallel Git worktrees, line-level diff review with comments sent back to agents, commit and PR drafting, and GitHub/GitLab PR review on desktop and mobile | You or your agents create worktrees (checkbox for terminal agents); diffs appear inside Codex chat; no built-in standalone diff reviewer or PR panel |
| **Agent-to-agent orchestration** | [Orchestration CLI](https://orca.dev/docs/cli/orchestration) (`orca orchestration`) with Runs, Tasks, Dispatches, supervised workers across vendors and paired servers, inbox mail, and decision gates, plus Orca Bots | Built-in cross-vendor [teams](/docs/teams/), [team blueprints](/docs/team-blueprints/), and [agent CLI/MCP tools](/docs/agent-tools/) (`pitline launch`, `pitline agent send`, `pitline agent wait`) shown in the Team view |
| **Telemetry & privacy** | Packaged desktop builds send optional pseudonymous product-usage [telemetry](https://orca.dev/docs/telemetry) to PostHog Cloud (US); excludes code, prompts, responses, and repo names, and can be turned off in Settings or via `DO_NOT_TRACK=1` / `ORCA_TELEMETRY_DISABLED=1`. Accounts, Relay, and push have separate data flows | Zero telemetry, analytics, crash reports, or update checks in the software ([security](/security/)) |
| **Also there** | GitHub, Linear, and Jira issue views, Design Mode in its built-in browser, Automations and Bot Schedules & Triggers, plugins, dictation, mobile emulator, account switching and usage limits | Durable [background jobs](/docs/jobs/) under a separate keeper process, recurring [schedules](/docs/schedules/), versioned reviewable [artifacts](/docs/artifacts/) with inline comments, masked [Inbox secret forms](/docs/secrets/), containerized [agent browsers](/docs/agent-browsers/), and multi-account [usage tracking](/docs/usage/) |
| **License & source** | MIT open source | Free binaries under Apache-2.0; the source code is private |

In both tools your prompts and code go to each agent's vendor when that agent runs, and local sessions stop when the host computer sleeps.

## Where Orca is ahead

- **Native desktop apps (including Windows) and beta phone apps with push.** Orca runs natively on macOS, Windows (including WSL in the desktop app), and Linux, and pairs with beta iOS and Android apps that send push notifications when agents wait or finish. Pitline has no Windows host version, no native phone app, and no phone push yet.
- **Built-in Git worktrees, line-level diff review, and issue integrations.** You can spin up isolated worktrees per task, leave notes on changed lines for an agent to fix, review GitHub PRs or GitLab MRs from desktop or phone, and launch workspaces directly from GitHub, Linear, or Jira.
- **Broader agent catalog and SSH / BYO Cloud VM modes.** Orca preconfigures 40+ CLI agents (with structured Chat UI for 22+ and custom ACP support), runs worktrees on SSH hosts without installing the desktop app there, and supports experimental per-workspace Cloud VMs on your own cloud provider through `orca.yaml` recipes.
- **Open source under MIT, plus Bots and plugins.** You can read, fork, and build the full codebase under the MIT license, trigger Orca Bots from Slack, Linear, GitHub, or webhooks, and install community plugins. Pitline's binaries are free under Apache-2.0, while its source code is private.

## Where Pitline is ahead

- **Browser-first on every device, including headless Linux servers.** Nothing needs to be installed on your phone, tablet, or second computer beyond a browser and a private network. On a headless Linux server, Pitline serves the full browser UI out of the box, whereas Orca's server-only Linux install omits browser panes, dictation, and the paired web client.
- **Zero telemetry and no relay or account layer.** Pitline ships with no telemetry, analytics, crash reports, or update checks ([security](/security/)), and needs no vendor account or relay. Orca's packaged desktop builds collect optional pseudonymous usage telemetry sent to PostHog Cloud (US) until you opt out, and its Relay and server-hosted Bots connectors require an Orca sign-in.
- **Approval prompts stay on by default in one Inbox.** Pitline preserves each agent's permission prompts and gathers approvals, questions, plans, and secret requests in one [Inbox](/docs/approvals/). Orca pre-fills permission-bypass flags on new launches until you switch its permission default in Settings.
- **Built-in artifact reviews, masked secret forms, and keeper-backed jobs.** Agents can publish versioned [artifacts](/docs/artifacts/) for inline review, request credentials through masked [Inbox secret forms](/docs/secrets/) without exposing them in chat, and run durable [background jobs](/docs/jobs/) held by a separate keeper process across Pitline restarts. For Codex and OpenCode, you can also keep Chat and the live [terminal](/docs/terminals/) open together on the same session.

## Choose the other one if

- You want MIT open-source software you can inspect and modify.
- You need native desktop apps (especially on Windows) or phone push notifications today.
- You want built-in Git worktrees, line-level diff and PR reviews, or native GitHub, Linear, Jira, and Slack bot workflows.
- You want SSH worktrees or bring-your-own Cloud VM sandboxes alongside 40+ preconfigured CLI agents.

## Choose Pitline if

- You want one browser interface from your Mac or headless Linux server with nothing to install on phones or secondary devices.
- You want zero telemetry by default and no vendor account or relay in the path.
- You prefer approval prompts kept on by default in one unified Inbox across Claude Code, Codex, Grok, Antigravity, and OpenCode.
- You want built-in reviewable artifacts, masked Inbox secret forms, and keeper-backed jobs, and accept that Pitline has no Windows version or phone push yet.

You can install both on the same machine. Next: [see what each agent supports](/docs/agents/), [how agents start and wait for each other](/guides/agents-that-start-agents/), [how to run several coding agents at once](/guides/run-several-coding-agents/), [compare more tools](/compare/), or [install Pitline](/install/).
