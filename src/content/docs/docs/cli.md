---
title: Command reference
description: "Every pitline command with its options, grouped by task: agents, approvals, terminals, jobs, schedules, artifacts, secrets, access and settings."
sidebar:
  label: Command reference
tableOfContents:
  maxHeadingLevel: 2
---

This is the text of `pitline --help` for version 0.1.1, grouped by task. Add `--help` to any command to read the same in your terminal.

These options mean the same everywhere:

- `-h`, `--help`: print help. `pitline --version` prints the version.
- `--json`: print the result as JSON, on the commands that list it in their help.
- `--allow-root`: run as root. Pitline refuses that by default.

Some commands work only inside an agent's session, because they act for that agent. Others are only for you, and Pitline refuses them to agents. Without the [login](/security/#who-can-open-pitline), Pitline can't tell whether you or an agent uses the page.

## Agents

Explained in [Teams and helpers](/docs/teams/).

### pitline agents

List agents, as the Agents list shows them (archived and dismissed ones only with --all); `*` marks the agent this command runs in

```sh frame="none"
pitline agents [OPTIONS]
```

- `--experiment [<ID>]`: Only agents with a current experiment id, optionally matching ID exactly
- `--all`: Include archived and dismissed agents
- `--live`: Running agents, sleeping workers, and reachable managed Codex threads

### pitline launch

Start a configured agent preset (`--list` shows the presets and their options). Claude Code starts as a background job and Antigravity (`agy`) starts as a pane-less ACP chat session (both print their session id; add --foreground to open a pane, which is what every other preset opens, without changing focus). With --prompt or --prompt-file the agent starts on that task, introduced as coming from the agent that ran this command, and the session id is printed once it registers

```sh frame="none"
pitline launch [OPTIONS] [PRESET]
```

- `[PRESET]`: Preset id, as `--list` prints it
- `--task <TASK>`: Route this kind of work to a preset by quota pace (see `pitline route`)
- `--list`: List the configured presets and the options each accepts, and the joined computers `--node` can name (with --json only the presets)
- `--node <COMPUTER>`: Computer to launch on: a joined computer's id or label (see `--list`), or `main` for the main computer. A hostname works only if no label matches, and never for a sandboxed computer. Default: the computer this command runs on. Another computer needs -C and starts a chat session (add --foreground for a pane, without a prompt). Not with --task, --secret, --tab, --beside, or a role or soul
- `-C, --cwd <CWD>`: Folder to launch in (must be inside a configured launch root; default: the folder this command runs in, unless the preset sets one). With --node for another computer: required, an absolute path on that computer
- `-t, --title <TITLE>`: Pane title. Keeps agent-launched Codex and Grok in a pane. Claude and Antigravity (`agy`) need --foreground for a pane title
- `--name <NAME>`: Name for the agent's conversation, where the preset supports it
- `--option <KEY=VALUE>`: A launch option, `key=value`; repeatable. Validated by the agent integration; `--list` shows what each preset accepts
- `--secret <VAR=NAME>`: Bind a stored secret to an environment variable, repeatable
- `--beside`: Open it as a new pane of the tab this command runs in (needs process evidence, see `pitline whoami`). Needs --foreground for Claude Code and Antigravity (`agy`)
- `--tab <TAB>`: Open it as a new pane of this tab. Needs --foreground for Claude Code and Antigravity (`agy`)
- `--foreground`: Open a terminal pane for Claude Code, Antigravity (`agy`), and chat-eligible presets launched by an agent, such as Codex and Grok
- `--chat`: Start a pane-less chat session. This is the default for `agy` and for bare `codex` and `grok` launched by an agent without pane arguments or terminal-only options. `claude` defaults to a background job
- `--soul <SOUL>`: Standing instructions, as text.
- `--soul-file <SOUL_FILE>`: Read the standing instructions from this file.
- `--soul-from <SOUL_FROM>`: Copy the standing instructions from this agent.
- `--role <ROLE>`: Start from this role.
- `--lifecycle <LIFECYCLE>`: worker (default) or permanent. [possible values: worker, permanent]
- `--permanent`: Same as `--lifecycle permanent`.
- `--slug <SLUG>`: A short id, used for file names.
- `--locked`: Stop other agents from changing its profile. Only you can set it.
- `--team-lead`: Mark the launched agent as a team lead
- `--prompt <PROMPT>`: The agent's first task, as its starting prompt; `-` reads it from stdin. Not for presets whose agent takes no starting prompt
- `--prompt-file <PATH>`: Read the first task from this file (at most 1 MiB)
- `--confirmation-id <QUESTION>`: Attach the person's Pitline Ask answer for the same scope, including refusals
- `--wait`: With a task: wait for the agent to settle and print its final reply. Idle only counts when the agent has no running one-shot jobs of its own. Done, failed, stopped, and blocked with an open approval/input prompt end the wait. Transient blocked states keep waiting. Exits 1 on failure or timeout. See --timeout
- `--timeout <MS>`: With --wait: give up after this many milliseconds (default 600000; 0 = no limit, though the daemon still stops at 7 days)

### pitline agent

Inspect, talk to or wait for one agent

Subcommands: [`soul`](#pitline-agent-soul), [`apply-soul`](#pitline-agent-apply-soul), [`lifecycle`](#pitline-agent-lifecycle), [`lock`](#pitline-agent-lock), [`unlock`](#pitline-agent-unlock), [`update`](#pitline-agent-update), [`show`](#pitline-agent-show), [`read`](#pitline-agent-read), [`send`](#pitline-agent-send), [`ask`](#pitline-agent-ask), [`ask-show`](#pitline-agent-ask-show), [`ask-cancel`](#pitline-agent-ask-cancel), [`command`](#pitline-agent-command), [`sent`](#pitline-agent-sent), [`cancel`](#pitline-agent-cancel), [`parent`](#pitline-agent-parent), [`team-lead`](#pitline-agent-team-lead), [`close`](#pitline-agent-close), [`compact`](#pitline-agent-compact), [`switch`](#pitline-agent-switch), [`wait`](#pitline-agent-wait).

### pitline agent soul

Inspect or change an agent's soul

```sh frame="none"
pitline agent soul [OPTIONS] <AGENT>
```

- `--set <SET>`: The new soul, as text.
- `--file <FILE>`: Read the soul from this file.
- `--from-agent <FROM_AGENT>`: Copy the soul from this agent.
- `--from-role <FROM_ROLE>`: Copy the soul from this role.
- `--clear`: Remove the soul.
- `--apply`: Deliver the change to the running agent now.
- `--wait`: Wait for the result.

### pitline agent apply-soul

Deliver a changed soul to the running agent.

```sh frame="none"
pitline agent apply-soul [OPTIONS] <AGENT>
```

- `--wait`: Wait for the result.

### pitline agent lifecycle

Make an agent permanent, or a worker again.

```sh frame="none"
pitline agent lifecycle [OPTIONS] <AGENT> <LIFECYCLE>
```

- `<LIFECYCLE>`: [possible values: worker, permanent]
- `--slug <SLUG>`: A short id, used for file names.

### pitline agent lock

Stop other agents from changing this agent’s profile.

```sh frame="none"
pitline agent lock [OPTIONS] <AGENT>
```

### pitline agent unlock

Let its parent agent change this agent’s profile again.

```sh frame="none"
pitline agent unlock [OPTIONS] <AGENT>
```

### pitline agent update

Change a direct child's unlocked profile

```sh frame="none"
pitline agent update [OPTIONS] <CHILD>
```

- `--soul <SOUL>`: Standing instructions, as text.
- `--file <FILE>`: Read the soul from this file.
- `--from-agent <FROM_AGENT>`: Copy the soul from this agent.
- `--from-role <FROM_ROLE>`: Copy the soul from this role.
- `--clear`: Remove the soul.
- `--lifecycle <LIFECYCLE>`: worker (default) or permanent. [possible values: worker, permanent]
- `--slug <SLUG>`: A short id, used for file names.
- `--apply`: Deliver the change to the running agent now.
- `--wait`: Wait for the result.

### pitline agent show

Show one agent and what can be done with it. The id is a session id, an agent id or a unique prefix of either; a conversation `/clear` replaced is followed to its successor

```sh frame="none"
pitline agent show [OPTIONS] <ID>
```

### pitline agent read

Print an agent's last user and assistant messages, oldest first, with one line per tool call between them. Works without a pane

```sh frame="none"
pitline agent read [OPTIONS] <ID>
```

- `--last <LAST>`: How many messages [default: 10]
- `--exact`: Read this exact session without following /clear or agent switch successions

### pitline agent send

Send one message to an agent through its message lane (what the Chat composer uses); with --terminal, type it into the agent's terminal instead. A lane the agent does not offer is an error, never swapped for the other. Prints the command id; sending the same --command-id again never delivers twice. Refuses your own session. When the agent cannot take the message yet (it waits on a person's answer, is restarting, or is not ready), the message is queued, delivered in order when it can be, and the command prints `queued` and exits 0; `pitline agent sent` and `agent command` show where it stands, and Pitline tells you if it fails or waits too long. --no-queue refuses instead. From a joined computer --wait and --reply-to do not work

```sh frame="none"
pitline agent send [OPTIONS] <ID> <TEXT>
```

- `<TEXT>`: The message; `-` reads it from stdin
- `--reply-to <REPLY_TO>`: Answer this exact open Pitline question with the message text
- `--confirmation-id <QUESTION>`: Attach the person's Pitline Ask answer for the same scope, including refusals
- `--terminal`: Type into the bound terminal and press Enter, instead of the message lane
- `--command-id <COMMAND_ID>`: Idempotency key, to retry a send safely (default: a fresh id). If the outcome is unknown, send the same text to the same agent again with the id you were given
- `--no-queue`: Refuse (exit 1) when the agent cannot take the message now, instead of queueing it
- `--notify-after <DURATION>`: Tell the sender if the message is still queued after this long, e.g. 90s, 30m, 2h (default 30m; 0 = never). The message stays queued; this only sends the notice
- `--wait`: After delivery, wait for the turn this message starts to end (the agent leaves idle, then is idle, blocked, done or stopped). Exits 1 on timeout, printing the last status. See --timeout
- `--timeout <MS>`: With --wait: give up after this many milliseconds (default 600000; 0 = no limit, though the daemon still stops at 7 days)
- `--urgency <LEVEL>`: Urgency level when sending to `root` (fyi, normal, needs-reply)

### pitline agent ask

Ask the person an interactive structured question in Pitline Inbox. Defaults to async mode (returns immediately and delivers the person's answer back on your message lane); pass `--wait` to wait inline with automatic fallback to async on timeout or disconnect

```sh frame="none"
pitline agent ask [OPTIONS] [QUESTION]
```

- `[QUESTION]`: Single question prompt (mutually exclusive with --questions-json)
- `--header <TEXT>`: Short category header chip (single-question mode)
- `--description <TEXT>`: Extra context shown beneath the prompt (single-question mode)
- `--option <SPEC>`: Repeatable choice (`Label` or `Label::Description`)
- `--recommended <LABEL>`: Mark a matching `--option` label as recommended (visual badge only)
- `--multi`: Allow selecting multiple options
- `--no-free-text`: Disable the free-text "Other" input box
- `--questions-json <JSON_OR_DASH>`: Full structured JSON array of 1..=6 questions (`-` reads stdin)
- `--wait`: Wait inline for the person's answer (default: async)
- `--no-wait`: Return immediately and receive the answer asynchronously (default)
- `--timeout <SECS>`: Wait timeout in seconds when --wait is set (default 300; 0 = up to 7d)
- `--cancel-on-timeout`: On timeout with --wait, expire/cancel the question instead of detaching to async
- `--supersedes <SUPERSEDES>`: Replace this open question of the same asking session
- `--idempotency-key <ID>`: Caller idempotency key to prevent duplicate Inbox cards on retries. If the outcome is unknown, ask the same question again with the key you were given [aliases: --question-id]

### pitline agent ask-show

Inspect the stored question and answer before acting on a handoff

```sh frame="none"
pitline agent ask-show [OPTIONS] <QUESTION_ID>
```

### pitline agent ask-cancel

Retract a pending cross-agent Inbox question you asked

```sh frame="none"
pitline agent ask-cancel [OPTIONS] <QUESTION_ID>
```

- `<QUESTION_ID>`: Question ULID returned by `pitline agent ask`

### pitline agent command

Where one sent message stands: queued (and why), delivered, failed or refused (with the code), or outcome unknown

```sh frame="none"
pitline agent command [OPTIONS] <ID>
```

- `<ID>`: The command id `agent send` printed
- `--to <AGENT>`: Narrow to one agent, when the id was used for several

### pitline agent sent

The messages you sent, newest first, with where each stands. Needs pitline to know which agent you are (run it inside an agent session)

```sh frame="none"
pitline agent sent [OPTIONS]
```

- `--to <AGENT>`: Only messages to this agent
- `--pending`: Only messages not yet delivered (queued or being delivered)
- `--limit <N>`: Show at most this many (default 50)

### pitline agent cancel

Withdraw a message that is still queued. Refused once it is delivered, failed, or being delivered

```sh frame="none"
pitline agent cancel [OPTIONS] <ID>
```

- `<ID>`: The command id `agent send` printed
- `--to <AGENT>`: Narrow to one agent, when the id was used for several

### pitline agent parent

Assign an agent to a parent by hand, so it nests under it in the UI and `agents --json` names it as `launched_by`. Setting a parent replaces whatever parent the child had, including the agent that launched it (`pitline launch`), and that launcher is not kept. `--clear` removes the parent the child has, so it then has none. Refused for yourself, for a loop, and for an agent-team teammate. Moves the child's manual card order to just after the parent's

```sh frame="none"
pitline agent parent [OPTIONS] <CHILD> [PARENT]
```

- `<CHILD>`: The agent to assign (session id, agent id or unique prefix)
- `[PARENT]`: Its parent; omit with --clear
- `--clear`: Remove the child's parent

### pitline agent team-lead

Mark or unmark an agent as a team lead. `--clear` removes the team lead flag (refused while the agent still has listed children or leads an active native team)

```sh frame="none"
pitline agent team-lead [OPTIONS] <ID>
```

- `<ID>`: The agent to update (session id, agent id or unique prefix)
- `--clear`: Remove the team lead flag

### pitline agent close

End a child whose parent is you, whether you launched it with `pitline launch` or assigned it with `agent parent`, and take its card off the Agents list (the transcript is kept; the card can be restored). Only its parent can: not a person's shell, not another agent's child, not a grandchild, not yourself. Refused (exit 1, with a code) while the agent is working or waiting on a person's approval or answer. With --wait, first waits for it to finish its turn. There is no force

```sh frame="none"
pitline agent close [OPTIONS] <ID>
```

- `<ID>`: The child to close (session id, agent id or unique prefix)
- `--wait`: Wait for the agent to be idle or finished before closing it (still refused if it ends up waiting on a person)
- `--timeout <MS>`: With --wait: give up after this many milliseconds (default 600000; 0 = no limit, though the daemon still stops at 7 days)

### pitline agent compact

Compact an agent session: start a fresh session of the same agent, in the same mode and under the same launch parameters, hand it a summary of the conversation with the newest turns word for word, and retire the old one. The summary is one tool-less model call (`[[routing.tasks]] id = "compact"`); if it fails, the deterministic context pack is handed off instead. Only you can run it, not an agent

```sh frame="none"
pitline agent compact [OPTIONS] <AGENT>
```

- `<AGENT>`: Agent session id, agent id, or unique prefix
- `--context <MODE>`: How the conversation is carried over (default: summary) [possible values: deterministic, summary, none]
- `--summarizer <PRESET>`: Preset that writes the summary, instead of the routed one
- `--summarizer-option <KEY=VALUE>`: Summarizer option (`key=value`, e.g. `effort=low`); repeatable
- `--fail-on-summary-error`: Stop instead of falling back when the summary fails
- `--option <KEY=VALUE>`: Launch option that replaces the inherited one (`key=value`); repeatable
- `--note <TEXT>`: Extra handoff instructions (`-` reads stdin)
- `--keep-source`: Keep the old agent session open instead of retiring it
- `--max-context <CHARS>`: Context budget in characters (default 24000; range 4000..=60000)
- `--force`: Proceed even if the session is currently working
- `--dry-run`: Preview the plan and checks without calling a model or switching

### pitline agent switch

Switch an agent session to another (or the same) harness with deterministic context handoff, continuity migration (favorites, pins, parent/children, schedules, jobs, artifacts), and optional source retirement. Only you can run it, not an agent

```sh frame="none"
pitline agent switch [OPTIONS] <AGENT> <PRESET>
```

- `<AGENT>`: Source agent session id, agent id, or unique prefix
- `<PRESET>`: Target preset or integration id (e.g. agy, codex, claude, grok, opencode, pi)
- `--option <KEY=VALUE>`: Target launch option (`key=value`); repeatable
- `-C, --cwd <DIR>`: Folder the new session starts in (must be inside a configured launch root; default: the source session's folder). Files are not moved
- `--foreground`: Launch the target in a foreground terminal pane
- `--chat`: Launch the target in pane-less chat / background mode
- `--name <TITLE>`: Title/name for the new agent session
- `--note <TEXT>`: Extra handoff instructions (`-` reads stdin)
- `--keep-source`: Keep the source agent session open instead of retiring it
- `--no-send`: Start the target session without automatically sending the handoff packet
- `--max-context <CHARS>`: Context budget in characters (default 24000; range 4000..=60000)
- `--context <MODE>`: How the conversation is carried over (default: deterministic). `summary` condenses the older turns with one model call [possible values: deterministic, summary, none]
- `--summarizer <PRESET>`: Preset that writes the summary, instead of the routed one
- `--summarizer-option <KEY=VALUE>`: Summarizer option (`key=value`, e.g. `effort=low`); repeatable
- `--fail-on-summary-error`: Stop instead of falling back when the summary fails
- `--carry-options`: Start the target under the source session's own launch parameters when both run the same agent; `--option` replaces single ones
- `--force`: Proceed even if the source session is currently working
- `--dry-run`: Preview the handoff packet and checks without switching

### pitline agent wait

Wait until one or more agents (or `--children`) reach a settled status (idle, blocked, done, stopped or failed), or a specific `--status`. Returns at once when already satisfied. Exits 1 on timeout, printing the last status(es). Conversations `/clear` replaced are followed

```sh frame="none"
pitline agent wait [OPTIONS] [IDS]...
```

- `[IDS]...`: Agent session id(s), agent id(s) or unique prefix(es)
- `--children`: Wait for all non-archived direct children of your session (`whoami`)
- `--any`: Return as soon as ANY target reaches a wanted status
- `--all`: Wait until ALL targets reach a wanted status (default for multiple targets)
- `--status <STATUS>`: Status(es) to wait for (comma-separated: idle, blocked, done, stopped, failed; default: any settled status when omitted). Idle only counts when the agent has no running one-shot jobs of its own
- `--timeout <TIMEOUT>`: Give up after this duration (e.g. 30s, 5m, 1h30m, 500ms, or bare milliseconds; 0 = no limit, though the daemon still stops at 7 days) [default: 600000]

### pitline whoami

Show which pane and agent session this command runs in (process-tree evidence only; exits 1 when it cannot be established)

```sh frame="none"
pitline whoami [OPTIONS]
```

### pitline route

Explain which preset and options a routing task would choose

```sh frame="none"
pitline route [OPTIONS] <TASK>
```

- `--refresh`: Refresh local quota snapshots first (rate-limited)

## Approvals

Explained in [Approvals and questions](/docs/approvals/).

### pitline approvals

List approvals and questions a blocked agent is waiting on. Exits 1 when any are pending, 0 when none, 2 when the daemon cannot be asked, so a deploy script can wait for 0 before restarting

```sh frame="none"
pitline approvals [OPTIONS]
```

- `--all`: Include non-blocking requests and outstanding deliveries

## Roles and team blueprints

Explained in [Team blueprints](/docs/team-blueprints/).

### pitline role

Manage reusable agent role templates

Subcommands: [`ls`](#pitline-role-ls), [`show`](#pitline-role-show), [`save`](#pitline-role-save), [`rm`](#pitline-role-rm).

### pitline role ls

List roles: your own library and the ones in the current repository.

```sh frame="none"
pitline role ls [OPTIONS]
```

- `--cwd <CWD>`: The folder to work from.

### pitline role show

Show one role, with its soul.

```sh frame="none"
pitline role show [OPTIONS] <SLUG>
```

- `--cwd <CWD>`: The folder to work from.

### pitline role save

Create or replace a role. Only you can run it, not an agent.

```sh frame="none"
pitline role save [OPTIONS] --name <NAME> <SLUG>
```

- `--name <NAME>`: The name to show.
- `--description <DESCRIPTION>`: A short description.
- `--preset <PRESET>`: The agent to start, as `pitline launch --list` prints it.
- `--mode <MODE>`: How the agent starts.
- `--option <OPTIONS>`: A launch option, `key=value`; repeatable.
- `--soul <SOUL>`: The soul, as text.
- `--file <FILE>`: Read the soul from this file.
- `--from-agent <FROM_AGENT>`: Copy the soul from this agent.
- `--cwd <CWD>`: The folder to work from.

### pitline role rm

Remove a role. Only you can run it, not an agent.

```sh frame="none"
pitline role rm [OPTIONS] <SLUG>
```

- `--cwd <CWD>`: The folder to work from.

### pitline team

Export and instantiate permanent team blueprints

Subcommands: [`ls`](#pitline-team-ls), [`show`](#pitline-team-show), [`export`](#pitline-team-export), [`up`](#pitline-team-up).

### pitline team ls

List team blueprints.

```sh frame="none"
pitline team ls [OPTIONS]
```

- `--cwd <CWD>`: The folder to work from.

### pitline team show

Show one blueprint, with its members and souls.

```sh frame="none"
pitline team show [OPTIONS] <TEAM>
```

- `--cwd <CWD>`: The folder to work from.

### pitline team export

Save a permanent agent and its permanent helpers as a blueprint.

```sh frame="none"
pitline team export [OPTIONS] --slug <SLUG> --name <NAME> <ROOT_AGENT>
```

- `--slug <SLUG>`: A short id, used for file names.
- `--name <NAME>`: The name to show.
- `--description <DESCRIPTION>`: A short description.
- `--dir <DIR>`: Write the blueprint to this folder.
- `--cwd <CWD>`: The folder to work from.

### pitline team up

Create the missing members of a blueprint and update the existing ones. Only you can run it, not an agent.

```sh frame="none"
pitline team up [OPTIONS] <TEAM>
```

- `-C, --cwd <CWD>`: The folder to work from.
- `--apply`: Deliver the change to the running agent now.
- `--dry-run`: Print the plan and change nothing.

## Terminals

Explained in [Terminals](/docs/terminals/).

### pitline new

Create a new pane: pitline new [-t title] [-C dir] -- &lt;cmd&gt; [args...]

```sh frame="none"
pitline new [OPTIONS] <CMD>...
```

- `-t, --title <TITLE>`: The title of the terminal.
- `-C, --cwd <CWD>`: The folder it starts in.
- `--kind <KIND>`: Agent kind override (detected from the command by default)

### pitline ls

List panes and their states

```sh frame="none"
pitline ls [OPTIONS]
```

### pitline pane

Read a pane

Subcommands: [`read`](#pitline-pane-read).

### pitline pane read

Print a pane's rendered text (plain, no escapes): its screen, or with --lines the last N lines of its scrollback. Only panes Pitline hosts itself (native) can be read yet

```sh frame="none"
pitline pane read [OPTIONS] <PANE>
```

- `<PANE>`: Pane id, as `pitline ls` prints it
- `--lines <LINES>`: Last N lines, from the scrollback (default: the visible screen)

### pitline kill

Kill a node (pane, or cascade for tab/workspace)

```sh frame="none"
pitline kill [OPTIONS] <ID>
```

### pitline archive

Archive a node (remove from topology, keep scrollback)

```sh frame="none"
pitline archive [OPTIONS] <ID>
```

- `--session`: Address an agent session instead of a topology node
- `--request-id <REQUEST_ID>`: Recover an earlier request without repeating its termination
- `--retry-of <RETRY_OF>`: Begin a new attempt after the previous operation has known outcomes

### pitline archive-operation

Read the durable result of an archive operation

```sh frame="none"
pitline archive-operation [OPTIONS] <ID>
```

## Background jobs

Explained in [Background jobs](/docs/jobs/).

### pitline job

Run and supervise durable keeper-backed commands and dev services

Subcommands: [`run`](#pitline-job-run), [`ls`](#pitline-job-ls), [`show`](#pitline-job-show), [`logs`](#pitline-job-logs), [`wait`](#pitline-job-wait), [`stop`](#pitline-job-stop), [`rm`](#pitline-job-rm).

### pitline job run

Start a durable command or long-lived service (exec'd directly after --; use `-- sh -c '...'` for shell pipes or redirection)

```sh frame="none"
pitline job run [OPTIONS] [COMMAND]...
```

- `[COMMAND]...`: Command and arguments after --
- `--name <NAME>`: Optional name (unique among your active jobs; default: derived from command)
- `-C, --cwd <DIR>`: Working directory (default: current directory)
- `-e, --env <KEY=VALUE>`: Environment override `KEY=VALUE`; repeatable
- `--secret <VAR=NAME>`: Supply a stored secret as an environment variable (VAR=NAME)
- `--secret-file <VAR=NAME>`: Supply a private secret file path as an environment variable (VAR=NAME)
- `--service`: Long-lived service / watcher mode (no timeout, crash-only alerts, auto-stops when owning agent is archived/closed)
- `--memory-max <MEMORY_MAX>`: Override the memory cap (bytes, K/M/G/T, or none)
- `--memory-swap-max <MEMORY_SWAP_MAX>`: Override the swap cap (bytes, K/M/G/T, or none)
- `--pty`: Run in a keeper-backed PTY instead of non-PTY exec-v1
- `--timeout <DURATION>`: Stop the command after this long, e.g. 30m, 2h (SIGTERM, then SIGKILL)
- `--ready-pattern <REGEX>`: Wait until log output matches this regex before returning (with matched line)
- `--ready-timeout <DURATION>`: How long to wait for --ready-pattern (default: 30s)
- `--on-owner-archive <keep|stop>`: Behavior when the owning agent is archived/closed: stop or keep (default: stop for --service, keep for one-shot jobs) [possible values: keep, stop]
- `--no-notify`: Do not send a completion or crash wakeup notice to the owning agent
- `--notify-on-fail`: Only notify the owning agent on failure, timeout, or crash
- `--wait`: Wait until the job finishes before returning
- `--wait-timeout <DURATION>`: With --wait: give up after this long (default: 10m)

```sh title="Examples"
pitline job run --name tests --timeout 1h -- cargo test
pitline job run --service --name dev --ready-pattern "Local:.*http://" -- pnpm dev
pitline job run --pty --name repl -- python3
```

### pitline job ls

List durable jobs (your own inside an agent; all with --all or from a plain shell)

```sh frame="none"
pitline job ls [OPTIONS]
```

- `--all`: Include jobs owned by other agents or the person (read-only)
- `--running`: Only show currently running jobs

### pitline job show

Show status, pid, exit code, elapsed time, and log path for one job

```sh frame="none"
pitline job show [OPTIONS] <JOB>
```

- `<JOB>`: Job id, unique id prefix, or name

### pitline job logs

Read or follow a job's output log (ANSI-stripped by default)

```sh frame="none"
pitline job logs [OPTIONS] <JOB>
```

- `<JOB>`: Job id, unique id prefix, or name
- `--tail <N>`: Print the last N lines
- `--head <N>`: Print the first N lines
- `--offset <BYTES>`: Start reading at this byte offset in the retained log
- `--limit <BYTES>`: Maximum bytes to return in one call (default 64 KiB, max 1 MiB)
- `--grep <PATTERN>`: Filter output lines matching this regex
- `-f, --follow`: Keep streaming new log output until the job finishes
- `--raw`: Keep raw ANSI escape sequences instead of stripping them

### pitline job wait

Wait for one or more jobs to finish

```sh frame="none"
pitline job wait [OPTIONS] <JOBS>...
```

- `<JOBS>...`: One or more job ids, unique prefixes, or names
- `--any`: Return as soon as any listed job finishes (default: wait for all)
- `--all`: Wait until all listed jobs finish (default)
- `--timeout <DURATION>`: Give up after this long, e.g. 5m, 1h (exits 1 on timeout)

### pitline job stop

Stop a running job (SIGTERM, then SIGKILL after --grace)

```sh frame="none"
pitline job stop [OPTIONS] <JOB>
```

- `<JOB>`: Job id, unique id prefix, or name
- `--force`: Send SIGKILL immediately instead of SIGTERM + grace
- `--signal <TERM|INT|KILL>`: Signal to send: TERM (default), INT, or KILL
- `--grace <DURATION>`: Grace period before escalating to SIGKILL (default: 10s)

### pitline job rm

Remove a finished job row and its disk log (refused while running)

```sh frame="none"
pitline job rm [OPTIONS] <JOB>
```

- `<JOB>`: Job id, unique id prefix, or name

## Schedules

Explained in [Schedules](/docs/schedules/).

### pitline schedule

Run a script, send a prompt to an agent or launch a fresh agent later, once or on a cron, durably: schedules survive agent restarts, /clear and reboots

Subcommands: [`add`](#pitline-schedule-add), [`ls`](#pitline-schedule-ls), [`show`](#pitline-schedule-show), [`runs`](#pitline-schedule-runs), [`pause`](#pitline-schedule-pause), [`resume`](#pitline-schedule-resume), [`rm`](#pitline-schedule-rm), [`run-now`](#pitline-schedule-run-now), [`edit`](#pitline-schedule-edit).

### pitline schedule add

Add a schedule. Give the time with exactly one of --cron, --at or --in, and the action with --run (a command after --), --send or --launch. Prints its id and next fire time

```sh frame="none"
pitline schedule add [OPTIONS] <NAME> [COMMAND|TEXT]...
```

- `<NAME>`: Unique among your schedules
- `[COMMAND|TEXT]...`: The command and its arguments (--run, after --), or the message (--send)
- `--cron <EXPR>`: 5-field cron: minute hour day-of-month month day-of-week
- `--at <TIME>`: Once, at a local date and time ("2026-11-20 09:15")
- `--in <DURATION>`: Once, after this long (90s, 15m, 2h, 1h30m)
- `--catch-up <skip|once>`: A fire missed while the computer was off: skip (record it, default) or once (run it once at startup)
- `--tz <ZONE>`: IANA time zone the time is read in (default: this host's)
- `--run`: Run the command given after -- (exec'd, not a shell; use sh -c for one)
- `--send <AGENT|me>`: Send the text to this agent ("me": your own agent)
- `--launch <PRESET>`: Launch a fresh agent from this preset (`pitline launch --list`), with --prompt as its task; launched as your child agent
- `--prompt <TEXT>`: For --launch: the agent's task
- `--option <KEY=VALUE>`: For --launch: a launch option, `key=value`; repeatable
- `--agent-name <NAME>`: For --launch: a name for the new agent, where the preset takes one
- `-C, --cwd <DIR>`: For --run and --launch: the directory (--run default: yours; --launch default: the preset's, else yours)
- `--env <KEY=VALUE>`: For --run: an environment variable, `KEY=VALUE`; repeatable
- `--timeout <DURATION>`: For --run: stop the command after this long (SIGTERM, then SIGKILL)
- `--notify`: For --run: tell your agent how each run ended
- `--terminal`: For --send: type it into the agent's terminal instead

```sh title="Examples"
pitline schedule add nightly --cron "0 3 * * *" --run -C ~/repo --timeout 1h --notify -- make test
pitline schedule add standup --cron "7 9 * * 1-5" --send me "Post the standup summary"
pitline schedule add check --in 2h --send me "Check whether the deploy finished"
pitline schedule add triage --cron "0 8 * * 1-5" --launch claude -C ~/repo --prompt "Triage new issues"
```

### pitline schedule ls

List schedules: your own from inside an agent, all of them from a plain shell

```sh frame="none"
pitline schedule ls [OPTIONS]
```

- `--all`: Every schedule, read-only for the ones that are not yours

### pitline schedule show

Show one schedule (id or name) and its recent runs

```sh frame="none"
pitline schedule show [OPTIONS] <SCHEDULE>
```

### pitline schedule runs

List a schedule's runs, newest first; --output prints one run's kept output

```sh frame="none"
pitline schedule runs [OPTIONS] <SCHEDULE>
```

- `--limit <N>`: How many runs (default 20)
- `--output <RUN>`: Print the last 64 KiB of this run's output

### pitline schedule pause

Pause a schedule

```sh frame="none"
pitline schedule pause [OPTIONS] <SCHEDULE>
```

### pitline schedule resume

Resume a paused schedule from its next fire time

```sh frame="none"
pitline schedule resume [OPTIONS] <SCHEDULE>
```

### pitline schedule rm

Remove a schedule and its run history

```sh frame="none"
pitline schedule rm [OPTIONS] <SCHEDULE>
```

### pitline schedule run-now

Fire a schedule now (skipped while its previous run is still running)

```sh frame="none"
pitline schedule run-now [OPTIONS] <SCHEDULE>
```

### pitline schedule edit

Change a schedule's name, time, zone, catch-up, message or task text, timeout, notify, or a launch's folder and options

```sh frame="none"
pitline schedule edit [OPTIONS] <SCHEDULE>
```

- `--name <NAME>`: A new name, unique among the owner's schedules
- `--cron <EXPR>`: A new cron expression.
- `--at <TIME>`: A new date and time.
- `--in <DURATION>`: Once, after this long.
- `--tz <ZONE>`: A new time zone.
- `--catch-up <skip|once>`: What to do with a run missed while the computer was off.
- `--text <TEXT>`: For a --send schedule: the new message; for --launch: the new task
- `--option <KEY=VALUE>`: For a --launch schedule: set an option (`key=value`; `key=` removes it)
- `-C, --cwd <DIR>`: For a --launch schedule: the new folder
- `--timeout <DURATION>`: For a --run schedule
- `--notify`: For a --run schedule: tell your agent how each run ended
- `--no-notify`: Do not tell your agent how runs ended.

## Artifacts

Explained in [Artifacts](/docs/artifacts/).

### pitline artifact

Share deliverables (reports, docs, mockups, images) for a person to review: register, version, list and hide artifacts

Subcommands: [`reply`](#pitline-artifact-reply), [`add`](#pitline-artifact-add), [`update`](#pitline-artifact-update), [`list`](#pitline-artifact-list), [`show`](#pitline-artifact-show), [`comments`](#pitline-artifact-comments), [`rename`](#pitline-artifact-rename), [`retention`](#pitline-artifact-retention), [`prune`](#pitline-artifact-prune), [`rm`](#pitline-artifact-rm).

### pitline artifact reply

Answer a person's comment in its artifact thread

```sh frame="none"
pitline artifact reply [OPTIONS] <COMMENT_ID> [BODY]
```

- `--stdin`: Read a multiline response from standard input

### pitline artifact add

Register a file, or a folder of files (an HTML page with its images, styles and scripts), as a new artifact. A folder opens `index.html`, or the file named by --entry. Prints the artifact id, its version and the viewer URL. Nothing is registered unless you run this

```sh frame="none"
pitline artifact add [OPTIONS] --title <TITLE> <PATH>
```

- `<PATH>`: The file or folder (relative paths resolve against your directory)
- `--project-file`: Track this file in its Git worktree alongside immutable revisions
- `--title <TITLE>`: What the person sees in lists and in the chat
- `--kind <KIND>`: report, doc, mockup, image, data, plan or other [default: other]
- `--label <LABEL>`: A short tag; repeat for several
- `--entry <ENTRY>`: For a folder: the file to open, relative to the folder
- `--review`: Mark it "Needs your review"
- `--note <NOTE>`: A line saying what this first version is

### pitline artifact update

Publish a revision from the same source or PATH. Unchanged content with the same entry reuses the latest version

```sh frame="none"
pitline artifact update [OPTIONS] <ID> [PATH]
```

- `[PATH]`: A new source; by default the source path stored for the artifact
- `--note <NOTE>`: A line saying what changed in this version
- `--title <TITLE>`: A new title
- `--entry <ENTRY>`: For a folder: the file to open (default: the previous entry)
- `--review`: Mark it "Needs your review"
- `--no-review`: Clear the "Needs your review" mark

### pitline artifact list

List artifacts: your own from inside an agent, all of them from a plain shell

```sh frame="none"
pitline artifact list [OPTIONS]
```

- `--hidden`: Include the ones removed with `rm`

### pitline artifact show

Show one artifact and its versions. With --version, show that version and where its snapshot files are, to read what a comment was about

```sh frame="none"
pitline artifact show [OPTIONS] <ID>
```

- `--version <N>`: Show only this version, with the directory of its files

### pitline artifact comments

List the comments the person left on an artifact, oldest first, each with the version and anchor it is about

```sh frame="none"
pitline artifact comments [OPTIONS] <ID>
```

- `--version <N>`: Only the comments on this version

### pitline artifact rename

Change an artifact's title

```sh frame="none"
pitline artifact rename [OPTIONS] <ID> <TITLE>
```

### pitline artifact retention

Show or change how long old, uncommented versions are kept

```sh frame="none"
pitline artifact retention [OPTIONS] <ID> [POLICY]
```

- `[POLICY]`: inherit, latest, keep-all, or a positive number of days

### pitline artifact prune

Permanently remove all older versions without comments, regardless of age or policy

```sh frame="none"
pitline artifact prune [OPTIONS] <ID>
```

- `--dry-run`: Report eligible versions and bytes without deleting anything

### pitline artifact rm

Archive an artifact without changing its retention policy

```sh frame="none"
pitline artifact rm [OPTIONS] <ID>
```

## Usage

Explained in [Usage and quotas](/docs/usage/).

### pitline usage

Show token and cost usage by model and effort over a trailing window, or subscription and rate-limit quota snapshots (`--quotas`)

```sh frame="none"
pitline usage [OPTIONS]
```

- `--window <WINDOW>`: Trailing window: 1h, 6h, 12h, 24h, 3d, 7d, 30d or all [default: 24h] [possible values: 1h, 6h, 12h, 24h, 3d, 7d, 30d, all]
- `--integration <INTEGRATION>`: Filter token spend to one integration (e.g. claude, codex, agy)
- `--account <KEY_OR_EMAIL>`: Filter token spend to one subscription account (key, email, or `unattributed`)
- `--quotas`: Show subscription & rate-limit quota snapshots instead of token spend
- `--refresh`: With --quotas: run the local quota probes first (rate-limited)
- `--force-refresh`: With --quotas: run the local quota probes first, skipping the cooldown
- `--active-only`: With --quotas: only the accounts in use now (no previous accounts)

## Secrets

Explained in [Secrets for agents](/docs/secrets/).

### pitline secret

Store and manage agent secrets

Subcommands: [`request`](#pitline-secret-request), [`exec`](#pitline-secret-exec), [`set`](#pitline-secret-set), [`ls`](#pitline-secret-ls), [`status`](#pitline-secret-status), [`release`](#pitline-secret-release), [`rm`](#pitline-secret-rm).

### pitline secret request

Ask the person for one or more secrets with a form in the Inbox.

```sh frame="none"
pitline secret request [OPTIONS] [NAME]
```

- `--dest <DEST>`: Suggest the encrypted store or a project .env file (dotenv[:FILE])
- `--title <TITLE>`: The title of the form.
- `--field <NAME[=LABEL]>`: One field of the form; repeat for several.
- `--keep <KEEP>`: How long the secret is kept. [possible values: once, day, forever]
- `--purpose <PURPOSE>`: Why it is needed. Shown to the person. [default: ""]
- `--scope <SCOPE>`: Who can use the secret. [possible values: session, team, team-root, project, global]
- `--multiline`: Accept a value of several lines.
- `--wait`: Wait for the result.
- `--no-wait`: Return at once; the answer arrives later.
- `--timeout <TIMEOUT>`: Seconds to wait for the answer. [default: 300]
- `--cancel-on-timeout`: Close the request when the wait times out.
- `--idempotency-key <IDEMPOTENCY_KEY>`: A key of your own, so a retry does not create a second request.

### pitline secret exec

Run a command with secrets injected into its environment, stdin or files

```sh frame="none"
pitline secret exec [OPTIONS] <--env <ENV>|--file <FILE>|--stdin <STDIN>|--stdin-line <STDIN_LINE>> -- <CMD>...
```

- `--env <ENV>`: Inject a secret as an environment variable (VAR=NAME)
- `--file <FILE>`: Pass the path of a private, temporary secret file (VAR=NAME)
- `--stdin <STDIN>`: Write a secret to the child's stdin and close it
- `--stdin-line <STDIN_LINE>`: Write a secret followed by one newline to stdin and close it

### pitline secret set

Store a secret. Reads the value from a hidden prompt, or from standard input with --stdin.

```sh frame="none"
pitline secret set [OPTIONS] <NAME>
```

- `--dotenv [<DOTENV>]`: Store it in a .env file of the project instead.
- `--scope <SCOPE>`: Who can use the secret. [possible values: session, team, project, global]
- `--anchor <ANCHOR>`: The project folder or team the secret belongs to.
- `--purpose <PURPOSE>`: Why it is needed. Shown to the person. [default: ""]
- `--keep <KEEP>`: How long the secret is kept. [default: forever] [possible values: once, day, forever]
- `--replace`: Overwrite an existing value.
- `--stdin`: Read stdin. A single-line input may end in LF or CRLF. Multiline input is preserved

### pitline secret ls

List secrets by name. Values are never shown.

```sh frame="none"
pitline secret ls [OPTIONS]
```

### pitline secret status

Check a pending or answered request

```sh frame="none"
pitline secret status [OPTIONS] <REQUEST_ID>
```

### pitline secret release

Release secrets belonging to this agent card

```sh frame="none"
pitline secret release [OPTIONS] <REQUEST_ID|NAME>...
```

### pitline secret rm

Delete a secret. Only you can run it, not an agent.

```sh frame="none"
pitline secret rm [OPTIONS] [NAME]
```

- `--id <ID>`: The id of the secret, when a name is used twice.
- `--scope <SCOPE>`: Who can use the secret. [possible values: session, team, project, global]

## Agent browsers

Explained in [Browsers for agents](/docs/agent-browsers/).

### pitline browser

Manage the browser associated with your agent card

Subcommands: [`start`](#pitline-browser-start), [`keep-running`](#pitline-browser-keep-running), [`status`](#pitline-browser-status), [`stop`](#pitline-browser-stop), [`screenshot`](#pitline-browser-screenshot), [`click`](#pitline-browser-click), [`type`](#pitline-browser-type), [`fill`](#pitline-browser-fill), [`key`](#pitline-browser-key), [`sign-in`](#pitline-browser-sign-in), [`image`](#pitline-browser-image), [`base`](#pitline-browser-base), [`identity`](#pitline-browser-identity).

### pitline browser start

Start the browser for the calling agent card

```sh frame="none"
pitline browser start [OPTIONS]
```

- `--identity <NAME>`: Identity to start. Defaults to "default"

### pitline browser keep-running

Ask the person to exempt this browser from idle stop and capacity eviction. The saved decision also applies to future starts on this card

```sh frame="none"
pitline browser keep-running [OPTIONS] --reason <REASON>
```

- `--browser <NAME>`: Browser to operate on. Defaults to "default"
- `--reason <REASON>`: Why. Shown to the person.

### pitline browser status

Show the calling card's browser status and keep-running decision

```sh frame="none"
pitline browser status [OPTIONS]
```

- `--browser <NAME>`: Browser to operate on. Defaults to "default"

### pitline browser stop

Stop the browser and keep its profile for restart

```sh frame="none"
pitline browser stop [OPTIONS]
```

- `--browser <NAME>`: Browser to operate on. Defaults to "default"

### pitline browser screenshot

Capture the active page or the entire browser display as a PNG

```sh frame="none"
pitline browser screenshot [OPTIONS]
```

- `--browser <NAME>`: Browser to operate on. Defaults to "default"
- `--surface <SURFACE>`: The page, or the whole browser window with its dialogs. [default: page] [possible values: page, display]
- `--out <OUT>`: Where to write the result.

### pitline browser click

Click at display coordinates in pixels

```sh frame="none"
pitline browser click [OPTIONS] <X> <Y>
```

- `--browser <NAME>`: Browser to operate on. Defaults to "default"
- `--button <BUTTON>`: Which mouse button. [default: left] [possible values: left, middle, right]
- `--double`: Double click.

### pitline browser type

Type text into the focused browser window

```sh frame="none"
pitline browser type [OPTIONS] <TEXT>
```

- `--browser <NAME>`: Browser to operate on. Defaults to "default"

### pitline browser fill

Type a stored secret into the browser display

```sh frame="none"
pitline browser fill [OPTIONS] --secret <NAME>
```

- `--browser <NAME>`: Browser to operate on. Defaults to "default"
- `--secret <NAME>`: The name of the stored secret.
- `--selector <CSS>`: Fill the field that matches this CSS selector.

### pitline browser key

Send a key or a combination such as Ctrl+Shift+T

```sh frame="none"
pitline browser key [OPTIONS] <COMBO>
```

- `--browser <NAME>`: Browser to operate on. Defaults to "default"

### pitline browser sign-in

Ask the person to act in the live Browser view: sign in, enter a code, pass a check

```sh frame="none"
pitline browser sign-in [OPTIONS] <HOST_OR_URL>
```

- `--browser <NAME>`: Browser to operate on. Defaults to "default"
- `--task <TEXT>`: One short sentence (at most 120 characters) saying exactly what the person has to do. For a code, never ask them to write it into the chat; they type it in the browser
- `--reason <REASON>`: Why it is needed, shown below the task
- `--wait`: Wait for the result.
- `--no-wait`: Return at once; the answer arrives later.
- `--timeout <SECONDS>`: Seconds to wait for the answer.

### pitline browser image

Manage the embedded browser image (local person only)

Subcommands: [`build`](#pitline-browser-image-build).

### pitline browser image build

Build the embedded container image with current Chrome or Chromium packages

```sh frame="none"
pitline browser image build [OPTIONS]
```

### pitline browser base

Manage the base browser profile (local person only)

Subcommands: [`import`](#pitline-browser-base-import).

### pitline browser base import

Import a Chrome profile into the default identity

```sh frame="none"
pitline browser base import [OPTIONS] <PROFILE_DIR>
```

- `<PROFILE_DIR>`: Chrome profile directory or user data directory containing Default

### pitline browser identity

Discover Chrome profiles or manage named browser identities

Subcommands: [`ls`](#pitline-browser-identity-ls), [`sources`](#pitline-browser-identity-sources), [`import`](#pitline-browser-identity-import), [`rm`](#pitline-browser-identity-rm).

### pitline browser identity ls

List identities in reach for an agent, or all identities and reach for the person

```sh frame="none"
pitline browser identity ls [OPTIONS]
```

### pitline browser identity sources

List Chrome and Chromium profiles on the daemon host (local person only)

```sh frame="none"
pitline browser identity sources [OPTIONS]
```

### pitline browser identity import

Import a Chrome profile into a named identity (local person only)

```sh frame="none"
pitline browser identity import [OPTIONS] <NAME> <PROFILE_DIR>
```

- `<NAME>`: Name of the identity to create or update
- `<PROFILE_DIR>`: Chrome profile directory or Chrome user data directory
- `--profile <SUBDIR>`: Profile subdirectory to select within a user data directory, such as "Profile 1"
- `--scope <SCOPE>`: Identity reach. New identities default to global. Reimports preserve existing reach [possible values: global, project, team]
- `--anchor <PATH_OR_CARD>`: Project directory or team anchor card. Project reach defaults to the working directory

### pitline browser identity rm

Remove a stopped browser identity (local person only)

```sh frame="none"
pitline browser identity rm [OPTIONS] <NAME>
```

- `<NAME>`: Name of the identity to remove

## Images

Explained in [Image descriptions](/docs/image-descriptions/).

### pitline vision

Describe images as JSON using a quota-routed model or chat helper

Look at a local image yourself when you need to see or judge it: your own vision is more accurate than a description and you know what you are judging against. Use pitline\_vision or this command when you would otherwise open many images (sorting a batch, picking candidates from a folder; each natively read image stays in your context and is billed again every turn, about 1,200 to 3,000 tokens), when your model cannot read images, or for what it adds: --region crops at 1:1, --compare finds the changed regions between two images, and --schema returns a typed answer per image.

The direct lane gives a short description per image by default. Use --describe full for detailed specs, or --question for an answer with evidence and other observations. Use --context to give the model a standard to judge against. You own the final call. --schema overrides the reply shape. Helpers get the spec prompt without question or context.

An image whose longest edge is above 4096 px is downscaled in memory before it is sent, and the file is not changed. A crop within that size arrives untouched. Use --region for fine detail and --compare to inspect changes. Measure with a script. `[vision] max_image_dimension` in the config sets the limit (0 switches it off) and `max_image_pixels` the largest image accepted (default 50 megapixels).

The direct lane uses the Codex CLI login when available and falls back to a hidden helper. The result names the lane, the effort requested, the images that were downscaled and, after a fallback, the reason.

```sh frame="none"
pitline vision [OPTIONS] <IMAGES>...
```

- `<IMAGES>...`: Pass 1 to 8 png, jpg, jpeg, webp or gif files (20 MiB each, 40 MiB total, 50 megapixels each)
- `--region <X,Y,W,H>`: Crop one image at native resolution before downscaling, using oriented pixel coordinates
- `--compare`: Compare exactly two images (reference first) with overviews and up to five changed crops
- `--schema <FILE.json>`: Supply a JSON Schema file for a custom reply shape
- `--question <QUESTION>`: Ask the direct model a question (up to 1,000 characters)
- `--context <CONTEXT>`: Give the direct model background or judging criteria (up to 2,000 characters)
- `--describe <short|full>`: Direct-lane description detail when no question or schema is supplied [default: short]
- `--task <TASK>`: Route by this task id from the routing table instead of `vision`
- `--preset <PRESET>`: Use this preset and skip routing
- `--option <KEY=VALUE>`: Override a routed launch option; repeat for several Common keys: `effort=low|medium|high|xhigh` (as the preset accepts; `high` is recommended) and `model=<id>`. The direct call may run up to 120 seconds, or 180 for `xhigh`, and never more than two thirds of `--timeout`; after that the request runs again on the slower helper.
- `--keep`: Use a visible helper and keep it open for debugging
- `--timeout <SECONDS>`: Share this time budget between the direct call and helper turns [default: 300]

## Hooks, skill and MCP

Explained in [Tools for your agents](/docs/agent-tools/).

### pitline integration

Install or inspect agent integrations

Subcommands: [`install`](#pitline-integration-install), [`status`](#pitline-integration-status), [`uninstall`](#pitline-integration-uninstall).

### pitline integration install

Merge Pitline hooks or install Pitline's agent extension/plugin without replacing unrelated user configuration

```sh frame="none"
pitline integration install [OPTIONS] <INTEGRATION>
```

- `<INTEGRATION>`: Integration id (claude, codex, pi, grok, agy, or opencode)
- `--project`: Install into the integration's project-local configuration
- `--status-line`: claude and agy only: also configure Pitline's statusLine hook so sessions started outside Pitline report live limits/telemetry. For claude, safely wraps any existing custom statusLine command via `--passthrough`; for agy, written only when no status line is set

### pitline integration status

Show installation status for agent hooks, extensions, and plugins

```sh frame="none"
pitline integration status [OPTIONS] [INTEGRATION]
```

- `[INTEGRATION]`: Optional integration id (claude, codex, pi, grok, agy, or opencode)
- `--project`: Check project-local configuration instead of user-level configuration

### pitline integration uninstall

Remove everything `install` wrote for an agent: hooks, extension or plugin, and status line. The rest of the agent's configuration stays

```sh frame="none"
pitline integration uninstall [OPTIONS] <INTEGRATION>
```

- `<INTEGRATION>`: Integration id (claude, codex, pi, grok, agy, or opencode), or all
- `--project`: Uninstall from project-local configuration
- `--status-line`: claude and agy only: remove just Pitline's statusLine entry and keep the hooks (for claude, restores any wrapped custom command verbatim)

### pitline skill

Teach agents running under Pitline how to use it: install, remove or inspect the pitline agent skill (never written without being asked)

Subcommands: [`install`](#pitline-skill-install), [`uninstall`](#pitline-skill-uninstall), [`status`](#pitline-skill-status), [`print`](#pitline-skill-print).

### pitline skill install

Write the skill. A file already at the target that Pitline did not write is left alone and reported

```sh frame="none"
pitline skill install [OPTIONS] [TARGET]
```

- `[TARGET]`: Where: claude (Claude Code's skills), agents (~/.agents/skills, read by Codex, pi, and opencode), agy (~/.gemini/config/skills), grok (&lt;GROK\_HOME or ~/.grok&gt;/skills), or all [default: all] [possible values: claude, agents, agy, grok, all]
- `--project`: Write under the current directory (.claude/skills, .agents/skills, .grok/skills) instead of the user level

### pitline skill uninstall

Remove a skill that Pitline wrote (and its directory if empty)

```sh frame="none"
pitline skill uninstall [OPTIONS] [TARGET]
```

- `[TARGET]`: [default: all] [possible values: claude, agents, agy, grok, all]
- `--project`: Work on the project-local copy.

### pitline skill status

Show each target as installed, outdated, foreign or absent

```sh frame="none"
pitline skill status [OPTIONS]
```

- `--outdated-only`: Only the copies that differ from this binary's text

### pitline skill print

Print the skill text, for an agent that has no skills directory

```sh frame="none"
pitline skill print [OPTIONS]
```

### pitline mcp

Run the stdio MCP server (`pitline mcp`) or install/uninstall/check MCP config for external agent TUIs (`claude`, `codex`, `grok`, `agy`)

Subcommands: [`install`](#pitline-mcp-install), [`uninstall`](#pitline-mcp-uninstall), [`status`](#pitline-mcp-status).

### pitline mcp install

Register Pitline's stdio MCP server in external agent TUI configs (consent-first; preserves existing servers and never overwrites foreign `pitline` entries)

```sh frame="none"
pitline mcp install [OPTIONS] [TARGET]
```

- `[TARGET]`: Where: claude, codex, grok, agy, or all [default: all] [possible values: claude, codex, grok, agy, all]

### pitline mcp uninstall

Remove Pitline's managed `pitline` MCP entry from external agent configs

```sh frame="none"
pitline mcp uninstall [OPTIONS] [TARGET]
```

- `[TARGET]`: Where: claude, codex, grok, agy, or all [default: all] [possible values: claude, codex, grok, agy, all]

### pitline mcp status

Show each external agent config as installed, outdated, foreign, or absent

```sh frame="none"
pitline mcp status [OPTIONS] [TARGET]
```

- `[TARGET]`: Where: claude, codex, grok, agy, or all [default: all] [possible values: claude, codex, grok, agy, all]

## Service, access and settings

Explained in [Configuration](/docs/configuration/).

### pitline install-service

Install daemon and keeper as system services

```sh frame="none"
pitline install-service [OPTIONS]
```

- `-y, --yes`: Skip the "who can open Pitline" question and keep the current config

### pitline uninstall-service

Uninstall daemon and keeper system services

```sh frame="none"
pitline uninstall-service [OPTIONS]
```

### pitline run

Run the daemon in the foreground

```sh frame="none"
pitline run [OPTIONS]
```

### pitline bind

Show or set the local server bind address (`host:port`)

```sh frame="none"
pitline bind [OPTIONS] [ADDRESS]
```

- `[ADDRESS]`: New bind address (`host:port`, bare port, or `:port`). Omit to print the current value
- `--auth <AUTH>`: Require the login token (`token`) or not (`off`) for connections. Asked interactively when a network address is set without it [possible values: token, off]

### pitline token

Print the local UI token

```sh frame="none"
pitline token [OPTIONS]
```

### pitline doctor

Environment checks

```sh frame="none"
pitline doctor [OPTIONS]
```

### pitline settings

Read daemon settings. Agent callers require an admin grant

Subcommands: [`list`](#pitline-settings-list), [`get`](#pitline-settings-get), [`set`](#pitline-settings-set), [`unset`](#pitline-settings-unset), [`request-secret`](#pitline-settings-request-secret), [`propose-restart`](#pitline-settings-propose-restart).

### pitline settings list

List settings, optionally filtered to one section ID

```sh frame="none"
pitline settings list [OPTIONS]
```

- `--section <SECTION>`: Only this section, such as `daemon`.

### pitline settings get

Show one setting by its catalogue path

```sh frame="none"
pitline settings get [OPTIONS] <PATH>
```

### pitline settings set

Set an editable setting or propose a person-authority change

```sh frame="none"
pitline settings set [OPTIONS] <PATH> <VALUE>
```

- `<VALUE>`: JSON value, or bare text for a string. Quote JSON-like strings as JSON
- `--base-hash <BASE_HASH>`: Refuse the change if the configuration file has changed since this hash.
- `--reason <REASON>`: Why. Shown to the person.

### pitline settings unset

Remove an assignment or propose removal of a person-authority setting

```sh frame="none"
pitline settings unset [OPTIONS] <PATH>
```

- `--base-hash <BASE_HASH>`: Refuse the change if the configuration file has changed since this hash.
- `--reason <REASON>`: Why. Shown to the person.

### pitline settings request-secret

Ask the person to supply integration credentials

```sh frame="none"
pitline settings request-secret [OPTIONS] <PATH>...
```

- `--title <TITLE>`: The title to show.
- `--purpose <PURPOSE>`: Why it is needed. Shown to the person.
- `--wait`: Wait for the result.
- `--no-wait`: Return at once; the answer arrives later.
- `--timeout <TIMEOUT>`: Seconds to wait for the answer. [default: 300]
- `--cancel-on-timeout`: Close the request when the wait times out.

### pitline settings propose-restart

Ask the person to restart the daemon

```sh frame="none"
pitline settings propose-restart [OPTIONS]
```

- `--reason <REASON>`: Why. Shown to the person.

### pitline errors

Inspect, follow, and acknowledge local backend, keeper, and frontend error logs

Subcommands: [`show`](#pitline-errors-show), [`ack`](#pitline-errors-ack), [`unack`](#pitline-errors-unack).

### pitline errors show

Inspect full stack trace, structured context, and recent occurrences of an error or fingerprint

```sh frame="none"
pitline errors show [OPTIONS] <TARGET>
```

- `<TARGET>`: Error ULID or fingerprint (or unique prefix)

### pitline errors ack

Mute or mark resolved one or more error fingerprints

```sh frame="none"
pitline errors ack [OPTIONS] [FINGERPRINTS]...
```

- `[FINGERPRINTS]...`: Fingerprints (or unique prefixes) to acknowledge
- `--all`: Acknowledge every currently recorded fingerprint
- `--mute <MUTE>`: Silence repeats for this duration (e.g. 1h, 4h, 24h)
- `--resolved`: Record a resolved watermark (any newer occurrence automatically resurfaces)
- `--note <NOTE>`: Optional triage note attached to the acknowledgement

### pitline errors unack

Clear mute/resolved acknowledgements so fingerprints reappear under --unacked

```sh frame="none"
pitline errors unack [OPTIONS] [FINGERPRINTS]...
```

- `[FINGERPRINTS]...`: Fingerprints (or unique prefixes) to clear
- `--all`: Clear every stored acknowledgement

### pitline db

Database maintenance commands (`compact`, `vacuum-into`)

Subcommands: [`compact`](#pitline-db-compact), [`vacuum-into`](#pitline-db-vacuum-into).

### pitline db compact

Incrementally compact historical non-display `claude.*` event payloads in place (preserving contiguous seq numbers and all envelope fields)

```sh frame="none"
pitline db compact [OPTIONS]
```

- `--reset`: Restart compaction scan from the beginning of `agent_events`
- `--scan-batch <SCAN_BATCH>`: Rows scanned per read-only batch [default: 5000]
- `--max-batches <MAX_BATCHES>`: Maximum batches per invocation (0 = run until EOF) [default: 0]

### pitline db vacuum-into

Create a freshly compacted standalone copy via online `VACUUM INTO` without mutating the live database in place

```sh frame="none"
pitline db vacuum-into [OPTIONS] <OUTPUT>
```

- `<OUTPUT>`: Destination SQLite file path (must not already exist)
- `--incremental`: Configure the compacted copy with `auto_vacuum = INCREMENTAL`

## Several computers

### pitline node

Manage paired execution nodes on this master

Subcommands: [`pair`](#pitline-node-pair), [`ls`](#pitline-node-ls), [`revoke`](#pitline-node-revoke), [`connect`](#pitline-node-connect), [`install-service`](#pitline-node-install-service), [`uninstall-service`](#pitline-node-uninstall-service), [`service-status`](#pitline-node-service-status).

### pitline node pair

Mint a one-time pairing credential on the local Master

```sh frame="none"
pitline node pair [OPTIONS] --label <LABEL>
```

- `--label <LABEL>`: A name for the other computer.
- `--trust <TRUST>`: How much the node may do. [default: trusted-remote]
- `--parent <PARENT>`: The id of the node this one runs under.
- `--address <HOST[:PORT]>`: The address the other computer connects to, for example an HTTPS proxy in front of the node port. It is checked before pairing

### pitline node ls

List paired nodes on the local Master

```sh frame="none"
pitline node ls [OPTIONS]
```

- `--all`: Include revoked nodes

### pitline node revoke

Revoke a pairing and disconnect the node on the local Master

```sh frame="none"
pitline node revoke [OPTIONS] <REFERENCE>
```

### pitline node connect

Run this host as a stateless Pitline execution node connected to Master

```sh frame="none"
pitline node connect [OPTIONS]
```

- `--allow-insecure-ws`: Permit cleartext WebSocket over an independently protected tunnel
- `--master <MASTER_URL>`: Master WebSocket endpoint URL (e.g. `wss://host:7447/node/v1/connect`) [env: PITLINE\_MASTER\_URL=]
- `--node-id <NODE_ID>`: Paired node ID issued by `pitline node pair` [env: PITLINE\_NODE\_ID=]
- `--parent-node-id <PARENT_NODE_ID>`: Optional parent node ID (for nested/container nodes) [env: PITLINE\_PARENT\_NODE\_ID=]
- `--token-file <TOKEN_FILE>`: Path to a 0600 file holding the paired bearer token (`pnode_...`). Preferred over environment variables; avoids exposing secrets in argv [env: PITLINE\_NODE\_TOKEN\_FILE=]
- `--launch-root <LAUNCH_ROOTS>`: Allowed launch roots on this node (repeatable)
- `--socket <SOCKET>`: Local Unix socket path (`pitline.sock`) for local CLI, `whoami`, and hooks
- `--hostname <HOSTNAME>`: Override the hostname advertised in `Hello`
- `--no-keeper`: Disable `pitline-keeper` and run native PTYs in-process
- `--service`: Run under a service manager: stay up after a refusal and ask again slowly, and wait before exiting on a setup error

### pitline node install-service

Save the connection settings and run this node as a background service that starts at login or boot

```sh frame="none"
pitline node install-service [OPTIONS]
```

- `--allow-insecure-ws`: Permit cleartext WebSocket over an independently protected tunnel
- `--master <MASTER_URL>`: Master WebSocket endpoint URL (e.g. `wss://host:7447/node/v1/connect`) [env: PITLINE\_MASTER\_URL=]
- `--node-id <NODE_ID>`: Paired node ID issued by `pitline node pair` [env: PITLINE\_NODE\_ID=]
- `--parent-node-id <PARENT_NODE_ID>`: Optional parent node ID (for nested/container nodes) [env: PITLINE\_PARENT\_NODE\_ID=]
- `--token-file <TOKEN_FILE>`: Path to a 0600 file holding the paired bearer token (`pnode_...`). Preferred over environment variables; avoids exposing secrets in argv [env: PITLINE\_NODE\_TOKEN\_FILE=]
- `--launch-root <LAUNCH_ROOTS>`: Allowed launch roots on this node (repeatable)
- `--socket <SOCKET>`: Local Unix socket path (`pitline.sock`) for local CLI, `whoami`, and hooks
- `--hostname <HOSTNAME>`: Override the hostname advertised in `Hello`
- `--token-stdin`: Read the token from standard input and keep it in a private file in the data folder
- `-y, --yes`: Do not ask when agents in terminals would be cut off

### pitline node uninstall-service

Stop and remove the node service. Settings, token and data stay

```sh frame="none"
pitline node uninstall-service [OPTIONS]
```

- `-y, --yes`: Do not ask when agents in terminals would be cut off

### pitline node service-status

Show whether the node service is installed, running and connected

```sh frame="none"
pitline node service-status [OPTIONS]
```

## External bridges

For an outside agent fleet that you connect with a webhook and a token. Every command here also takes `--bridge`, `--as` (the peer name), `--token-file` and `--url`, or the matching `PITLINE_BRIDGE…` variable.

### pitline bridge

Read agents and send messages through a scoped external bridge

Subcommands: [`agents`](#pitline-bridge-agents), [`show`](#pitline-bridge-show), [`read`](#pitline-bridge-read), [`send`](#pitline-bridge-send), [`artifact`](#pitline-bridge-artifact), [`ask`](#pitline-bridge-ask), [`launch`](#pitline-bridge-launch), [`close`](#pitline-bridge-close), [`approvals`](#pitline-bridge-approvals), [`usage`](#pitline-bridge-usage), [`peers`](#pitline-bridge-peers).

### pitline bridge agents

List the agents this bridge may see.

```sh frame="none"
pitline bridge agents [OPTIONS]
```

- `--live`: Only agents that run now.

### pitline bridge show

Show one agent.

```sh frame="none"
pitline bridge show [OPTIONS] <REFERENCE>
```

### pitline bridge read

Print an agent's last messages.

```sh frame="none"
pitline bridge read [OPTIONS] <REFERENCE>
```

- `--last <LAST>`: How many messages. [default: 10]

### pitline bridge send

Send a message to an agent.

```sh frame="none"
pitline bridge send [OPTIONS] <REFERENCE> <TEXT>
```

- `--wait`: Wait for the result.
- `--timeout <TIMEOUT>`: Give up after this long.
- `--no-queue`: Refuse when the agent cannot take the message now.
- `--terminal`: Type into the agent's terminal instead.
- `--command-id <COMMAND_ID>`: A key of your own, to retry a send safely.
- `--urgency <URGENCY>`: How urgent the message is. [possible values: fyi, normal, needs-reply]

### pitline bridge artifact

List, inspect, publish, update, or copy artifact snapshots

Subcommands: [`list`](#pitline-bridge-artifact-list), [`show`](#pitline-bridge-artifact-show), [`add`](#pitline-bridge-artifact-add), [`update`](#pitline-bridge-artifact-update), [`fetch`](#pitline-bridge-artifact-fetch).

### pitline bridge artifact list

List artifacts.

```sh frame="none"
pitline bridge artifact list [OPTIONS]
```

- `--session <SESSION>`: Only artifacts of this session.
- `--include-hidden`: Include archived artifacts.

### pitline bridge artifact show

Show one artifact and its versions.

```sh frame="none"
pitline bridge artifact show [OPTIONS] <ARTIFACT_ID>
```

- `--version <VERSION>`: Only this version.

### pitline bridge artifact add

Publish a file or folder as a new artifact.

```sh frame="none"
pitline bridge artifact add [OPTIONS] --title <TITLE> <PATH>
```

- `--title <TITLE>`: The title to show.
- `--kind <KIND>`: report, doc, mockup, image, data, plan or other.
- `--entry <ENTRY>`: For a folder: the file to open.
- `--label <LABELS>`: A label.
- `--review`: Mark it “Needs review”.
- `--note <NOTE>`: A line about this version.

### pitline bridge artifact update

Publish a new version of an artifact.

```sh frame="none"
pitline bridge artifact update [OPTIONS] <ARTIFACT_ID> [PATH]
```

- `--title <TITLE>`: The title to show.
- `--no-review`: Clear the “Needs review” mark.
- `--entry <ENTRY>`: For a folder: the file to open.
- `--label <LABELS>`: A label.
- `--review`: Mark it “Needs review”.
- `--note <NOTE>`: A line about this version.

### pitline bridge artifact fetch

Copy the files of an artifact into a folder.

```sh frame="none"
pitline bridge artifact fetch [OPTIONS] --out <OUT> <ARTIFACT_ID>
```

- `--out <OUT>`: Where to write the result.
- `--version <VERSION>`: Only this version.

### pitline bridge ask

Ask the person a question in Inbox

```sh frame="none"
pitline bridge ask [OPTIONS] [QUESTION]
```

- `[QUESTION]`: Single question prompt (mutually exclusive with --questions-json)
- `--header <TEXT>`: Short category header chip (single-question mode)
- `--description <TEXT>`: Extra context shown beneath the prompt (single-question mode)
- `--option <SPEC>`: Repeatable choice (`Label` or `Label::Description`)
- `--recommended <LABEL>`: Mark a matching `--option` label as recommended (visual badge only)
- `--multi`: Allow selecting multiple options
- `--no-free-text`: Disable the free-text "Other" input box
- `--questions-json <JSON_OR_DASH>`: Full structured JSON array of 1..=6 questions (`-` reads stdin)
- `--wait`: Wait inline for the person's answer (default: async)
- `--no-wait`: Return immediately and receive the answer asynchronously (default)
- `--timeout <SECS>`: Wait timeout in seconds when --wait is set (default 300; 0 = up to 7d)
- `--cancel-on-timeout`: On timeout with --wait, expire/cancel the question instead of detaching to async
- `--supersedes <SUPERSEDES>`: Replace this open question of the same asking session
- `--idempotency-key <ID>`: Caller idempotency key to prevent duplicate Inbox cards on retries. If the outcome is unknown, ask the same question again with the key you were given [aliases: --question-id]

### pitline bridge launch

Start a child from a configured Pitline preset

```sh frame="none"
pitline bridge launch [OPTIONS] <PRESET>
```

- `-C, --cwd <CWD>`: The folder to work from.
- `--name <NAME>`: Name for the new agent.
- `--prompt <PROMPT>`: The first task.
- `--option <KEY=VALUE>`: A launch option, `key=value`; repeatable.
- `--mode <MODE>`: How the agent starts. [default: default] [possible values: default, chat, foreground]

### pitline bridge close

Close a child launched by this peer

```sh frame="none"
pitline bridge close [OPTIONS] <AGENT>
```

- `--wait`: Wait for the result.
- `--timeout <MS>`: Give up after this long.

### pitline bridge approvals

List what waits for an answer.

```sh frame="none"
pitline bridge approvals [OPTIONS]
```

### pitline bridge usage

Show usage, or quotas with --quotas.

```sh frame="none"
pitline bridge usage [OPTIONS]
```

- `--quotas`: Show quotas instead of usage.

### pitline bridge peers

List the peers of this bridge.

```sh frame="none"
pitline bridge peers [OPTIONS]
```
