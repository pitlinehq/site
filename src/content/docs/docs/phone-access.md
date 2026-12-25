---
title: Use Pitline from your phone or another computer
description: "Open Pitline in the browser of a phone, tablet or other computer over Tailscale with a login token. Check who can reach it and add HTTPS."
sidebar:
  label: Phone and other devices
---

A phone, tablet or other computer opens Pitline in its browser, over a private network that connects it to the computer Pitline runs on. The steps say "phone"; they are the same for any of them. This guide uses Tailscale. WireGuard or your home network work the same way with a different address.

Open Pitline in any current browser: Chrome, Edge, Firefox or Safari, on a computer, tablet or phone. We tested v0.1.0 in Chromium, which Chrome and Edge are built on, in Firefox, and in Safari's engine, WebKit, at desktop and phone size. We have not tried every device, or Safari itself.

:::caution
Whoever can open Pitline can run commands as you. Always turn on the login token before other devices can reach it, and never forward the port on your router.
:::

## Connect with Tailscale

1. Install [Tailscale](https://tailscale.com/download) on the computer and on the phone, and sign in to the same network on both.
2. On the computer, find its Tailscale address. It starts with `100.`

   ```sh frame="none"
   tailscale ip -4
   ```

3. Tell Pitline to listen on that address and to ask for a login. Put your address in place of the example:

   ```sh frame="none"
   pitline bind 100.101.102.103:7337 --auth token
   ```

   It answers `Access: Network · login (100.101.102.103:7337)`. If you installed the service, it restarts by itself. If you use `pitline run`, stop it and start it again.

4. Print the token:

   ```sh frame="none"
   pitline token
   ```

5. On the phone, open `http://100.101.102.103:7337` with your address. Paste the token and choose **Sign in**.

On a phone, you now see **Teams**, **Agents**, **Inbox**, **Messages** and **More** at the bottom of the screen. The sign-in lasts until the browser ends its session, so you may have to paste the token again some days later.

From now on use the same address on the computer too. `http://127.0.0.1:7337` no longer answers.

## Check who can open Pitline

The badge at the top of the sidebar shows it at all times. So does `pitline doctor`.

| Badge | Who can open Pitline |
| --- | --- |
| **Local only** | Programs and users on this computer. This is the default. |
| **Network · login** | Devices that can reach the address and have the token. |
| **Network · no login** | Anyone who can reach the address. Turn the login on. |

You change access on the computer, never from the browser.

There is one token and one user. Treat the token like a password: keep it out of chats and screenshots. If other people share your Tailscale network, limit who can reach this computer with [Tailscale's access controls](https://tailscale.com/docs/features/access-control) as well.

## Know what is encrypted

Pitline itself serves plain HTTP. Tailscale and WireGuard encrypt the connection between your devices, so nothing more is needed there. On an ordinary home or office network the connection is not encrypted, and neither is the token you send. Use Tailscale or HTTPS in that case.

## Add HTTPS

You need this for [browser notifications](/docs/approvals/#get-a-notification), dictation with the microphone, and the **Paste** button in a terminal on another device. Browsers allow them only on `localhost` or HTTPS. Pitline has no HTTPS of its own, so a proxy in front of it adds it. With [Tailscale Serve](https://tailscale.com/docs/features/tailscale-serve) (checked December 23, 2026):

1. Let Pitline listen on the computer only, with the login on:

   ```sh frame="none"
   pitline bind 127.0.0.1:7337 --auth token
   ```

2. Add the computer's Tailscale name at the top of your [configuration file](/docs/configuration/#find-the-file):

   ```toml title="config.toml"
   allowed_hosts = ["my-computer.tailnet-name.ts.net"]
   ```

3. Restart Pitline and start the proxy:

   ```sh frame="none"
   pitline install-service --yes
   tailscale serve --bg 7337
   ```

4. Open the `https://` address that Tailscale prints.

The badge says **Local only** in this setup, because Pitline cannot see the proxy. The login still applies. Any other HTTPS proxy works in the same way, as long as its name is in `allowed_hosts`.

## Go back to this computer only

```sh frame="none"
pitline bind 127.0.0.1:7337 --auth off
```

If you used Tailscale Serve, also run `tailscale serve reset`. It clears every Serve rule on this computer.

## When the phone does not connect

- **Nothing loads.** Check that Tailscale is on and connected on both devices, and that the computer is awake. Pitline does not keep it awake.
- **Still nothing.** Run `pitline bind` on the computer. It prints the address Pitline uses. If it says `127.0.0.1`, repeat step 3.
- **The computer is a Mac with its firewall on.** Allow incoming connections for `pitline` under **System Settings > Network > Firewall > Options**.
- **"Pitline does not answer to the name …"** You opened a name, not an IP address. Use the address, or add the name to `allowed_hosts` as above.
- **Login failed.** Run `pitline token` again and paste the whole line.
- **The terminal is narrow on the computer afterwards.** The device you type on sets the size. Choose **Take control** in the terminal on the computer.

Access without a private network, push notifications and phone apps are planned. Today it is the browser.

Next: [answer requests from the Inbox](/docs/approvals/).
