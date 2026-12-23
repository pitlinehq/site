---
layout: ../../layouts/Page.astro
title: Use Claude Code and Codex together
description: "Run Claude Code and Codex on one repository: separate worktrees, shared instructions, handing work from one to the other, and one reviewing the other's changes."
checked: 2026-12-23
---

Put Claude Code and Codex in separate Git worktrees, let both read the same `AGENTS.md`, and hand work over as a commit plus a short note. The most useful habit is to let one review what the other wrote. You need nothing but Git for this; Pitline adds one place to see and answer both.

## Why run both

- **A second pair of eyes.** A different model has not seen the first one's reasoning, so it reads the change fresh.
- **Two separate limits.** Claude Code and Codex use separate accounts and subscriptions. When one is used up, the other can go on.
- **Two approaches to one problem.** Give both the same hard task in two worktrees and keep the better result.

It also costs more: two subscriptions, two sets of permissions to look after, and more to review. If one agent does the job, stay with one.

## Set up one repository for both

1. **Share the instructions.** Codex [reads `AGENTS.md`](https://learn.chatgpt.com/docs/agent-configuration/agents-md) before it starts. Claude Code 2.1.277 or later [reads `AGENTS.md` too](https://code.claude.com/docs/en/memory#agents-md), as long as there is no `CLAUDE.md` in the folder or above it. If you have a `CLAUDE.md`, put this line in it:

   ```text
   @AGENTS.md
   ```

2. **Make one worktree for each:**

   ```sh frame="none"
   git worktree add ../acme-api-claude -b orders-currency
   git worktree add ../acme-api-codex -b document-errors
   ```

3. **Start each agent in its own folder:**

   ```sh frame="none"
   cd ../acme-api-claude && claude
   ```

   ```sh frame="none"
   cd ../acme-api-codex && codex
   ```

4. **Set permissions in both.** They don't share them. Claude Code uses [permission rules](https://code.claude.com/docs/en/permissions). Codex uses a [sandbox and approvals](https://learn.chatgpt.com/docs/permission-modes), and [rules](https://learn.chatgpt.com/docs/agent-configuration/rules) for commands outside the sandbox.

## Hand work from one to the other

The two don't read each other's conversations. Git carries the code, so only the reasons need writing down.

1. Ask the first agent to finish cleanly:

   ```text
   Commit what works. Then write HANDOVER.md: the goal, what is done,
   what is left, what you tried that failed, and how to run the tests.
   At most 30 lines.
   ```

2. Start the second agent in the **same worktree**, after the first has stopped. Two agents should never edit one folder at the same time.
3. Begin with:

   ```text
   Read HANDOVER.md and the last three commits. Tell me what you
   would do next before you change anything.
   ```

4. Delete `HANDOVER.md` before you merge.

## Let one review the other

A reviewer should see the change and the goal, and change nothing.

**Codex reviews Claude's work.** In Claude's worktree, use Codex's own [review command](https://learn.chatgpt.com/docs/developer-commands?surface=cli):

```sh frame="none"
codex review --uncommitted
```

For a finished branch, use `codex review --base main`. Inside a Codex session, `/review` offers the same choices and [doesn't change your files](https://learn.chatgpt.com/docs/code-review).

**Claude reviews Codex's work.** Open `claude` in Codex's worktree and run [`/code-review`](https://code.claude.com/docs/en/code-review-local). It covers the branch and uncommitted changes. Add `--fix` only if you want Claude to apply its findings.

Then:

1. Ask for bugs only, with file and line. Style comments drown the real ones.
2. Give the findings to the agent that wrote the code, and let it check each one before it fixes anything. Reviewers are wrong too.
3. Stop after one or two rounds. Run the tests and read the change yourself.

## Do it with Pitline

Pitline shows Claude Code and Codex sessions side by side in your browser, with one Inbox for what waits. You install and sign in to both agents yourself, and Pitline uses those accounts.

1. [Install Pitline](/install/), then choose **＋ Agent**. Start `Claude · JSON stream` in one worktree and `Codex · JSON stream` in the other.
2. Answer both from the **Inbox** with **Approve** or **Deny**, on the computer or [from your phone](/guides/agents-over-tailscale/).
3. When Claude is done, start a Codex review in its worktree and get the answer in your terminal:

   ```sh frame="none"
   pitline launch codex --chat -C ../acme-api-claude --name "Review" --prompt "Review the uncommitted changes. Change nothing. Report bugs only, with file and line." --wait
   ```

   The command waits up to 10 minutes and prints the reviewer's last message.

4. Check how much of each subscription is left:

   ```sh frame="none"
   pitline usage --quotas
   ```

An agent can also ask the other one by itself. [Let one agent start others](/guides/agents-that-start-agents/) shows how, with every command.

Without Pitline you can do all of this in two terminals. If you only look at two agents now and then, that is enough.

Next: [run several agents at once](/guides/run-several-coding-agents/) or see [other tools that run both](/compare/).
