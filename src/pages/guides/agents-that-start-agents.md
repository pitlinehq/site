---
layout: ../../layouts/Page.astro
title: Let one agent start and wait for others
description: "A worked example with Pitline: a lead agent starts a writer and a reviewer, waits for each, reads the result and closes both. Every command and its output."
checked: 2026-12-23
---

An agent in Pitline can start another agent with one command, wait for it and read its answer. In this example a lead agent has one helper write a page and a second one review it, then merges the result.

If all your agents are Claude Code, look at its own tools first. [Subagents](https://code.claude.com/docs/en/sub-agents) work inside one session, and [agent teams](https://code.claude.com/docs/en/agent-teams) are experimental and off by default. Codex has [subagents](https://learn.chatgpt.com/docs/agent-configuration/subagents) too. Use Pitline when the helper should come from another vendor, or when you want to open, follow and answer each helper yourself.

## Prepare the lead

1. [Install Pitline](/install/) and teach your agents its commands:

   ```sh frame="none"
   pitline skill install
   ```

   Agents read this the next time they start.

2. Choose **＋ Agent** and start the lead, for example `Claude · JSON stream`, in your repository.
3. Give it the job:

   ```text
   I want a page docs/errors.md that lists every error code of this
   API. Use Pitline: start a Codex helper in a new worktree to write
   it, then a second one to review it. Wait for each and read the
   result. Check the findings yourself, merge, and close both.
   ```

The rest of this page is what the lead then runs. You can also paste the commands to it one by one.

The helpers use your own agent accounts and count towards your limits. The new worktree has to be inside one of your [launch roots](/docs/configuration/), or the start is refused.

## 1. Start the writer

```sh frame="none"
cd ~/code/acme-api
git worktree add ../acme-api-errors -b document-errors
pitline launch codex --chat -C ../acme-api-errors --name "Document errors" --prompt "Read src/ and write docs/errors.md: every error code the API returns, with its cause. Do not commit. End with a summary of at most 10 lines."
```

`launch` returns at once and prints the id of the helper:

```text
session  01MAGTVC6ZH8Y0E9QBXF505FTX
```

`--chat` starts the helper as a conversation without a terminal. The lead moves to **Teams**, with the helper below it.

A good prompt says what to write, what not to do and how long the answer may be. The helper knows only what is in the prompt and in the repository.

## 2. Wait for it

```sh frame="none"
pitline agent wait 01MAGTVC6ZH8Y0E9QBXF505FTX --timeout 30m
```

```text
01MAGTVC6ZH8Y0E9QBXF505FTX  idle
```

The command returns when the helper is idle, done, stopped, failed or blocked. **Blocked** means that it waits for you: open the **Inbox** and choose **Approve** or **Deny**. Without `--timeout` it gives up after 10 minutes and exits with 1; the helper goes on working.

With several helpers, wait for all of them, or for the first one:

```sh frame="none"
pitline agent wait --children
pitline agent wait --children --any
```

## 3. Read the result

```sh frame="none"
pitline agent read 01MAGTVC6ZH8Y0E9QBXF505FTX --last 1
```

```text
agent 01MAGTVC6ZH8Y0E9QBXF505FTX (idle) Document errors

[2026-12-23 06:54:07Z] assistant
I wrote docs/errors.md with the one error code found in src/. Nothing is committed.
```

Look at the files as well, not only at the summary:

```sh frame="none"
git -C ../acme-api-errors status --short
```

```text
?? docs/
```

## 4. Start a reviewer and wait in one step

```sh frame="none"
pitline launch codex --chat -C ../acme-api-errors --name "Review errors page" --prompt "Review the uncommitted changes in this worktree. Change nothing. Report problems only, with file and line." --wait
```

`--wait` does steps 1 to 3 in one command. It prints the id, the status and the last message:

```text
session  01MAGTVFZFF8CMVKXSA3QEW9W8
01MAGTVFZFF8CMVKXSA3QEW9W8  idle
One finding: docs/errors.md does not say which header carries the API key. No other problems found. I changed nothing.
```

To ask the same reviewer again after a fix, send a message and wait for the answer:

```sh frame="none"
pitline agent send 01MAGTVFZFF8CMVKXSA3QEW9W8 "Please review the uncommitted changes again." --wait
```

## 5. Close, merge and clean up

```sh frame="none"
pitline agent close 01MAGTVFZFF8CMVKXSA3QEW9W8
pitline agent close 01MAGTVC6ZH8Y0E9QBXF505FTX
```

```text
closed 01MAGTVFZFF8CMVKXSA3QEW9W8 Review errors page
```

Closing ends the helper and takes its card off the list. The conversation is kept. A helper that is still working is not closed; add `--wait` to close it when it is done.

Then merge and remove the worktree:

```sh frame="none"
cd ../acme-api-errors
git add docs/errors.md
git commit -m "Document API errors"
cd ../acme-api
git merge document-errors
git worktree remove ../acme-api-errors
git branch -d document-errors
```

## Who may do what

- **You** can run `launch`, `wait`, `read` and `send` from your own shell too. The new agent then belongs to you and not to a lead.
- **`close` is for the lead only.** From your shell it is refused; use the card's menu in the browser.
- **Permission checks stay on.** `launch` refuses options that turn them off. Only you can set those, in the browser. Without the [login](/security/#who-can-open-pitline), Pitline can't tell whether you or an agent uses the page.
- **You see everything.** Open a helper from **Teams** to read along, send it a message or stop it.

## Keep it under control

- Start with one helper. Add more only when their tasks don't touch the same files.
- One helper per worktree that writes. A reviewer may share the worktree once the writer has stopped.
- Tell the lead how often to go back and forth, for example "at most two review rounds".

*The output above is from a sample Pitline whose Codex was a stand-in with prepared answers. The commands, ids and status lines are real; your agent's text will differ.*

Next: [all team commands](/docs/teams/) or [use Claude Code and Codex together](/guides/claude-code-and-codex-together/).
