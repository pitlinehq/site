---
title: Terminals and what survives
description: "Open shells in the browser, arrange them in workspaces, tabs and panes, and see what keeps running when you close the page, update or reboot."
sidebar:
  label: Terminals
---

A Pitline terminal is a real shell on your computer that you use from the browser. It keeps running when you close the page. Use it for a shell next to your agents, or for a tool that has no Chat, such as Pi.

## Open a terminal

1. Choose **＋ Workspace** at the bottom of the sidebar.
2. Pick a folder and choose **Create Workspace**.

Or from any shell on the computer:

```sh title="Start a terminal that shows up in the browser"
pitline new -t "web server" -C ~/code/my-app -- npm run dev
```

It prints the id of the new pane, and the terminal appears under **Terminals**.

## Arrange workspaces, tabs and panes

A workspace belongs to a folder. It holds tabs, and a tab holds one or more panes. Open the **⋯** menu of a workspace for **New tab**, **New pane**, **Launch agent…**, **Archive workspace** and **Close workspace**.

When you start an agent in a terminal, for example by typing `claude`, its card moves to **Agents**. When the agent exits, the shell goes back to **Terminals**.

The device you type on decides the size of the terminal. If your phone made it narrow, choose **Take control** on the computer. To watch without changing anything, use the watch button in the pane's header.

## Read a terminal from a script

```sh frame="none"
pitline ls
```

This lists the panes with their ids. Use an id to read the screen, or the last lines of the output:

```sh title="Replace PANE_ID with an id from pitline ls"
pitline pane read PANE_ID --lines 50
```

Pitline keeps up to 50 MB of output per terminal on disk.

## What survives

| What happens | Terminals, agents and [jobs](/docs/jobs/) |
| --- | --- |
| You close the browser or change device | Keep running |
| Pitline restarts, is updated or crashes | Terminals, with the agents in them, and jobs keep running. A Claude or OpenCode chat in the middle of an answer is cut off; send a message to continue. |
| The keeper restarts | End. With the service on Linux, this happens at once. |
| You log out of the computer | On a Mac, end. On Linux, keep running if [linger](/install/) is on. |
| The computer reboots or shuts down | End |
| The computer sleeps | Do not run until it wakes |

The **keeper** is a small second process that holds your terminals and jobs, so that Pitline itself can restart. `pitline install-service` sets up both. An update leaves the keeper running, so you don't need to restart it. If you start Pitline with `pitline run` and no keeper, terminals end when it stops. `pitline doctor` tells you whether the keeper runs.

A chat that was cut off keeps its conversation but does not go on by itself. A request it was waiting on is lost, so answer open requests before you restart Pitline. If Pitline restarts before a message to Claude has arrived, the chat marks it as not sure and offers **Send again** and **Dismiss**. Pitline never sends it again by itself. Codex, Grok and Antigravity chats keep running, and so do Claude background jobs. We tested what happens to chats and Claude background jobs on Linux, with test programs in place of the real agents, and not yet on a Mac.

After a reboot the terminals are gone, but the history stays and you can continue a conversation where the agent supports it. [Schedules](/docs/schedules/) start again by themselves, on a Mac once you log in.

To let agents work through the night, turn off sleep in your system settings. Pitline does not keep the computer awake.

Next: [run long commands as background jobs](/docs/jobs/), or read [what each agent supports](/docs/agents/).
