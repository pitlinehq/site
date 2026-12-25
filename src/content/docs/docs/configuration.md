---
title: Configuration
description: "Find Pitline's configuration file and change what people change most: address, login, project folders, agent list, defaults, routing and history."
---

Pitline keeps its settings in one file, `config.toml`. Many of them are also in **Settings** in the browser, which marks each one as **Applies live**, **Next launch** or **Restart required**. Settings that decide who can open Pitline can be changed only on the computer itself.

## Find the file

- Linux: `~/.config/pitline/config.toml`
- macOS: `~/Library/Application Support/pitline/config.toml`

`pitline doctor` prints the path in use. After you edit the file, restart Pitline:

```sh frame="none"
pitline install-service --yes
```

If you run `pitline run` yourself, stop it and start it again. Your terminals stay open during the restart if the [keeper](/docs/terminals/#what-survives) runs.

Two rules about the file:

- Lines without a section, such as `bind`, have to stand above the first `[section]`.
- A misspelled name stops Pitline from starting. The error names the line and the names it knows.

## Change the address and login

Use the command, which checks the address and restarts an installed service:

```sh frame="none"
pitline bind 100.101.102.103:7337 --auth token
```

It writes these two lines:

```toml title="config.toml"
bind = "100.101.102.103:7337"
local_auth = "token"
```

The default is `127.0.0.1:7337` and `off`. [Phone and other devices](/docs/phone-access/) explains the choices.

## Allow a name

Pitline answers to IP addresses and `localhost`. To open it by another name, list the name:

```toml title="config.toml"
allowed_hosts = ["my-computer", "my-computer.tailnet-name.ts.net"]
```

## Approve Claude sessions from your own terminal

```toml title="config.toml"
remote_approval = "on"
```

This also needs hooks. Follow [the steps](/docs/approvals/#approve-claude-sessions-you-started-elsewhere).

## Add project folders

The launch form shows folders inside your launch roots, and nothing can be launched outside them. The first start adds `~/code` if it exists, and otherwise your home folder. Add a block for each further place:

```toml title="config.toml"
[[launch_roots]]
id = "clients"
label = "Client work"
path = "~/clients"
max_depth = 3
include_plain = true
```

`max_depth` says how many levels down to look (2 if you leave it out). With `include_plain = false` only Git repositories are listed.

## Change the list of agents

A preset is an entry in the **Agent** list. Your own list replaces the built-in one, so repeat the ones you want to keep:

```toml title="config.toml"
[[presets]]
id = "claude"
name = "Claude Code"
cmd = "claude"

[[presets]]
id = "codex"
name = "Codex"
cmd = "codex"

[[presets]]
id = "lazygit"
name = "lazygit"
cmd = "lazygit"
```

A preset can start any terminal program. The built-in ones are `codex`, `claude`, `pi`, `grok` and `agy`. `pitline launch --list` shows what is active, with the options each accepts.

## Set launch defaults

The options an agent starts with, unless you choose others:

```toml title="config.toml"
[launch_defaults.claude_code]
model = "opus"
effort = "high"

[launch_defaults.codex]
effort = "medium"
```

The part after the dot is the agent's kind, which `pitline launch --list` prints in brackets.

## Choose agents by task

Rules for `pitline launch --task`. Pitline takes the first candidate that has enough quota left:

```toml title="config.toml"
[routing]
max_ahead_percent = 15
min_remaining_percent = 10

[[routing.tasks]]
id = "review"
description = "Review a finished change"
candidates = [
  { preset = "codex", options = { effort = "high" } },
  { preset = "claude", options = { model = "sonnet" } },
]
```

An agent is passed over if it is more than 15 percent ahead of its reset, or has less than 10 percent left. Check the result with `pitline route review`.

## Decide when messages arrive

`steer` puts a message into the running turn if the agent can take it. `wait` holds it until the turn ends:

```toml title="config.toml"
[delivery]
person = "steer"
cross_agent = "steer"
scheduled = "wait"
artifact_comment = "wait"
```

These are the defaults, for messages from you, from other agents, from schedules and from comments on artifacts.

## Keep history longer

```toml title="config.toml"
usage_retention_days = 90
agent_event_retention_days = 60
```

Both are 30 by default. Usage can be kept for 7 to 3,650 days.

## Limit memory for jobs

On Linux with systemd:

```toml title="config.toml"
[jobs]
memory_max = "16G"
memory_swap_max = "none"
```

The defaults are `40G` and `8G`.

## Allow larger artifacts

The limits for one version of an [artifact](/docs/artifacts/), with their defaults. `max_bytes` is 100 MB:

```toml title="config.toml"
[artifacts]
max_files = 2000
max_bytes = 104857600
```

## Set a model price

Used for the estimates on the [Usage](/docs/usage/) screen, in US dollars per million tokens:

```toml title="config.toml"
[usage.prices."my-model"]
input = 1.0
output = 4.0
```

## Turn on dictation and reading aloud

**Dictation and reading replies aloud** are off by default. To turn them on, set `base_url` under `[voice]` to a speech server with an OpenAI-compatible audio API, and `stt_model`, `tts_model` and `voice` to names that server knows. Then restart Pitline. See [what Pitline sends to it](/security/#what-leaves-your-machine).

## Change settings from a shell

```sh frame="none"
pitline settings list --section daemon
pitline settings get usage_retention_days
pitline settings set usage_retention_days 60
```

`set` checks the value, writes the file, keeps the old one as `config.toml.bak`, and says whether a restart is needed. `pitline settings list` without a section shows every setting.

Other pages cover [agent browsers](/docs/agent-browsers/) and [image descriptions](/docs/image-descriptions/).

Next: [troubleshooting](/docs/troubleshooting/), or the [command reference](/docs/cli/).
