---
title: Use Pitline from your phone
description: "Open Pitline on your phone over a private Tailscale or WireGuard network, with a sign-in token."
sidebar:
  label: Phone access
---

Your phone connects directly to the computer running Pitline. A private Tailscale or WireGuard network can connect them without opening a public port. Keep the computer awake and restrict access to your own devices with the network’s access controls.

1. Set up the private network on both devices. Find the computer’s private network IP address.
2. Bind Pitline to the computer’s private network IP with a sign-in token, as shown below. Replace the example IP with your computer’s address. An installed, running service restarts to apply the change; otherwise it applies the next time Pitline starts. Running `pitline install-service` and choosing **My devices on a private network** does the same; it then asks for the **Address to listen on** and suggests your Tailscale IP when one is detected.
3. Print the sign-in token.
4. On your phone, open `http://YOUR-COMPUTER-PRIVATE-IP:7337`. Paste the token into the sign-in form and choose **Sign in**. Keep the token private: it grants control of Pitline.

```sh title="Listen on your private IP — replace the IP"
pitline bind 100.101.102.103:7337 --auth token
```

```sh title="Get your sign-in token"
pitline token
```

The badge at the top of the sidebar always shows who can open it: **Local only**, **Network · login**, or **Network · no login**. To go back to this computer only, without sign-in, run `pitline bind 127.0.0.1:7337 --auth off`.

Pitline serves plain HTTP. The private network supplies transport encryption between its devices; token authentication controls access to the app. Choosing a port such as `8443` does not enable HTTPS. For access outside an encrypted private network, use a properly configured HTTPS reverse proxy and keep token authentication enabled.

A bind address of `0.0.0.0` listens on every IPv4 interface, including LAN interfaces. With authentication off, every reachable client can control sessions. Bind to the intended private address and enable authentication before connecting from another device.

After binding only to the private address, use that address on the computer too; the loopback URL will no longer be listening. Hosted relay access, native mobile apps and push notifications remain planned. Phone access today is through the browser.
