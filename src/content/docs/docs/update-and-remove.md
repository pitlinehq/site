---
title: Update or remove Pitline
description: "Update Pitline and refresh its service, or remove the services, executable, configuration and local history."
sidebar:
  label: Update and remove
---

## Update

Read [the release notes](https://github.com/pitlinehq/releases/releases), then rerun the [shell installer](/install/) or replace your manual installation with the new archive. Run the commands below to refresh the service and check it:

```sh title="Refresh and check the service"
pitline install-service --yes
pitline doctor
```

The service installer restarts the daemon and leaves an already running keeper in place. Finish critical agent work before updating; structured agent recovery varies by integration.

## Remove

Finish active work first. The following command stops and removes both the daemon and keeper services, ending sessions that rely on them:

```sh title="Stop and remove services"
pitline uninstall-service
```

Then remove the `pitline` executable from the location used by your installer or manual installation; the shell installer uses `~/.cargo/bin/pitline` by default. If you installed agent hooks or the Pi extension, remove the Pitline entries from that agent’s configuration before deleting the executable.

Service removal leaves your configuration and local history on disk. Delete these too if you no longer need them:

- Linux: configuration in `~/.config/pitline/` and local history in `~/.local/share/pitline`.
- macOS: configuration and local history in `~/Library/Application Support/pitline`.
- Shell installer receipt: `~/.config/pitline/pitline-receipt.json`.
