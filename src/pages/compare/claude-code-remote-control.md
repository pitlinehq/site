---
layout: ../../layouts/Page.astro
title: Pitline and Claude Code Remote Control
description: "Claude Code Remote Control and agent view compared with Pitline: phone notifications, setup, agents, data path and limits, checked December 23, 2026."
checked: 2026-12-23
---

If Claude Code is your only agent, use Anthropic's Remote Control and agent view: they have phone apps, push notifications and nothing extra to install. Choose Pitline if you also run Codex, Grok, Antigravity or OpenCode, or want to reach your sessions over your own network instead of through Anthropic's servers.

Checked December 23, 2026, against Anthropic's documentation. We make Pitline.

## What each one is

- **[Remote Control](https://code.claude.com/docs/en/remote-control)** connects the Claude app or claude.ai/code to Claude Code sessions on your computer.
- **[Agent view](https://code.claude.com/docs/en/agent-view)**, opened with `claude agents`, lists your background sessions in the terminal and shows which ones need you. It is a research preview.
- **Pitline** is a program on your Mac or Linux machine with a web page for agents from several vendors. It is early software.

## Side by side

| | Remote Control and agent view | Pitline |
| --- | --- | --- |
| **Agents** | [Claude sessions](https://code.claude.com/docs/en/agents) | Claude Code, Codex, Grok, Antigravity and OpenCode; Pi in a terminal |
| **On the phone** | [Claude app for iOS and Android](https://code.claude.com/docs/en/mobile), or a browser | Browser only |
| **Push notifications** | [Yes](https://code.claude.com/docs/en/remote-control#mobile-push-notifications), when a task ends or needs you | No. Browser notifications only while a Pitline tab is open in the background |
| **Reaching it from outside** | Works anywhere, with [no open ports](https://code.claude.com/docs/en/remote-control#connection-and-security) | Needs a private network such as Tailscale |
| **To install** | Nothing besides Claude Code | Pitline on the computer |
| **Account** | [A Pro, Max, Ultra, Team or Enterprise plan](https://code.claude.com/docs/en/remote-control#requirements); no API keys, Bedrock, Google Cloud or Foundry | None for Pitline. Claude Code uses the sign-in it has |
| **Path of the session** | Through Anthropic's servers, which [store the transcript](https://code.claude.com/docs/en/remote-control#connection-and-security) while connected | From your computer to your browser. Pitline sends nothing to us |
| **Several sessions** | [Up to 32 by default](https://code.claude.com/docs/en/remote-control#start-a-remote-control-session) from one `claude remote-control` server | All agents in one list, with one Inbox |
| **Worktrees** | Automatic for [background sessions](https://code.claude.com/docs/en/agent-view#how-file-edits-are-isolated), and with `--spawn worktree` | You make them, or the agent does. For an agent in a terminal you can tick it at the start. |
| **When the terminal closes** | Remote Control [goes offline](https://code.claude.com/docs/en/remote-control#limitations). [Background sessions](https://code.claude.com/docs/en/agent-view#how-background-sessions-are-hosted) go on | Sessions started in Pitline go on |
| **The agent's own terminal** | Yes, on the computer | Yes, in the browser too |
| **Also there** | [Cloud sessions](https://code.claude.com/docs/en/claude-code-on-the-web) that run while your computer is off | Jobs, schedules, reviewable documents, and limits of several subscriptions |

In both cases your prompts and code go to Anthropic when Claude works on them, and your computer has to be awake.

## Where Remote Control is ahead

- A push notification reaches a phone in your pocket. Pitline has none; it is planned.
- It has native apps and works without a private network. For Pitline both are planned too.
- It is a small step: `/remote-control` in a session you already have.

## Where Pitline is ahead

- Requests from different vendors' agents wait in one Inbox, where you choose **Approve** or **Deny**.
- One agent can start another, also from a different vendor, and [wait for its answer](/guides/agents-that-start-agents/).
- It works with any sign-in that Claude Code itself accepts, because it runs your installed Claude Code.
- The session is not stored on a vendor's server in order to show it on your phone.

## Choose the other one if

- You use only Claude Code and have one of the plans above.
- You need to be told on your phone that an agent is waiting.
- You can't or don't want to set up a private network.
- You want work to go on in the cloud with your computer off.

## Choose Pitline if

- You run Claude Code next to other agents and want one list.
- Your plan, provider or company rules out Remote Control.
- You want a browser view on your own network, and accept that you have to look for requests yourself.
- Your agents run on Linux or a Mac. Pitline doesn't run on Windows, but you can open it from a Windows browser.

You can have both on one computer. Next: see [how Pitline works with Claude Code](/agents/claude-code/), [set up either one on your phone](/guides/approve-claude-code-from-your-phone/), or [install Pitline](/install/).
