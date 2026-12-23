---
title: Update or remove Pitline
description: "Update Pitline and see what keeps running, make a copy of its history, or remove the services, hooks, program, settings and history completely."
sidebar:
  label: Update and remove
---

Pitline does not update itself and does not tell you about new versions. Look at the [release page](https://github.com/pitlinehq/releases/releases) from time to time. If you use the service, terminals and jobs keep running during an update. A Claude or OpenCode chat in the middle of an answer is cut off.

## Update

1. Read the notes of the new version on the [release page](https://github.com/pitlinehq/releases/releases).
2. Let Claude and OpenCode chats finish their answers, and check that no agent waits for you:

   ```sh frame="none"
   pitline approvals
   ```

3. Run the [installer](/install/) again, or replace the program with the one from the new archive.
4. Restart and check:

   ```sh frame="none"
   pitline install-service --yes
   pitline doctor
   ```

The restart leaves the [keeper](/docs/terminals/#what-survives) alone, and with it your terminals and jobs. Reload the page in your browser. If a chat was cut off, send it a message to continue.

If you installed [the skill](/docs/agent-tools/), run `pitline skill install` again so your agents learn new commands.

## Copy the history first

To keep a copy of the database, for example before an update:

```sh frame="none"
pitline db vacuum-into ~/pitline-backup.sqlite
```

The copy contains your conversations and is not encrypted. Keep it in a private place.

## Remove Pitline

Follow this order. The hooks run the `pitline` program, so they fail once it is deleted.

1. Remove the hooks, and the extensions, plugins and status lines that Pitline added to your agents:

   ```sh frame="none"
   pitline integration uninstall all
   ```

   Your own hooks and settings stay. If you installed hooks with `--project`, run the command with `--project` in that folder too.

2. Remove the skill and the MCP server, if you installed them:

   ```sh frame="none"
   pitline skill uninstall
   pitline mcp uninstall
   ```

3. Stop and remove the services. This ends every terminal, agent and job that runs in Pitline:

   ```sh frame="none"
   pitline uninstall-service
   ```

4. Delete the program. `command -v pitline` shows where it is.

Your settings and history are still there, so you can install Pitline again and go on.

## Delete settings and history

This cannot be undone. Your agents' own history is not touched, because they keep it in their own folders.

- **Linux:** settings in `~/.config/pitline`, history in `~/.local/share/pitline`
- **macOS:** both in `~/Library/Application Support/pitline`

The installer also leaves these on both systems:

- `env`, `env.fish` and `pitline-receipt.json` in `~/.config/pitline`
- `~/.config/fish/conf.d/pitline.env.fish`
- a line in shell startup files such as `~/.profile`, `~/.bashrc` or `~/.zshrc` that loads `~/.config/pitline/env`. It does nothing once that file is gone.

On Linux, linger stays on if it was turned on for Pitline. It lets your services run while you are logged out. If no other service of yours needs it, turn it off with `loginctl disable-linger`.

If something made you remove Pitline, [we would like to know](/contact/).
