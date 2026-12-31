---
layout: ../../layouts/Page.astro
title: Run coding agents on a Linux server or VPS
description: "Run Claude Code, Codex, Grok, Antigravity or OpenCode on a headless Linux VPS or home server with systemd linger, Tailscale or SSH, and one browser Inbox."
checked: 2026-12-31
---

A headless Linux VPS or home server stays awake after your laptop closes, so long agent runs and background jobs keep working. Running Pitline there as a user service lets you start, steer, and approve Claude Code, Codex, Grok, Antigravity, or OpenCode from a browser on your laptop or phone without keeping SSH terminals open.

## What you need

- **A non-root Linux user with `systemd` user services.** Pitline refuses to run as `root` unless you pass `--allow-root`. Create and use a normal user account on the server.
- **x86-64 Linux** with glibc 2.35 or newer for the standard build; on older systems the installer picks the static `linux-musl` build automatically. Linux ARM64 builds are also published, though we haven't tested them on real ARM hardware yet.
- **At least one coding agent CLI installed and signed in on the server:** [Claude Code](https://code.claude.com/docs/en/setup), [Codex](https://learn.chatgpt.com/docs/codex/cli), [Grok](https://docs.grok.com/build/overview), [Antigravity](https://antigravity.google/docs/install/?tab=cli), or [OpenCode](https://opencode.ai/docs/). Pi can also run in a [Pitline terminal](/docs/terminals/).

## 1. Install Pitline on the server

Sign in to your server over SSH as your normal user and run the [shell installer](/install/):

```sh frame="none"
curl --proto '=https' --tlsv1.2 -LsSf https://github.com/pitlinehq/releases/releases/latest/download/pitline-installer.sh | sh
```

The installer checks a SHA-256 checksum and places `pitline` in `~/.local/bin`. Open a new shell (or source your shell startup file), then verify that it is on your `PATH`:

```sh frame="none"
command -v pitline
```

## 2. Start the background service and turn on linger

Install Pitline's two `systemd` user services (`pitline.service` and `pitline-keeper.service`):

```sh frame="none"
pitline install-service
```

When it asks **Who can open Pitline?**, press Enter for **Only this computer** first. You can open it to your private network in step 4.

`pitline install-service` also tries to enable systemd lingering so the services start at boot and stay alive after your SSH session disconnects. If the server refuses, turn lingering on explicitly:

```sh frame="none"
loginctl enable-linger
```

If that needs elevated rights on your VPS, run `sudo loginctl enable-linger "$USER"`. Without `systemd`, you can run `pitline run` inside a terminal instead, though terminals then end when Pitline stops. See [how to keep coding agents running](/guides/keep-agents-running/#on-a-linux-server) for what survives restarts and disconnects.

## 3. Point Pitline at your repositories

On first start, Pitline adds `~/code` as a launch root if that folder exists, or your home folder otherwise. If your projects live somewhere else on the server, add one or more `[[launch_roots]]` blocks to `~/.config/pitline/config.toml` (see [Configuration](/docs/configuration/#add-project-folders)):

```toml title="config.toml"
[[launch_roots]]
id = "projects"
label = "Server projects"
path = "~/projects"
max_depth = 3
include_plain = true
```

Restart the service so it picks up the new roots:

```sh frame="none"
pitline install-service --yes
```

Your open terminals and background jobs stay running through the restart because `pitline-keeper.service` holds them.

## 4. Reach Pitline safely from your laptop or phone

Never expose Pitline on a public VPS IP address. Pick one of these two private paths.

### Option A: Tailscale or WireGuard with token login (recommended for laptop and phone)

Install Tailscale or WireGuard on the server and on your laptop and phone, then bind Pitline to the server's private address with login required:

```sh frame="none"
tailscale ip -4
pitline bind 100.101.102.103:7337 --auth token
pitline token
```

Replace `100.101.102.103` with your server's private address. `pitline bind` restarts the installed service automatically. Open `http://100.101.102.103:7337` in your browser, paste the token, and sign in.

For Tailscale access rules, optional HTTPS via Tailscale Serve, and rotating a lost phone's token, follow [Reach your coding agents over Tailscale](/guides/agents-over-tailscale/) or [Phone and other devices](/docs/phone-access/).

### Option B: SSH port forwarding (laptop only, no VPN)

If you only need access from your laptop and don't want a VPN on the server, leave Pitline bound to loopback (`127.0.0.1:7337`). If anyone else has shell access on that server, turn on token login on loopback too:

```sh frame="none"
pitline bind 127.0.0.1:7337 --auth token
pitline token
```

Then forward port `7337` from your laptop:

```sh frame="none"
ssh -L 7337:127.0.0.1:7337 user@your-server
```

Open `http://127.0.0.1:7337` in your laptop's browser. Because browsers treat `127.0.0.1` as a secure context, desktop browser notifications also work over an SSH tunnel without an HTTPS proxy.

## 5. Verify the setup

Run `pitline doctor` on the server:

```sh frame="none"
pitline doctor
```

You should see check marks beside `keeper`, `daemon`, and `local server`, along with the config path and current access badge.

If you run agents on more than one server—or on both a laptop and a VPS—you can pair the secondary machines into one Pitline dashboard and one Inbox. See [Agents on several computers](/docs/several-computers/).

## Security and limits

- **Never bind to `0.0.0.0` or a public VPS IP.** Pitline serves plain HTTP, and anyone who can open it can run commands as your server user. Keep port `7337` closed in your VPS firewall and reach Pitline only through Tailscale/WireGuard, SSH forwarding, or your own HTTPS reverse proxy with `--auth token`. See [Security](/security/) for everything that leaves the machine and how tokens and file permissions work.
- **No Docker image for Pitline itself.** Pitline runs directly as a Linux user service alongside your installed agent CLIs. (Docker or Podman is only needed if you turn on containerized [agent browsers](/docs/agent-browsers/).)
- **No phone push notifications or native app yet.** On a phone, you open Pitline in the browser to check the Inbox. Desktop browser notifications work while a Pitline tab stays open on `localhost` or HTTPS.
- **License and source.** Pitline's binaries are free under Apache-2.0; the source code is private.

Next: [reach your coding agents over Tailscale](/guides/agents-over-tailscale/), [keep coding agents running](/guides/keep-agents-running/), or [manage agents on several computers](/docs/several-computers/).
