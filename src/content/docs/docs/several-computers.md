---
title: Agents on several computers
description: "Show and start the agents of your other Mac and Linux computers in one Pitline, over a private network. The steps, the checks and the limits."
sidebar:
  label: Several computers
---

One Pitline can show and start agents on your other Mac and Linux computers. The one whose page you open in the browser is the main computer; the others are joined to it. To open Pitline from another device, you don't need this: see [phone and other devices](/docs/phone-access/).

This is new, and you set it up in a terminal. We have tested it between Linux computers, and only briefly on a Mac: one with Apple silicon as the joined computer, with Claude Code.

You need Pitline [installed](/install/) on both computers and a private network between them, such as [Tailscale](https://tailscale.com/download). On the computer you want to join, install only the program: do not run `pitline install-service` there.

Join only computers that you trust as much as the main one. By default, a joined computer can read and message your other agents, start agents on the main computer and ask you questions. `--trust` on `pitline node pair` sets how much it may do: the default is `trusted-remote`, and `sandboxed-container` allows less.

## Prepare the main computer

1. Find its private address. With Tailscale, run `tailscale ip -4`. On another private network, run `ip -4 addr` on Linux or look in the network settings on a Mac.
2. Add an address for joined computers to the [configuration file](/docs/configuration/#find-the-file), with your own address and a free port. If a firewall runs on this computer, allow the port there:

   ```toml title="config.toml on the main computer"
   [master]
   node_bind = "100.101.102.103:7447"
   ```

3. Restart Pitline. The address works only after that:

   ```sh frame="none"
   pitline install-service --yes
   ```

4. Create a login for the other computer. On Linux, do this in an ordinary terminal window, not in one inside Pitline:

   ```sh frame="none"
   pitline node pair --label laptop
   ```

It prints a token, shown only once, and the command for the other computer.

## Join the other computer

Copy the `pitline node install-service` command that `pair` printed and run it on the other computer. Add `--launch-root` with the folder in which agents may start. The folder must exist. It then looks like this:

```sh frame="none"
pitline node install-service --master 'ws://100.101.102.103:7447/node/v1/connect' --node-id NODE_ID --allow-insecure-ws --token-stdin --launch-root ~/code
```

Paste the token at `Secret value:`. It stays hidden. You should see `Installed:` with two files, and then `connected: yes`.

On Linux, it may also print `Warning: could not enable linger`. Then run the `sudo loginctl enable-linger` command that it names. Without it, the service stops when you log out there and does not start after a reboot.

Pitline now runs there as a background service. It connects again by itself after a reboot, after a restart of the main computer's Pitline and after a lost network.

`--allow-insecure-ws` is there because Pitline does not encrypt this connection itself. Tailscale does. On another private network it is not encrypted, so use only one you trust, and never a public address.

To start an agent there, choose **＋ Agent** on the main computer. Under **Machine**, pick the other computer instead of **This Machine**.

## Start an agent there from a terminal

You, or another agent, can also do it with a command. `-C` is needed: the full path of a folder on that computer, inside one of its `--launch-root` folders.

```sh title="Replace NAME and the folder"
pitline launch claude --node NAME -C /home/you/code/project
```

`pitline launch --list` shows the computers.

## Change the folders

To change the folders in which agents may start, run this on the joined computer. You do not have to pair again. The folders you give replace the earlier ones:

```sh frame="none"
pitline node install-service --launch-root ~/code
```

## Answer Claude's terminals there from the Inbox

A Claude chat that you start there from Pitline asks in the Inbox without any setup. Claude in a terminal or in a background job there does so only after these steps:

1. On the main computer, open the [configuration file](/docs/configuration/#find-the-file) and add this line at the top, above any `[section]`. The setting of the main computer counts for the joined ones too:

   ```toml title="config.toml on the main computer"
   remote_approval = "on"
   ```

2. Restart Pitline on the main computer:

   ```sh frame="none"
   pitline install-service --yes
   ```

3. On the joined computer, install the hooks. This adds Pitline's entries to `~/.claude/settings.json` there and leaves your own settings alone:

   ```sh frame="none"
   pitline integration install claude
   ```

4. Start a new Claude terminal there from the main computer, or a new background job on that computer. Those that were already running do not have the hooks.

A request of a background job there waits for your answer for up to seven days, also through a lost connection.

## Check the connection

On the main computer:

```sh frame="none"
pitline node ls
```

The list shows each computer and its status. One that stops answering becomes `reconnecting` after about 30 seconds and `offline` a minute later. On the joined computer, `pitline node service-status` shows the same from its side, with the reason if it is not connected. It can take more than a minute to notice a lost network.

## Disconnect

On the joined computer, remove the service. Its settings and token stay:

```sh frame="none"
pitline node uninstall-service
```

This can stop the agents that Pitline runs there. If there are any, the command says so and asks first.

To shut the computer out for good, run this on the main computer:

```sh title="Replace NODE_ID"
pitline node revoke NODE_ID
```

## When it does not connect

| You see | Do this |
| --- | --- |
| `Nothing was paired` | The message says what is wrong with `node_bind` or the address. Change it, restart Pitline and pair again. |
| `launch root … is not a folder` | Nothing was saved. Create the folder and run the command again. |
| `the input is not a node token` | The token was not copied completely. |
| `master rejected node authentication (HTTP 401)` | The id or the token is wrong, or the login was revoked. Pair again and run the new command. |
| `Connection refused` | Check the address, the port and that you restarted Pitline after adding `node_bind`. The joined computer keeps trying. |
| `They cannot work together` | The two Pitline versions are too far apart. The message names the computer to update. It then connects by itself. |
| `this computer already runs the main Pitline service` | A computer is either the main one or a joined one. The message names the command to run first. |

## Limits

**When the connection or the service stops**

- If the connection drops, for example because the joined computer sleeps, messages that already wait for its agents are kept and delivered when it is back. If the agent changed its conversation meanwhile, for example with `/clear`, such a message can arrive in the old one.
- A new message to a computer that is offline is refused at once, and the sender is told why.
- Terminals on a joined computer survive a restart of Pitline there. This starts with version 0.1.1. The update from 0.1.0 still cuts them off, so follow [its steps](/docs/update-and-remove/#update-a-joined-computer-from-010).

**Agents on a joined computer**

- Start Claude through Pitline. If you start it by hand in a shell there, it shows up as a card but can't get messages yet.
- An agent there can't close the agents it started. Close them on the page.
- A chat you archive there keeps running if it was busy or the computer was offline.
- Grok and Antigravity can be shown as idle while they work.
- Agents start only in the folders you gave with `--launch-root`.
- The **Agent** list for a joined computer also shows agents that are not installed there.
- [Agent browsers](/docs/agent-browsers/) work only on the main computer.
- A joined computer may use a [secret](/docs/secrets/) only if you allow it for that secret.

**Requests**

- With remote approval off, which is the default, a permission prompt in a Claude terminal or background job on a joined computer isn't listed in the Inbox. Answer it on that computer, or [turn remote approval on](#answer-claudes-terminals-there-from-the-inbox).
- Claude's own multiple-choice questions and plan approvals in a terminal there are answered in that terminal.

If something does not work, [tell us](/contact/) what you tried.

Next: [phone and other devices](/docs/phone-access/), or see [every node command](/docs/cli/#several-computers).
