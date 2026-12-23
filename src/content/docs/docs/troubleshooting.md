---
title: Troubleshooting
description: "Fix common Pitline problems: the app will not open, a missing agent or project, and unavailable approval or message controls."
---

## The app will not open

Run `pitline doctor` and check its daemon, keeper and local server results. Confirm the service installation succeeded. Run `pitline bind` to inspect the configured address. For phone access, check that both devices are connected to the private network and its access controls allow the connection.

## The browser shows “Pitline does not answer to the name”

Pitline only answers to IP addresses, `localhost`, and names you list, so other websites cannot reach it through your browser. To open it by a machine or private network name, add the name the message shows to `allowed_hosts` in your [configuration file](/docs/configuration/), for example `allowed_hosts = ["my-computer"]`, then restart Pitline with `pitline install-service --yes`.

## My agent or project is missing

Install and authenticate the agent on the same computer, then rerun `pitline install-service --yes` so the service picks up its executable path. The launch-folder catalog initially searches Git repositories within two levels of `~/code`, if that directory exists, or your home directory otherwise.

Add a launch root to your configuration for another project location, using a unique `id`. This example also lists ordinary folders:

```toml title="Example launch root"
[[launch_roots]]
id = "projects"
label = "Projects"
path = "~/projects"
max_depth = 2
include_plain = true
```

Replace the path with your project directory, restart using `pitline install-service --yes`, and reopen the launch form. Paths outside configured roots are not available to browser launches.

## An approval or message control is unavailable

Check [the agent table](/docs/agents/) and whether Pitline started the session. Terminal is available only when the session runs in a Pitline terminal, and a readable Chat transcript does not imply writable Chat. Use the agent’s own TUI for prompts that its Chat integration cannot resolve.

## I need more help

[Contact support](/contact/) with your OS, Pitline and agent versions, the steps that failed, and relevant `pitline doctor` output. Remove access tokens, credentials and private project content before sharing.
