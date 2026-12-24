---
title: Schedules
description: "Run a script, message an agent or start a new one at a set time, once or on repeat, then check each run and what happens to missed ones."
---

A schedule does one of three things at a time you choose: runs a command, sends a message to an agent, or starts a new agent with a task. Schedules are kept across restarts of Pitline and reboots.

## Add one in the browser

1. Choose **Schedules** at the bottom of the sidebar, then **+ Schedule**.
2. Give it a name and a time: recurring, or once.
3. Choose what it does and save it.

The screen also shows what will run in the next 24 hours.

![The Schedules screen with a 24-hour timeline and four schedules, each with a switch to turn it off](../../../assets/shots/schedules-desktop.webp)

*Sample sessions.*

## Add one from a shell

Run a command every night at 3:00:

```sh frame="none"
pitline schedule add nightly-tests --cron "0 3 * * *" --run -C ~/code/my-app --timeout 1h -- npm test
```

Start a new agent every Monday at 9:00:

```sh frame="none"
pitline schedule add dependencies --cron "0 9 * * 1" --launch codex -C ~/code/my-app --prompt "List outdated dependencies and what each upgrade would break. Change nothing."
```

Send a message to an agent once, in two hours. Take the id from `pitline agents`:

```sh title="Replace AGENT_ID"
pitline schedule add check-deploy --in 2h --send AGENT_ID "Check whether the deploy finished."
```

Inside an agent's session, `--send me` means the agent itself. Each command prints the id and the next run.

Choose the time with one of these:

| Option | Meaning |
| --- | --- |
| `--cron "0 9 * * 1-5"` | On repeat: minute, hour, day of month, month, day of week |
| `--at "2027-01-15 09:15"` | Once, at a local date and time |
| `--in 2h` | Once, after this long |

Times use the computer's time zone. Add `--tz Europe/Lisbon` for another one.

## Look at the runs

```sh frame="none"
pitline schedule ls
pitline schedule runs nightly-tests
```

Each run has a result, such as `ok` or `failed`. To read what a command printed, take the run's id from that list:

```sh title="Replace RUN_ID"
pitline schedule runs nightly-tests --output RUN_ID
```

## Pause, run now or remove

```sh frame="none"
pitline schedule pause nightly-tests
pitline schedule resume nightly-tests
pitline schedule run-now nightly-tests
pitline schedule rm nightly-tests
```

## Limits

- The computer has to be on and awake. On a Mac you also have to be logged in, because Pitline starts when you log in and ends when you log out. A run missed while it was off is recorded as missed and skipped. With `--catch-up once` it runs once at the next start.
- If the previous run is still going, the new one is skipped.
- The shortest interval is one minute. Shorthands such as `@daily` are not accepted.
- A schedule that cannot start, for example because its folder is gone, is paused until you resume it.
- If an agent made a schedule and you archive that agent, its schedules are paused.
- An agent started by a schedule uses your subscription, and it waits in the [Inbox](/docs/approvals/) if it needs permission.

Next: [background jobs](/docs/jobs/), or see [every option](/docs/cli/#pitline-schedule-add).
