---
title: Terminals
description: "Use plain shells in your browser, run Pi and other terminal tools, and learn what survives when you reconnect."
---

Terminals holds plain shells, organised into workspaces, tabs and panes, that you can use from your browser. A terminal running an agent is listed under Agents instead, as that agent’s Terminal tab, and the shell returns to Terminals when the agent exits.

```sh title="Create a plain terminal"
pitline new -t "Terminal" -- bash
```

## Pi and other terminal tools

Ordinary terminals can run Pi and other CLIs. Pi’s optional extension adds lifecycle monitoring to its terminal sessions; this is separate from the Chat integrations above. Install the extension, then start a fresh Pi session:

```sh title="Install Pi lifecycle integration"
pitline integration install pi
```

Other CLIs remain accessible through their terminals, with approximate activity detection where available.

## What survives reconnecting?

Closing a browser tab does not stop the session. Reopen Pitline to reconnect while your computer and the session remain running. Native terminal sessions can survive a Pitline daemon restart when the separate keeper service is healthy; they do not survive a computer reboot or keeper shutdown. Agent-process recovery depends on the integration.

Retained Chat history can be replayed; it is subject to local retention settings. The active terminal viewer controls its size, so opening a pane on your phone can resize the terminal.
