---
title: Troubleshooting
description: "Find your symptom and fix it: Pitline does not open, an agent or project is missing, approvals do not arrive, a phone cannot connect, or a restart fails."
---

Start with this command. It checks the service, the keeper, the web page and the hooks, and prints the paths Pitline uses:

```sh frame="none"
pitline doctor
```

## The page does not open

**Cause:** Pitline does not run, or it uses another address.

**Fix:** Look at the daemon and server lines of `pitline doctor`. If the daemon does not run, start it with `pitline install-service --yes`, or with `pitline run` if you do not use the service. Then run `pitline bind` and open exactly the address it prints. After you set up phone access, `127.0.0.1` no longer works.

If the service does not start, its log says why:

```sh title="Linux"
journalctl --user -u pitline -n 50
```

```sh title="macOS"
tail -n 50 ~/Library/Logs/pitline-daemon.log
```

## Pitline does not start after I changed the configuration

**Cause:** A name in `config.toml` is misspelled, or in the wrong section.

**Fix:** Run `pitline run` in a terminal. It prints the problem, for example ``unknown field `bnd`, expected one of …``. Correct the line, stop the command, and run `pitline install-service --yes`. If you changed the setting in the browser or with `pitline settings`, the version before it is next to the file as `config.toml.bak`.

## "another pitline daemon is already running"

**Cause:** You ran `pitline run` while the service runs.

**Fix:** Nothing is wrong. Open the address from `pitline bind`.

## "Pitline does not answer to the name …"

**Cause:** You opened Pitline by a name it does not know. It refuses those, so that other websites cannot reach it through your browser.

**Fix:** Use the IP address, or add the name to [`allowed_hosts`](/docs/configuration/#allow-a-name) and restart.

## My agent or project is missing

**Cause:** The service does not find the agent's program, or the project is outside your launch folders.

**Fix for an agent:** Check that it starts in your own terminal. Then run `pitline install-service --yes` in that terminal, so the service learns where the program is. `pitline launch --list` shows the result.

**Fix for a project:** Pitline lists Git repositories up to two levels below `~/code`, or below your home folder if there is no `~/code`. Add other places as [launch folders](/docs/configuration/#add-project-folders).

## A Claude request does not appear in the Inbox

**Cause:** The session runs in a terminal or as a background job, and the hooks are missing or approvals are off. Only Claude chats in Pitline work without them.

**Fix:** Follow [Approve Claude sessions you started elsewhere](/docs/approvals/#approve-claude-sessions-you-started-elsewhere) and start a new Claude session. If the agent never asks, look at its permission mode: it may be allowed to do this without asking.

## I cannot send a message to a session

**Cause:** Pitline can read more sessions than it can control. This one is open in another terminal, or its agent does not allow it.

**Fix:** Choose **Continue in chat** if the session offers it, or write in its own terminal. [What each agent supports](/docs/agents/#sessions-you-started-elsewhere) shows which sessions take messages.

## The Codex or OpenCode session is read-only

**Cause:** The Codex conversation is open in a Codex terminal. For OpenCode, sessions started elsewhere are always read-only.

**Fix:** Close the Codex terminal and send your message in Pitline. For OpenCode, start the session in Pitline.

## My phone does not connect

See [When the phone does not connect](/docs/phone-access/#when-the-phone-does-not-connect).

## I get no notifications

**Cause:** The Pitline tab is closed, notifications are off in this browser, or you opened Pitline with `http://` and an IP address.

**Fix:** Keep a tab open and turn on **Desktop alerts when tab is hidden** in the Inbox. On another device you need [HTTPS](/docs/phone-access/#add-https).

## The terminal is too narrow

**Cause:** The device you typed on last sets the size, for example your phone.

**Fix:** Choose **Take control** in the terminal.

## My terminals are gone

**Cause:** The computer or the keeper restarted, you logged out of a Mac, or Pitline ran without a keeper.

**Fix:** The history is still there. Open the session and continue it. To keep terminals during restarts of Pitline, use `pitline install-service`, which sets up the keeper. See [What survives](/docs/terminals/#what-survives).

## Get help

Look at `pitline errors` for problems Pitline recorded. Then [contact us](/contact/) with your system, the output of `pitline --version` and `pitline doctor`, your agent's version, and the steps that failed. Remove tokens, keys and private project content first.
