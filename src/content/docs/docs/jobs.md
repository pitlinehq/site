---
title: Background jobs
description: "Run tests, builds and dev servers as background jobs that keep going when an agent or Pitline restarts, then read their logs and results."
---

A background job is a command that Pitline runs and watches for you or an agent. It keeps going when the agent's turn ends and when Pitline restarts, and the agent that started it is told when it finishes.

## Run a command

From an agent's session or your own shell, in your project:

```sh title="Run the tests in the background"
pitline job run --name tests --timeout 30m -- npm test
```

It prints the name, the id and where the log is. Everything after `--` is the command. For pipes or redirection, wrap it in a shell: `-- sh -c 'npm test | tee out.txt'`.

Agents use this when they know about it. [Install the skill](/docs/agent-tools/) and ask, for example: "Run the full test suite as a Pitline job and carry on with the docs."

## See how it went

```sh frame="none"
pitline job ls
pitline job logs tests --tail 50
pitline job wait tests
```

`job ls` in your own shell shows the jobs of all agents. Inside an agent it shows only its own; add `--all` for the rest. In the browser, the jobs of an agent are listed under its conversation. `job wait` returns when the job ends, with a line such as `ok (42s)`.

![A conversation with its background jobs listed below: two run and one has ended, each with a Logs button](../../../assets/shots/jobs-desktop.webp)

*Sample sessions.*

## Run a dev server

A service has no time limit and tells the agent only when it crashes. `--ready-pattern` waits until the log shows that it is ready:

```sh title="Start a dev server and wait until it answers"
pitline job run --service --name dev --ready-pattern "Local:.*http://" -- npm run dev
```

It returns with the matching line, so an agent knows the address before it goes on. Change the pattern to a line your server prints.

## Stop and remove

```sh frame="none"
pitline job stop dev
pitline job rm dev
```

`rm` deletes the record and the log of a job that has ended.

## Limits

- A job survives a restart of Pitline. It does not survive a reboot or a restart of the [keeper](/docs/terminals/#what-survives), and is then marked `interrupted`.
- A service stops when the agent that started it is archived or closed. An ordinary job keeps running. `--on-owner-archive` changes this.
- On Linux with systemd, a job may use 40 GB of memory and 8 GB of swap by default. Change it for one job with `--memory-max 8G`, or for all in the [configuration](/docs/configuration/#limit-memory-for-jobs).
- To pass an API key, use `--secret` and not the command line. See [Secrets for agents](/docs/secrets/).

Next: [run something at a set time](/docs/schedules/), or see [every option](/docs/cli/#pitline-job-run).
