---
title: Artifacts
description: "Review reports, plans, mockups and data that agents hand you: open them in the browser, comment on a line or area, and approve or ask for changes."
---

An artifact is a file or folder an agent hands to you for reading, such as a report, a plan, a mockup or a data file. You open it in Pitline, comment on it, and approve it or ask for changes. New versions stay under the same link.

## Ask an agent for one

The agent needs to know how, so [install the skill](/docs/agent-tools/) first. Then ask:

```text title="Paste into an agent"
Compare the three caching options for this service.
Write the comparison as one HTML page and share it with
me as a Pitline artifact for review.
```

This is the command the agent runs:

```sh title="Inside an agent's session"
pitline artifact add caching.html --title "Caching options" --kind report --review
```

A link appears in the conversation, and the artifact is listed under **Artifacts** in the sidebar.

## Review it

1. Open **Artifacts** and choose the artifact. The **Needs review** filter shows what waits for you.
2. Read it. To comment, select text or choose **Pick point or region**. The comment goes to the agent that made it, which can reply in the same thread.
3. Choose **Approve & notify agent**, **Request changes**, or **Mark reviewed** if no answer is needed.

![A plan open for review, with the buttons Mark reviewed, Approve & notify agent and Request changes above it and one comment on the right](../../../assets/shots/artifact-review-desktop.webp)

*Sample sessions.*

When the agent makes a new version, it appears under the same link and the older ones stay in the list.

## Keep or clean up versions

A replaced version is deleted after 7 days, unless it has comments. The latest version stays. To keep every version of one artifact, choose **Retention** in its view, or let the agent run:

```sh title="Replace ARTIFACT_ID"
pitline artifact retention ARTIFACT_ID keep-all
```

**Archive** takes an artifact out of the list.

## Limits

- Only an agent can add an artifact, from inside its session. In your own shell the command is refused.
- One version can have up to 2,000 files and 100 MB. Both can be changed in the [configuration](/docs/configuration/#allow-larger-artifacts).
- An HTML page opens in a sandboxed frame, so it cannot control Pitline.
- Artifacts are stored on your computer. The link works only for devices that can [open your Pitline](/docs/phone-access/).

Next: [start a helper that reviews the work](/docs/teams/), or see [every artifact command](/docs/cli/#artifacts).
