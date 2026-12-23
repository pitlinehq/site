---
title: Notifications and approvals
description: "Approve tool requests from external Claude sessions in your browser, and check for waiting approvals from a script."
---

Opt-in browser notifications tell you when an agent stops for you.

## Optional approvals for external Claude sessions

Install Claude hooks, then set `remote_approval = "on"` at the top level of your [Pitline configuration](/docs/configuration/) and restart the daemon with `pitline install-service --yes`. Start a fresh Claude session after installing the hooks.

```sh title="Install Claude hooks"
pitline integration install claude
```

This opt-in lets supported tool requests wait for a browser decision. If no decision arrives within ten minutes, control returns to Claude’s own permission flow. Some prompts, including plan approval in affected Claude versions, still need a response in Claude’s terminal. External Codex and Grok hooks are observational and do not grant browser approval control.

## Waiting approvals from a script

Check whether any requests are waiting for a decision. The command exits with status 1 while any approvals are pending.

```sh title="Waiting approvals from a script"
pitline approvals
```
