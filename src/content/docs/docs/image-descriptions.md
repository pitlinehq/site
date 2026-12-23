---
title: Image descriptions
description: "Have up to eight images described or compared from the command line. The images are sent to OpenAI, or to one of your agents if that fails."
---

`pitline vision` describes images as text, so an agent can sort through many screenshots or work with a model that cannot see images.

:::caution
The images are sent to OpenAI, with the login of your Codex installation. If that is not possible, Pitline starts a hidden helper agent, and the images go to that agent's provider. Do not use this for images that may not leave your computer.
:::

## Describe images

```sh frame="none"
pitline vision before.png after.png --describe full
```

The answer is JSON with one description per image, and it names the route that was used. You need Codex installed and signed in, or another agent that can read images.

## Ask a question

```sh frame="none"
pitline vision checkout.png --question "Is the total visible without scrolling?"
```

## Look closer or compare

```sh title="Only one area: x, y, width, height in pixels"
pitline vision checkout.png --region 0,600,800,400
```

```sh title="What changed between two images"
pitline vision before.png after.png --compare
```

For answers in a fixed shape, pass a JSON Schema file with `--schema`.

## Avoid the direct call to OpenAI

This makes Pitline always use a helper agent. The images then go to the provider of that agent, which may still be OpenAI:

```toml title="config.toml"
[vision]
direct = false
```

## Limits

- 1 to 8 images: PNG, JPEG, WebP or GIF, up to 20 MB each and 40 MB together.
- Very large images are made smaller before they are sent. Use `--region` for fine detail.
- It uses your subscription.
- A description can be wrong. Look at the image yourself before you decide something important.

Next: [tools for your agents](/docs/agent-tools/), or see [every option](/docs/cli/#images).
