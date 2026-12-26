---
title: Update or remove Pitline
description: "Update Pitline and see what keeps running, copy its history, go back to an earlier version, or remove the services, hooks, program, settings and history completely."
sidebar:
  label: Update and remove
---

Pitline does not update itself and does not tell you about new versions. Look at the [release page](https://github.com/pitlinehq/releases/releases) from time to time. If you use the service, terminals and jobs keep running during an update. A Claude or OpenCode chat in the middle of an answer is cut off.

## Copy the history first

To keep your own copy of the database, make it before you run the installer. The new program may change the database before it copies it.

```sh frame="none"
pitline db vacuum-into ~/pitline-backup.sqlite
```

v0.1.0-rc.1 does not have this command. Pitline still saves its own copy during the update, as described below.

The copy contains your conversations and is not encrypted. Keep it in a private place.

Before an update that changes the database, Pitline also saves a copy itself, in `~/.local/share/pitline/backups` on Linux or `~/Library/Application Support/pitline/backups` on macOS. It keeps the last two.

## Update

1. Read the notes of the new version on the [release page](https://github.com/pitlinehq/releases/releases).
2. Let Claude and OpenCode chats finish their answers, and check that no agent waits for you:

   ```sh frame="none"
   pitline approvals
   ```

   v0.1.0-rc.1 does not have this command either.

3. Run the [installer](/install/) again. If you chose your own folder with `PITLINE_INSTALL_DIR`, set it again, or you get a second copy in `~/.local/bin`.

   If you installed by hand on Linux, unpack the new archive and move its `pitline` over the old one with `mv`. `cp` fails while Pitline runs. On a Mac, use the installer.

4. Restart and check:

   ```sh frame="none"
   pitline install-service --yes
   pitline doctor
   ```

The restart leaves the [keeper](/docs/terminals/#what-survives) alone, and with it your terminals and jobs. Reload the page in your browser. If a chat was cut off, send it a message to continue. We have not tested updating the service on a Mac yet.

If you installed [the skill](/docs/agent-tools/), run `pitline skill install` again so your agents learn new commands.

### Coming from v0.1.0-rc.1

The release candidate is in another folder, `~/.cargo/bin`. The installer does not delete it, because Rust's own tools use that folder too. After you run the installer:

1. Open a new terminal, then restart and check as in step 4. The services now start the new program.
2. On a Mac, log out and in. The keeper uses the old program until then. Logging out ends open terminals.
3. Remove the old program:

   ```sh frame="none"
   rm ~/.cargo/bin/pitline
   ```

`pitline doctor` names an old copy that is still there.

### Update a joined computer from 0.1.0

Version 0.1.1 closes a security weakness between joined computers. We recommend this update to everyone who [joins other computers](/docs/several-computers/).

1. Update the main computer first.
2. Before you update the joined one, type `/exit` in the Claude agents running there. Don't archive them.
3. Run the [installer](/install/) on the joined computer and restart Pitline there:

   ```sh frame="none"
   pitline node install-service --yes
   ```

4. Start a new Claude there from Pitline in the same folder, type `/resume` and pick the conversation. It keeps its card and history.

If you archived an agent, restore it in Pitline first. If an agent was still running during the update, it goes on working, but Pitline can't reach it. End its old program on that computer, then do step 4.

We have tried this with Claude Code only, not with other agents.

## Go back to an earlier version

First close the terminals you opened after the update. The earlier version does not know them: they would keep running, but no list would show them any more.

To go back to v0.1.0-rc.1, first run `rm ~/.local/bin/pitline`. That version installs into another folder, and otherwise the newer program starts again. After step 1, open a new terminal.

1. Run the installer of that version. Put its number in place of `VERSION`:

   ```sh frame="none"
   curl --proto '=https' --tlsv1.2 -LsSf https://github.com/pitlinehq/releases/releases/download/vVERSION/pitline-installer.sh | sh
   ```

2. Restart Pitline:

   ```sh frame="none"
   pitline install-service --yes
   ```

Step 2 reports success even if the earlier version then fails. Look at its log:

```sh title="Linux"
journalctl --user -u pitline -n 50
```

```sh title="macOS"
tail -n 50 ~/Library/Logs/pitline-daemon.log
```

If it says `database is from a newer pitline`, the update changed the database, and the earlier version cannot use it. In that case, put back the copy that Pitline saved before the update. On Linux:

1. Stop Pitline and list the copies. Each name ends with the time of its update, in UTC:

   ```sh frame="none"
   systemctl --user stop pitline
   ls ~/.local/share/pitline/backups
   ```

2. Put the name of the copy in place of `COPY`. The newer database moves to the folder `newer`. If you have gone back before, rename the old `newer` first:

   ```sh frame="none"
   cd ~/.local/share/pitline && ls backups/COPY && mkdir -m 700 newer && mv pitline.db* newer/ && cp backups/COPY pitline.db
   ```

3. Start Pitline again:

   ```sh frame="none"
   pitline install-service --yes
   ```

What Pitline recorded after the update is not in the copy. It stays in `newer`.

We have tried this on Linux with the service and open terminals, and not on a Mac.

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
- **macOS:** both in `~/Library/Application Support/pitline`, and the logs `pitline-daemon.log` and `pitline-keeper.log` in `~/Library/Logs`

The installer also leaves these on both systems:

- `env`, `env.fish` and `pitline-receipt.json` in `~/.config/pitline`
- `~/.config/fish/conf.d/pitline.env.fish`
- a line in shell startup files such as `~/.profile`, `~/.bashrc` or `~/.zshrc` that loads `~/.config/pitline/env`. It does nothing once that file is gone.

On Linux, linger stays on if it was turned on for Pitline. It lets your services run while you are logged out. If no other service of yours needs it, turn it off with `loginctl disable-linger`.

If something made you remove Pitline, [we would like to know](/contact/).
