---
title: Permanent agents and team blueprints
description: "Give agents a lasting role with standing instructions, save them as reusable roles, and store a whole team as files you can start again elsewhere."
sidebar:
  label: Team blueprints
---

A helper normally does one task and is closed. If you want the same lead, reviewer or tester every day, make it permanent, give it standing instructions, and save the team as a blueprint. Read [Teams and helpers](/docs/teams/) first.

## Give an agent standing instructions

A **soul** is a Markdown text that stays with an agent, up to 64 KiB. Use it for the job and its rules, not for a single task.

```md title="reviewer.md"
You review code for this team.
Report bugs only, with file and line. No style remarks.
Never change files.
```

Start an agent with it:

```sh frame="none"
pitline launch codex --chat --name "Reviewer" --soul-file reviewer.md --prompt "Say hello and wait for work."
```

To read or change the soul of an agent that already runs, use its id from `pitline agents`:

```sh title="Replace AGENT_ID"
pitline agent soul AGENT_ID
pitline agent soul AGENT_ID --file reviewer.md
pitline agent apply-soul AGENT_ID
```

`agent soul` saves the text and shows `soul_pending true`. `apply-soul` gives it to the agent, which has to be idle. In the browser, the same is under **Soul…** in the header of the session.

## Keep an agent in its team

```sh title="Replace AGENT_ID"
pitline agent lifecycle AGENT_ID permanent --slug reviewer
```

A permanent agent keeps its place in the team and can be part of a blueprint. The slug is a short name used for its files. If it is an idle Claude background job, Pitline wakes it again so messages still reach it: up to 12 jobs that were active in the last 72 hours. `pitline agent lifecycle AGENT_ID worker` undoes it.

At launch, `--permanent --slug reviewer` does the same.

## Save a role

A **role** is a template: which agent, with which options and soul.

```sh frame="none"
pitline role save reviewer --name "Reviewer" --preset codex --option effort=high --file reviewer.md
pitline role ls
```

Then you or an agent can start one:

```sh frame="none"
pitline launch --role reviewer --prompt "Review the last commit."
```

Roles are stored in `roles/` next to your [configuration file](/docs/configuration/#find-the-file). A later change to a role affects new agents only.

## Save a team

1. Make the lead and the helpers you want to keep permanent, as above.
2. Export the team, starting from the lead:

   ```sh title="Replace LEAD_ID"
   pitline team export LEAD_ID --slug api-team --name "API team"
   ```

This writes `teams/api-team/` next to your configuration file: `team.json` with the members, and one Markdown file per soul under `souls/`. Helpers that are not permanent are left out.

To share the team with a project, copy that folder to `.pitline/teams/api-team/` in the repository. Pitline finds it from any folder inside.

## Start a team

First look at the plan. Nothing starts yet:

```sh frame="none"
pitline team up api-team --cwd ~/code/my-api --dry-run
```

Each member is listed with its folder and whether it already exists. Then run it without `--dry-run`:

```sh frame="none"
pitline team up api-team --cwd ~/code/my-api
```

Missing members are started, the lead first. For members that exist, add `--apply` to give idle ones their changed souls. If the team is in the repository's `.pitline` folder, you can leave out `--cwd`.

## Limits

- Only you can save roles, export a team and run `team up`. Agents are refused. Without the [login](/security/#who-can-open-pitline), Pitline can't tell whether you or an agent uses the page.
- A blueprint holds the members, their folders, options and souls. It does not hold conversations.
- Every folder has to be inside your [launch folders](/docs/configuration/#add-project-folders).
- Every member that starts uses your subscription.

Next: [routing rules](/docs/configuration/#choose-agents-by-task), or the [command reference](/docs/cli/#roles-and-team-blueprints).
