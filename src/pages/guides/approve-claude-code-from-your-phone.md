---
layout: ../../layouts/Page.astro
title: Approve Claude Code from your phone
description: "Four ways to answer Claude Code permission requests away from your desk: Remote Control, fewer questions, SSH and Pitline, with steps and a table to choose."
checked: 2026-12-23
---

If you only use Claude Code and have a Claude subscription, use Anthropic's Remote Control: it has a phone app and push notifications, and needs no network setup. Use Pitline if you also run other agents or don't want your session to pass through a vendor's relay, and SSH if you want no extra tool at all.

| | Remote Control | SSH from the phone | Pitline |
| --- | --- | --- | --- |
| **Fits** | Claude Code only | Any terminal agent | Claude Code, Codex and others in one Inbox |
| **On the phone** | Claude app or browser | An SSH app | Browser |
| **Push notifications** | [Yes](https://code.claude.com/docs/en/remote-control#mobile-push-notifications) | No | No |
| **Private network needed** | No | Usually | Yes, for example Tailscale |
| **Account** | [Claude Pro, Max, Ultra, Team or Enterprise; no API keys](https://code.claude.com/docs/en/remote-control#requirements) | None extra | None for Pitline |
| **Session passes through** | [Anthropic's servers, which store the transcript](https://code.claude.com/docs/en/remote-control#connection-and-security) | Your connection only | Your private network |

In every case Claude's own requests to its model still go to your model provider, and your computer must be awake.

## Have fewer questions first

The easiest request to answer is the one that never comes. Two settings remove most of them.

**Check the permission mode.** With Claude Code 2.1.283 or later, terminal sessions [start in auto mode](https://code.claude.com/docs/en/permission-modes#which-mode-a-session-starts-in): a classifier checks actions instead of asking you. In Manual mode Claude [asks before most edits, commands and network access](https://code.claude.com/docs/en/permission-modes). `Shift+Tab` switches modes.

**Allow the commands you always allow.** Add [permission rules](https://code.claude.com/docs/en/permissions#manage-permissions) with `/permissions`, or in `.claude/settings.json`:

```json
{
  "permissions": {
    "allow": [
      "Bash(npm run *)",
      "Bash(git commit *)"
    ],
    "deny": [
      "Bash(git push *)"
    ]
  }
}
```

This is Anthropic's own example. npm scripts and commits run without a question, and commands that begin with `git push` are refused. A push written another way, such as `git -C . push`, [is not matched](https://code.claude.com/docs/en/permissions). Deny rules win over allow rules.

Don't turn off all checks to avoid questions. Anthropic says to use `bypassPermissions` [only in isolated environments such as containers or virtual machines](https://code.claude.com/docs/en/permissions#permission-modes).

## Use Remote Control

1. Update Claude Code, run `claude`, and sign in with `/login` through claude.ai.
2. In the session you want to follow, type:

   ```text
   /remote-control
   ```

   Accept the one-time question. Run the command again to see the address and a QR code.

3. Install the Claude app on your phone and sign in with the same account. Scan the QR code, or open the **Code** tab and pick the session.
4. For push notifications, run `/config` in Claude Code and turn on **Push when actions required**.

To start new sessions from the phone, run `claude remote-control` in the project folder and leave it running. It serves [up to 32 sessions by default](https://code.claude.com/docs/en/remote-control#start-a-remote-control-session).

Know the limits. The `claude` process must keep running, and [closing the terminal takes the session offline](https://code.claude.com/docs/en/remote-control#limitations). On Team and Enterprise plans an owner has to turn Remote Control on. It is not available through Amazon Bedrock, Google Cloud or Microsoft Foundry.

## Use SSH

1. Make the computer reachable over SSH. On a Mac, turn on [Remote Login](https://support.apple.com/guide/mac-help/allow-a-remote-computer-to-access-your-mac-mchlp1066/mac). To reach it from outside your home, put both devices on a private network such as Tailscale and don't open a port on your router.
2. On the computer, start Claude in the background, so the session doesn't depend on a terminal:

   ```sh frame="none"
   claude --bg "run the tests and fix what fails"
   ```

3. On the phone, connect with an SSH app and open the list:

   ```sh frame="none"
   claude agents
   ```

4. Select the session that needs input and press `Enter` to open it. Answer the prompt there. From the preview panel you can answer questions, but [not permission prompts](https://code.claude.com/docs/en/agent-view#peek-and-reply).

This works with any agent that runs in a terminal. The price is a full terminal on a small screen, and nothing tells you that a question is waiting.

## Use Pitline

Pitline is a program on your Mac or Linux machine with a web page for your agents. It works without an account.

1. [Install Pitline](/install/) on the computer that runs Claude Code.
2. Connect the phone over Tailscale and turn on the login token. The [Tailscale guide](/guides/agents-over-tailscale/) has every step.
3. On the computer or the phone, choose **＋ Agent**, then `Claude · JSON stream`, pick the folder and start it.
4. When Claude asks for permission, open the **Inbox** on the phone. The card shows the command, folder and branch. Choose **Approve** or **Deny**.

**For Claude sessions you start in your own terminal**, turn on the hook once:

1. Install it:

   ```sh frame="none"
   pitline integration install claude
   ```

2. Put this at the top of Pitline's [configuration file](/docs/configuration/#find-the-file):

   ```toml
   remote_approval = "on"
   ```

3. Restart Pitline with `pitline install-service --yes`, then start a new Claude session.

Such a request waits in the Inbox for 10 minutes. After that Claude asks in its own terminal. Choose **Answer in terminal** to send it there right away.

Know the limits. There is no push notification: with the page closed, nothing reaches your phone, so you have to look. The phone needs the private network. Pitline is early software; native apps, push and access without a private network are planned.

## Choose one

- **Remote Control** if Claude Code is your only agent and a push notification matters.
- **Permission rules** in every case. They help with all three ways.
- **SSH** if you already have it set up and answer rarely.
- **Pitline** if Codex, Grok or Antigravity also wait for you, or if your account or company rules out Remote Control.

There is a longer comparison: [Pitline and Claude Code Remote Control](/compare/claude-code-remote-control/). Next: [keep your agents running](/guides/keep-agents-running/).
