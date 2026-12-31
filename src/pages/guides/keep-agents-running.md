---
layout: ../../layouts/Page.astro
title: Keep coding agents running when you leave
description: "What stops when you close the terminal, lose SSH, let the laptop sleep or restart, what each agent's background mode keeps, and how to prevent sleep."
checked: 2026-12-23
---

An agent started in a normal terminal ends with that terminal, and every agent on your computer pauses when the computer sleeps. Start it in the agent's own background mode or in Pitline to survive the first, and change the sleep settings to prevent the second.

## What stops and when

| What happens | Agent in a plain terminal | Claude Code background session | Agent in Pitline |
| --- | --- | --- | --- |
| You close the terminal or browser | [Ends with the terminal](https://code.claude.com/docs/en/agent-view#how-background-sessions-are-hosted) (Claude Code) | Keeps running | Keeps running |
| The SSH connection drops | Usually ends | Keeps running, if the system lets it ([see below](#on-a-linux-server)) | Keeps running, with the service installed |
| The computer sleeps | Pauses | [Pauses, continues on wake](https://code.claude.com/docs/en/agent-view#read-session-state) | Pauses with the computer |
| The computer restarts | Ends | [Stops; can be restarted from the saved conversation](https://code.claude.com/docs/en/agent-view#sessions-show-as-failed-after-shutdown) | Ends; the history stays |

No tool on your computer works while the computer is asleep or off. If a task must go on then, run it on a machine that stays on, or in the vendor's cloud: [Claude Code in the cloud](https://code.claude.com/docs/en/claude-code-on-the-web) or [Codex Cloud](https://learn.chatgpt.com/docs/cloud).

## Use the agent's own background mode

**Claude Code** has the most complete one. A separate process hosts the session, so no terminal has to stay open.

```sh frame="none"
claude --bg "run the tests and fix what fails"
claude agents
```

The first command starts the task and prints its short id. The second lists all background sessions. In a session that is already open, `/bg` sends it to the background. An idle session can be stopped after about an hour to free memory, and [continues when you reply](https://code.claude.com/docs/en/agent-view#the-supervisor-process).

**Codex** has a [background server](https://learn.chatgpt.com/docs/developer-commands?surface=cli) that `/daemon` manages, and `codex agents` lists its chats. OpenAI's pages don't say what happens to a running task when you close its terminal, so test it before you rely on it. `codex resume` continues a saved session. In the ChatGPT desktop app, work continues while the app is open; for remote access the computer must be [awake, online and running the app](https://learn.chatgpt.com/docs/remote-connections).

**Grok** can run [commands and subagents in the background](https://docs.grok.com/build/features/background-tasks) of an open conversation. Its Remote Control works [while Grok is running](https://docs.grok.com/build/features/remote-control) on the computer. `grok --resume` [continues the latest session](https://docs.grok.com/build/features/sessions) of a folder.

**Antigravity** can be driven from a phone or browser, and its host computer must [not be asleep](https://antigravity.google/docs/remote-control/).

For any other terminal program on a remote machine, a terminal multiplexer such as `screen` keeps it alive after you disconnect. Anthropic [suggests this](https://code.claude.com/docs/en/remote-control#limitations) for Claude Code's Remote Control over SSH as well.

## Use Pitline

Pitline's sessions belong to a service on your computer, not to a terminal window or browser tab.

1. [Install Pitline](/install/) and set up the service:

   ```sh frame="none"
   pitline install-service
   ```

2. Start agents with **＋ Agent**, or from a shell:

   ```sh frame="none"
   pitline launch codex --chat -C ~/code/acme-api --prompt "Run the tests and fix what fails."
   ```

3. Close the browser. Open Pitline again, here or on [another device you have set up](/docs/phone-access/), and the conversation is where the agent is now.

Long commands can run as jobs, which also don't depend on a terminal:

```sh frame="none"
pitline job run --name tests -- npm test
pitline job logs tests
```

**What Pitline keeps.** Agents, terminals and jobs continue when you close the browser. Terminals and jobs also continue when Pitline's main process restarts, is updated or crashes; we tested the restart and a forced kill. A Claude or OpenCode chat in the middle of an answer is cut off by that; its conversation is kept, and you send a message to continue. So update Pitline when no chat is in the middle of an answer.

**What it does not keep.** A computer restart ends terminals and running agents and interrupts jobs. The history stays, and you can continue a conversation where the agent supports it. Pitline does not keep the computer awake. The full table is in [Terminals and what survives](/docs/terminals/).

Run `pitline doctor` to check: the `keeper` line must say it is running. The keeper is the process that holds your terminals and jobs through a restart of Pitline.

## Keep a Mac awake

From [Apple's guide to sleep settings](https://support.apple.com/guide/mac-help/set-sleep-and-wake-settings-mchle41a6ccd/mac):

- **MacBook:** Apple menu > **System Settings** > **Battery** > **Options**. Turn on **Prevent automatic sleeping on power adapter when the display is off**. As the name says, it works on the power adapter.
- **Desktop Mac:** the setting is called **Prevent automatic sleeping when the display is off**.

The display can still turn off. Some options are missing on some Macs.

**Closed lid:** Apple describes working with the lid closed when an [external display and accessories such as a keyboard and mouse](https://support.apple.com/guide/macbook-pro/connect-an-external-display-apd8cdd74f57/mac) are connected, and says to [connect power](https://support.apple.com/en-us/102501). Without them, leave the lid open.

## Keep a Linux computer awake

**For one task,** hold a lock with [`systemd-inhibit`](https://www.freedesktop.org/software/systemd/man/latest/systemd-inhibit.html). It blocks sleep while the command runs:

```sh frame="none"
systemd-inhibit --what=idle:sleep --why="Agents are working" sleep 4h
```

This keeps the computer awake for four hours. Press `Ctrl+C` to end it early. `systemd-inhibit --list` shows all active locks.

**For a closed lid,** change what the lid does. The default is [`suspend`](https://www.freedesktop.org/software/systemd/man/latest/logind.conf.html).

1. Create `/etc/systemd/logind.conf.d/60-lid.conf` as root:

   ```ini
   [Login]
   HandleLidSwitch=ignore
   ```

2. Restart the computer to apply it.

A desktop such as GNOME or KDE may handle the lid and idle time itself, and then [this file may have no effect](https://www.freedesktop.org/software/systemd/man/latest/logind.conf.html). Change it in the desktop's power settings in that case. Don't put a running laptop with a closed lid in a bag: it gets hot.

## On a Linux server

Two system settings decide whether background programs survive when you log out:

- [`KillUserProcesses`](https://www.freedesktop.org/software/systemd/man/latest/logind.conf.html) in `logind.conf`. If it is `yes`, programs from your login session end when you log out. systemd's own default is `yes`, and your distribution may have changed it.
- [Lingering](https://www.freedesktop.org/software/systemd/man/latest/loginctl.html), which lets your user services start at boot and run without a login:

  ```sh frame="none"
  loginctl enable-linger
  ```

`pitline install-service` tries to turn on lingering for you. If the system refuses, it prints the command to run.

## A setup that works overnight

1. Connect power, and turn off automatic sleep as above.
2. Start the agent in the background or in Pitline.
3. Add [permission rules](/guides/approve-claude-code-from-your-phone/#have-fewer-questions-first) for the commands it needs. An agent that waits for an answer all night is running, but not working.
4. Restart for system updates before you start, not after.

Next: [run coding agents on a Linux server or VPS](/guides/run-agents-on-a-vps/), [approve requests from your phone](/guides/approve-claude-code-from-your-phone/), or [run several agents at once](/guides/run-several-coding-agents/).
