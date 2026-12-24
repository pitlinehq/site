---
title: Secrets for agents
description: "Give an agent an API key or password through a form in the Inbox instead of the chat, choose how long it is kept, and know what this protects."
sidebar:
  label: Secrets
---

When an agent needs a key or a password, it can ask with a form in your Inbox. You fill it in there, and the agent uses the value in a command without it appearing in the conversation.

:::caution
This prevents accidents, not attacks. It keeps a key out of chats, logs and command lines. A hostile program that runs under your user could still get at it. Give agents keys with as few rights as possible.
:::

## Answer a request

1. Open the request in the **Inbox**. It shows which agent asks, for what, and why.
2. Paste the value into the masked field. Under **Options** you can change who may use it and how long it is kept.
3. Choose **Submit**, or **Decline**.

## Have an agent ask

With [the skill](/docs/agent-tools/) installed, tell the agent: "Ask me for the API key with a Pitline secret request." It runs this:

```sh title="Inside an agent's session"
pitline secret request STAGING_API_KEY --title "Staging API key" --purpose "Run the integration tests" --keep day --scope project
```

And then uses the key like this:

```sh title="Inside an agent's session"
pitline secret exec --env API_KEY=STAGING_API_KEY -- npm run test:integration
```

The command gets the value as `API_KEY`. If it prints the value, Pitline shows `[secret:STAGING_API_KEY]` in its place.

## Store one yourself

```sh frame="none"
pitline secret set STAGING_API_KEY --scope global --purpose "Integration tests"
```

It asks for the value without showing it. Then list or delete what is stored; values are never shown:

```sh frame="none"
pitline secret ls
pitline secret rm STAGING_API_KEY
```

The same is in **Settings** under **Agent Secrets**.

## Choose who can use it and for how long

| Scope | Who can use it |
| --- | --- |
| `session` | The agent that asked |
| `team` | Its team |
| `project` | Agents in the same project |
| `global` | Every agent |

`--keep` is `once`, `day` or `forever`. If the agent names neither, the value is only for that agent and is removed when the agent is done with it, when it is archived, or after 24 hours.

## Limits

- Values are encrypted on disk. The key is a file on the same disk that only you and an administrator can open. If you share the computer, also [turn on the login](/security/#what-is-stored-and-where).
- An agent that may run commands can also use a secret it has access to. The form decides who gets it, not what it is used for.
- Hiding the value works on the output of the command. If a program writes the value to a file, it is in that file.
- Secrets are switched off while Pitline is open to a network without login.

Next: [jobs with a secret](/docs/jobs/), or see [every secret command](/docs/cli/#secrets).
