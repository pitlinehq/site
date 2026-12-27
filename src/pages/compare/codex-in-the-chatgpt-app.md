---
layout: ../../layouts/Page.astro
title: Pitline and Codex in the ChatGPT app
description: "Controlling Codex from the ChatGPT phone app compared with Pitline: setup, supported computers, notifications, agents and limits, checked December 23, 2026."
checked: 2026-12-23
---

If you use Codex on a Mac or Windows PC and already have the ChatGPT desktop app, use OpenAI's own phone access: it pairs with a QR code, notifies you and needs no private network. Choose Pitline if your agents run on Linux, if you start Codex from the command line without the desktop app, or if you also run Claude Code or others.

Checked December 23, 2026, against OpenAI's documentation. We make Pitline.

## What each one is

- **[Codex on mobile](https://learn.chatgpt.com/docs/mobile)** is part of the ChatGPT app. It controls Codex on a connected computer, or runs tasks in OpenAI's cloud.
- **Pitline** is a program on your Mac or Linux machine with a web page for agents from several vendors. It is early software.

## Side by side

| | Codex in the ChatGPT app | Pitline |
| --- | --- | --- |
| **Agents** | Codex and ChatGPT | Codex, Claude Code, Grok, Antigravity and OpenCode; Pi in a terminal |
| **On the phone** | [ChatGPT app for iOS and Android](https://learn.chatgpt.com/docs/remote-connections) | Browser only |
| **Notifications** | [Yes](https://learn.chatgpt.com/docs/remote-connections), when a task ends or needs you | No push. Browser notifications only while a Pitline tab is open in the background |
| **Computer to connect** | [Mac or Windows](https://learn.chatgpt.com/docs/remote-connections) with the ChatGPT desktop app. Another machine can be used [through SSH](https://learn.chatgpt.com/docs/remote-connections#connect-to-an-ssh-host) from that app | Mac or Linux |
| **Setup** | [In the desktop app; not from the Codex CLI](https://learn.chatgpt.com/docs/remote-connections), then scan a QR code | Install, then connect a private network such as Tailscale |
| **Reaching it from outside** | Through [OpenAI's relay](https://learn.chatgpt.com/docs/remote-connections) | Over your private network |
| **Account** | The same ChatGPT account on both devices; a workspace admin may have to allow it | None for Pitline. Codex uses the sign-in it has |
| **From the phone** | [Start, steer and approve; see diffs, tests and screenshots](https://learn.chatgpt.com/docs/remote-connections) | Start, steer and approve; see changes, and use the terminal |
| **Worktrees** | [Built into the app](https://learn.chatgpt.com/docs/environments/git-worktrees) | You make them, or the agent does. For an agent in a terminal you can tick it at the start. |
| **Computer asleep** | Stops. The app has a [setting to keep it awake](https://learn.chatgpt.com/docs/remote-connections) | Stops. Pitline has no such setting |
| **Without your computer** | [Codex Cloud](https://learn.chatgpt.com/docs/cloud) | No |

The ChatGPT desktop app itself is [available for Linux as a preview](https://learn.chatgpt.com/docs/linux/linux-app). OpenAI's page on phone access names only macOS and Windows as computers to connect.

The Codex CLI also has a [`codex remote-control`](https://learn.chatgpt.com/docs/developer-commands?surface=cli) command. OpenAI describes it as something its managed clients and SSH connections use.

## Where the ChatGPT app is ahead

- It notifies your phone. Pitline has no push; it is planned.
- It is a native app and works without a private network. For Pitline both are planned.
- It can control Codex on a Windows computer. Pitline can't: its agents run on macOS or Linux.
- It can keep the computer awake, move a chat between computers, and run tasks in the cloud.

## Where Pitline is ahead

- It runs on Linux, also on a server without a screen.
- Requests from Codex, Claude Code and others wait in one Inbox, where you choose **Approve** or **Deny**.
- One agent can start another from a different vendor, for example [Claude Code asking Codex for a review](/guides/claude-code-and-codex-together/).
- Your phone connects straight to your computer. No vendor's relay is between them.

A Codex session you run in your own terminal can be read in Pitline, but not approved there. Start it in Pitline with `Codex · JSON stream` to answer its requests.

## Choose the other one if

- Codex is your only agent and your computer is a Mac or Windows PC.
- You want notifications on your phone.
- You don't want to set up a private network.
- You also want to use Codex in the cloud.

## Choose Pitline if

- Your agents run on Linux.
- You use agents from more than one vendor.
- You work with the command line and don't want the desktop app.
- You accept that you have to look for requests yourself.

Next: see [how Pitline works with Codex](/agents/codex/), [reach Pitline from your phone](/guides/agents-over-tailscale/), [install Pitline](/install/), or [compare more tools](/compare/).
