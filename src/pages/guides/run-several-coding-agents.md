---
layout: ../../layouts/Page.astro
title: How to run several coding agents at once
description: "Keep up with four to six coding agents: a Git worktree and one clear task each, a list that shows who is waiting for you, and a review step before merging."
checked: 2026-12-23
---

Give every agent its own Git worktree and one task that can be checked, and use one screen that shows which agent is waiting for you. Git and the agents' own tools cover most of this. Pitline helps when the agents come from different vendors or when you want to answer them from a browser.

## Give each agent its own folder

Two agents that edit the same folder overwrite each other's work. A [Git worktree](https://git-scm.com/docs/git-worktree) is a second working folder of the same repository, on its own branch.

1. In your repository, make one worktree per task:

   ```sh frame="none"
   git worktree add ../acme-api-errors -b document-errors
   ```

2. Install dependencies there. A new worktree has only the files that are in Git, so `node_modules` and `.env` are missing.
3. Start the agent in that folder.
4. See all worktrees at any time:

   ```sh frame="none"
   git worktree list
   ```

Git refuses to check out one branch in two worktrees unless you force it, so two agents don't end up on the same branch by accident. Ports, databases and caches are still shared: give each agent its own port if it starts a dev server.

Several agents can make the worktree for you:

| Agent | How |
| --- | --- |
| Claude Code | [`claude --worktree feature-auth`](https://code.claude.com/docs/en/worktrees). Sessions sent to the background [move into a worktree before they edit](https://code.claude.com/docs/en/agent-view#how-file-edits-are-isolated). |
| Codex CLI | [`/worktree`](https://learn.chatgpt.com/docs/developer-commands?surface=cli) in a session. In the ChatGPT desktop app, choose [**Worktree**](https://learn.chatgpt.com/docs/environments/git-worktrees) under the message box. |
| Grok | [`Ctrl+W` in its dashboard](https://docs.grok.com/build/features/dashboard) makes new agents start in a worktree. |

## Write tasks you can check

An agent that has to guess will stop and ask, or finish the wrong thing. A task that runs well unattended says:

- **What to change**, and what to leave alone.
- **How to check it:** the test or command that must pass.
- **Where to stop:** for example "do not commit" or "open a draft pull request".
- **What to report:** "end with a summary of at most 10 lines".

For example:

```text
Write docs/errors.md: every error code the API returns, with its
cause. Read src/ only. Do not change code. Do not commit.
End with a summary of at most 10 lines.
```

Pick tasks that touch different files. If two tasks need the same file, run them one after the other. Worktrees keep the edits apart, but the merge still has to bring them together.

Start with two or three agents. Your own reviewing is usually the limit, and usage adds up: Anthropic says ten background agents use your quota [roughly ten times as fast as one](https://code.claude.com/docs/en/agent-view#limitations).

## See which agent is waiting

If all your agents come from one vendor, start with that vendor's own list:

- **Claude Code:** `claude agents` opens [agent view](https://code.claude.com/docs/en/agent-view), a list of background sessions grouped by state, with those that need input near the top. It is a research preview. Sessions open in other terminals appear only after you send them to the background with `/bg`.
- **Codex:** `codex agents` opens a [command center](https://learn.chatgpt.com/docs/developer-commands?surface=cli) to browse chats and switch between them. The ChatGPT desktop app has an [Activity view](https://learn.chatgpt.com/docs/notifications) of chats that are unread, running or waiting for you.
- **Grok:** `grok dashboard` lists [every session by state](https://docs.grok.com/build/features/dashboard), and you can answer permission prompts there.

If you prefer separate terminals, turn on notifications. Claude Code can [ring the terminal bell or run a command](https://code.claude.com/docs/en/terminal-config#get-a-terminal-bell-or-notification) when it needs you. Codex can [run a program](https://learn.chatgpt.com/docs/config-file/config-advanced#notifications) when a turn ends.

Each of these lists shows that vendor's agents.

## Review before you merge

1. Read the agent's summary, then the changes:

   ```sh frame="none"
   git -C ../acme-api-errors status --short
   git -C ../acme-api-errors diff
   ```

   `git diff` leaves out new files. `status` shows them with `??`.

2. Run the tests in that worktree yourself.
3. Ask for a second opinion on bigger changes. Claude Code has [`/code-review`](https://code.claude.com/docs/en/code-review-local) and Codex has [`/review`](https://learn.chatgpt.com/docs/code-review). An agent from another vendor works too: see [Claude Code and Codex together](/guides/claude-code-and-codex-together/).
4. Commit in the worktree, merge, and clean up:

   ```sh frame="none"
   git merge document-errors
   git worktree remove ../acme-api-errors
   git branch -d document-errors
   ```

   `git worktree remove` refuses while there are uncommitted or untracked files, so unfinished work isn't deleted by accident.

Merge one branch at a time and run the tests after each.

## Do it with Pitline

Pitline runs on your own Mac or Linux machine and shows Claude Code, Codex, Grok, Antigravity and OpenCode sessions in one browser page. It is early software. Make the worktree yourself first, as above.

1. [Install Pitline](/install/) and open it.
2. Choose **＋ Agent**, pick for example `Codex · JSON stream`, choose the worktree as the folder, and start it. The folder must be inside one of your [launch roots](/docs/configuration/).
3. Or start it from a terminal:

   ```sh frame="none"
   pitline launch codex --chat -C ../acme-api-errors --name "Document errors" --prompt "Write docs/errors.md: every error code the API returns, with its cause. Do not commit."
   ```

   It prints the id of the new session, and the agent appears under **Agents**.

4. Open the **Inbox**. Approvals and questions from the agents you started here wait there, with the agent, folder and branch. Choose **Approve** or **Deny**.
5. See the same from a terminal:

   ```sh frame="none"
   pitline agents
   pitline approvals
   ```

   `pitline agents` lists every agent with its status and branch. `pitline approvals` lists what waits, and exits with 1 when something does.

Claude Code sessions you started outside Pitline need a [short setup](/docs/approvals/) before you can approve them there. Codex and Grok sessions started elsewhere can be read, but not approved.

## Which one to use

| Your situation | Start with |
| --- | --- |
| All agents are Claude Code | [Agent view](https://code.claude.com/docs/en/agent-view) |
| All agents are Codex | The [ChatGPT desktop app](https://learn.chatgpt.com/docs/app) or `codex agents` |
| Agents from several vendors, one list | Pitline or another [manager for several agents](/compare/) |
| Two agents, both on screen | Two worktrees and two terminals |

Next: [approve requests from your phone](/guides/approve-claude-code-from-your-phone/) or [let one agent start others](/guides/agents-that-start-agents/).
