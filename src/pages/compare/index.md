---
layout: ../../layouts/Page.astro
title: Tools to manage several coding agents
description: "Vendor tools, Claude Squad, Happy, Conductor, Nimbalyst, Emdash, Paradev, CloudCLI and Pitline in one table: agents, systems, phone access and license."
checked: 2026-12-23
---

If all your agents come from one vendor, use that vendor's own tool first: it is there already and needs no other program. If you mix vendors, choose by where you want to work: a desktop app, a terminal, your phone, or a browser page from your own machine.

Checked December 23, 2026, on each project's own pages. We make Pitline, so read its row with that in mind. The order inside each table is not a ranking. "Not stated" means that we did not find it on those pages.

## Tools from the vendors

| Tool | Agents | How you see several | From the phone |
| --- | --- | --- | --- |
| **Claude Code** | Claude | [Agent view](https://code.claude.com/docs/en/agent-view) in the terminal (research preview), or the [desktop app](https://code.claude.com/docs/en/desktop) | [Remote Control](https://code.claude.com/docs/en/remote-control) in the Claude app, with push |
| **Codex** | Codex | [`codex agents`](https://learn.chatgpt.com/docs/developer-commands?surface=cli) or the [ChatGPT desktop app](https://learn.chatgpt.com/docs/app) | [ChatGPT app](https://learn.chatgpt.com/docs/remote-connections), with notifications; connects to Mac and Windows |
| **Grok** | Grok | [Dashboard](https://docs.grok.com/build/features/dashboard) in the terminal | [Remote Control](https://docs.grok.com/build/features/remote-control) in the Grok Build app |
| **Antigravity** | Antigravity | Its app and [CLI](https://antigravity.google/docs/cli/agent-view/) | [Antigravity app](https://antigravity.google/product/antigravity-mobile/) for Android and iOS, with alerts |

## Tools for agents from several vendors

| Tool | Kind | Agents it names | Runs on | From the phone | License |
| --- | --- | --- | --- | --- | --- |
| **[Claude Squad](https://github.com/smtg-ai/claude-squad)** | Terminal app; a worktree per session | Claude Code, Codex, Gemini, Aider | Your computer; needs [two other programs](https://github.com/smtg-ai/claude-squad#prerequisites) | Not stated | AGPL-3.0 |
| **[Happy](https://happy.engineering/welcome/)** | Desktop and phone app | [Claude, Codex, Grok, Gemini, ACP agents](https://happy.engineering/how-it-works/) | [macOS, Windows, Linux](https://happy.engineering/desktop-app/) | [iOS and Android](https://happy.engineering/mobile-app/), through an encrypted relay | MIT |
| **[Conductor](https://www.conductor.build/)** | Desktop app; a workspace per agent; cloud option | Claude Code, Codex, Cursor, OpenCode, Muse Code, Antigravity | [macOS](https://www.conductor.build/docs/installation), or its cloud | [iOS](https://www.conductor.build/) | Not stated |
| **[Nimbalyst](https://nimbalyst.com/)** | Desktop app with editors | Claude Code, Codex and others | macOS, Windows, Linux | [iOS](https://nimbalyst.com/docs/mobile/mobile-app), with push | MIT |
| **[Emdash Classic](https://github.com/generalaction/emdash)** | Desktop app; a worktree per agent; SSH | [34 command-line agents](https://emdash.com/docs), including Claude Code and Codex | macOS, Windows, Linux | Not stated | Apache-2.0 |
| **[Paradev](https://github.com/paradevai/paradev)**, formerly Superset | Desktop app; a worktree per task; cloud option | Claude Code, Codex, OpenCode, Gemini, Cursor and others | [macOS; Linux is experimental](https://docs.paradev.com/faq) | [iOS and Android, with the Pro plan](https://docs.paradev.com/mobile) | MIT |
| **[CloudCLI](https://github.com/siteboon/claudecodeui)** | Web page from your computer; cloud option | Claude Code, Cursor CLI, Codex | Anywhere with Node.js 22 | Browser | AGPL-3.0 |
| **[Pitline](/)** | Web page from your computer | Claude Code, Codex, Grok, Antigravity, OpenCode; Pi in a terminal | macOS, Linux | Browser, over a private network; no push | Free binaries under Apache-2.0; the source is private |

## No longer developed by their makers

- **Vibe Kanban.** Its company [is shutting down](https://www.vibekanban.com/blog/shutdown). The project goes on as open source, maintained by its community.
- **Crystal.** Its page says it was [deprecated in February 2026](https://github.com/stravu/crystal) and replaced by Nimbalyst.

## Choose by what matters to you

- **A phone that tells you when an agent waits:** Claude Code, Codex or Antigravity with their own apps, or Nimbalyst for a mix on an iPhone. Not Pitline.
- **One native app for desktop and phone, with several vendors:** Happy or Paradev.
- **Worktrees made for you, and changes reviewed in the app:** Conductor, Emdash or Paradev.
- **Everything in one terminal:** Claude Squad, or a vendor's own list.
- **Open source:** Claude Squad, Happy, Nimbalyst, Emdash, Paradev or CloudCLI. Not Pitline.
- **Agents on a Windows computer:** Happy, Nimbalyst or Emdash. Not Pitline.
- **Work that goes on with your computer off:** a vendor's cloud, Conductor or Paradev.

## Choose Pitline if

- You want one browser page, served from your own Mac or Linux machine, with nothing to install on the other devices except a private network.
- You want one Inbox for the requests of several vendors' agents, and [each agent's real terminal](/docs/terminals/) next to the conversation.
- You want agents to [start and wait for each other](/guides/agents-that-start-agents/) across vendors.
- An early program is fine for you.

Pitline has no native app, push notifications, public source code or Windows version today.

## Read more

- [Pitline and Claude Code Remote Control](/compare/claude-code-remote-control/)
- [Pitline and Codex in the ChatGPT app](/compare/codex-in-the-chatgpt-app/)
- [How to run several coding agents at once](/guides/run-several-coding-agents/), with or without any of these

Something wrong or out of date? [Tell us](/contact/), and we will check it against the project's page and correct it.
