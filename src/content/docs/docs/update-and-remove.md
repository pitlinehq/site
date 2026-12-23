---
title: Update or remove Pitline
description: "Update Pitline without ending your sessions, make a copy of its history, or remove the services, hooks, program, settings and history completely."
sidebar:
  label: Update and remove
---

Pitline does not update itself and does not tell you about new versions. Look at the [release page](https://github.com/pitlinehq/releases/releases) from time to time. Terminals and jobs keep running during an update if you use the service.

## Update

1. Read the notes of the new version on the [release page](https://github.com/pitlinehq/releases/releases).
2. Check that no agent waits for you:

   ```sh frame="none"
   pitline approvals
   ```

3. Run the [installer](/install/) again, or replace the program with the one from the new archive.
4. Restart and check:

   ```sh frame="none"
   pitline install-service --yes
   pitline doctor
   ```

The restart leaves the [keeper](/docs/terminals/#what-survives) alone, and with it your terminals and jobs. Reload the page in your browser.

If you installed [the skill](/docs/agent-tools/), run `pitline skill install` again so your agents learn new commands.

## Copy the history first

To keep a copy of the database, for example before an update:

```sh frame="none"
pitline db vacuum-into ~/pitline-backup.sqlite
```

The copy contains your conversations and is not encrypted. Keep it in a private place.

## Remove Pitline

1. Remove the skill and the MCP server, if you installed them:

   ```sh frame="none"
   pitline skill uninstall
   pitline mcp uninstall
   ```

2. Remove the hooks by hand, if you installed them. Delete the entries whose command contains `pitline hook`, or the whole file where it belongs to Pitline:

   - **Claude Code**: entries in `~/.claude/settings.json`
   - **Codex**: entries in `~/.codex/hooks.json`
   - **Antigravity**: entries in `~/.gemini/config/hooks.json`
   - **Grok**: the file `~/.grok/hooks/pitline.json`
   - **Pi**: the file `~/.pi/agent/extensions/pitline-pi-hooks.ts`
   - **OpenCode**: the file `~/.config/opencode/plugins/pitline.ts`

3. Stop and remove the services. This ends every terminal, agent and job that runs in Pitline:

   ```sh frame="none"
   pitline uninstall-service
   ```

4. Delete the program. The installer puts it at `~/.cargo/bin/pitline`, unless you chose another folder. `command -v pitline` shows where it is.

Your settings and history are still there, so you can install Pitline again and go on.

## Delete settings and history

This cannot be undone. Your agents' own history is not touched, because they keep it in their own folders.

- **Linux:** settings in `~/.config/pitline`, history in `~/.local/share/pitline`
- **macOS:** both in `~/Library/Application Support/pitline`

The installer also leaves a small file, `~/.config/pitline/pitline-receipt.json`, on both systems.

If something made you remove Pitline, [we would like to know](/contact/).
