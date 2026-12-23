---
title: Find your configuration
description: "Find the Pitline configuration file on Linux and macOS, edit its top-level settings and restart the daemon."
sidebar:
  label: Configuration
---

The first run creates a configuration file. Edit the existing file and preserve its other settings:

- Linux: `~/.config/pitline/config.toml`, or `$XDG_CONFIG_HOME/pitline/config.toml` when set.
- macOS: `~/Library/Application Support/pitline/config.toml`.

A custom `PITLINE_CONFIG` overrides this path. Settings such as `bind`, `local_auth` and `remote_approval` belong at the top of the file, before any table headings. Run `pitline install-service --yes` after editing to restart an installed daemon.
