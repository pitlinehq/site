---
title: Browsers for agents
description: "Give each agent its own Chrome in a container, watch and control it live, and decide which of your sign-ins it may use. Needs Docker or Podman."
sidebar:
  label: Agent browsers
---

An agent can have its own Chrome, in a container on your computer, to test a web page or use a site. You can watch it and take over. This is off until you turn it on.

## Turn it on

1. Install [Docker](https://docs.docker.com/get-started/get-docker/) or [Podman](https://podman.io/docs/installation).
2. Add this to your [configuration file](/docs/configuration/#find-the-file):

   ```toml title="config.toml"
   [browser]
   enabled = true
   runtime = "docker" # or "podman"
   ```

3. Restart Pitline and build the browser image. The build downloads Debian packages and Chrome, or Chromium on ARM.

   ```sh frame="none"
   pitline install-service --yes
   pitline browser image build
   ```

Run the image build again from time to time to get browser updates.

## Let an agent use it

With [the skill](/docs/agent-tools/) installed, ask for example:

```text title="Paste into an agent"
Start your Pitline browser, open http://localhost:5173
and check that the sign-up form shows an error for a
wrong email address. Show me a screenshot.
```

The agent runs `pitline browser start` and gets an address that browser tools such as Playwright can connect to. A **Browser** button appears in the header of its session. Open it to see the screen live, click and type.

If the agent meets a sign-in page, it can ask you with `pitline browser sign-in example.com`. You get a request in the Inbox and sign in yourself in the live view.

## Use your own sign-ins

You can import a Chrome profile, so agents reach sites you are signed in to.

:::caution
An agent with your sign-ins can do what you can do on those sites. Make a separate Chrome profile with only the accounts it needs, and import that one.
:::

In **Settings**, open **Agent browsers** and choose **Import from Chrome**. Or close Chrome and use a shell:

```sh title="Replace PROFILE_DIR with a folder from the first command"
pitline browser identity sources
pitline browser identity import work PROFILE_DIR --scope project
```

`--scope` decides who can use it: every agent (`global`), agents in this project, or one team. An agent then starts it with `pitline browser start --identity work`. Each agent works in its own copy, which has the cookies, saved logins and site storage of the profile.

## Limits

- We have not tested agent browsers on a Mac yet.
- Up to 6 browsers run at once. One that is not used for 30 minutes stops. Both can be changed under `[browser]`.
- The container shares your computer's network by default, so agents can reach `localhost`. Set `network = "isolated"` to prevent that.
- It works only on the computer where Pitline runs, not on other computers you connect to it.

Next: [store a password for the agent to fill in](/docs/secrets/), or see [every browser command](/docs/cli/#agent-browsers).
