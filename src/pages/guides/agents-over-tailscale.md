---
layout: ../../layouts/Page.astro
title: Reach your coding agents over Tailscale
description: "Open Pitline on your phone through Tailscale, step by step: private address, login token, access rules, optional HTTPS, and what to do if you lose the phone."
checked: 2026-12-23
---

Tailscale puts your computer and phone on one private network, and Pitline listens on the computer's address in that network. Nothing is open to the internet, and Pitline asks for a token before it shows anything.

You need Pitline [installed](/install/) on a Mac or Linux computer. Tailscale has a [free plan for personal use](https://tailscale.com/pricing).

Whoever can open Pitline can run commands as you. That is why this guide uses both locks: the network and the token.

## Connect the phone

1. Install Tailscale on the computer ([all systems](https://tailscale.com/docs/install)) and sign in.
2. Install it on the phone ([iPhone](https://tailscale.com/docs/install/ios), [Android](https://tailscale.com/docs/install/android)) and sign in with the same account. Accept the VPN configuration when the phone asks.
3. On the computer, find its Tailscale address. By default it [starts with `100.` and stays the same](https://tailscale.com/docs/concepts/ip-and-dns-addresses).

   ```sh frame="none"
   tailscale ip -4
   ```

4. Let Pitline listen on that address and ask for a login. Use your address in place of the example:

   ```sh frame="none"
   pitline bind 100.101.102.103:7337 --auth token
   ```

   It answers `Access: Network · login (100.101.102.103:7337)`. An installed service restarts by itself. If you use `pitline run`, stop it and start it again.

5. Print the token:

   ```sh frame="none"
   pitline token
   ```

6. On the phone, open `http://100.101.102.103:7337` with your address, paste the token and sign in.

You now see your agents, with **Teams**, **Agents**, **Inbox**, **Messages** and **More** at the bottom. Use the same address on the computer from now on, because `http://127.0.0.1:7337` no longer answers.

Send yourself the token with a password manager, not a chat message.

## Know what each part protects

| Part | What it does | What it does not do |
| --- | --- | --- |
| **Tailscale** | Lets in only devices on your network, and [encrypts the connection](https://tailscale.com/docs/concepts/tailscale-encryption) between them | Decide what someone may do inside Pitline |
| **Pitline's token** | Refuses requests that do not carry it | Tell people apart: there is one token and one user, with full control |
| **Your phone's lock** | Protects the signed-in browser | |

Pitline itself serves plain HTTP. Over Tailscale that is fine, because Tailscale encrypts it. On ordinary Wi-Fi without Tailscale it is not encrypted, so don't bind Pitline to that address.

## Limit who can connect

If you are the only person in your Tailscale network, you can skip this. If others are in it, look at the rules: Tailscale's [most open default policy](https://tailscale.com/docs/reference/examples/grants#allow-all) lets every device reach every other.

Rules are in the [access controls](https://tailscale.com/docs/features/access-control) of the admin console. This one lets people reach only their own devices, and only on Pitline's port and SSH:

```json
{
  "grants": [
    {
      "src": ["autogroup:member"],
      "dst": ["autogroup:self"],
      "ip": ["tcp:7337", "tcp:22"]
    }
  ]
}
```

It is Tailscale's [own-devices example](https://tailscale.com/docs/reference/examples/grants#allow-users-access-to-their-own-devices) with [two ports](https://tailscale.com/docs/features/access-control/grants#network-capabilities) in place of all.

- It works only if you also **remove the allow-all rule**. Anything no rule allows is [denied](https://tailscale.com/docs/features/access-control/grants).
- Other uses of your network stop too, such as file sharing. Add a rule for each one you need before you save.
- In a company network, ask the administrator.

To stop unknown devices from joining at all, turn on [device approval](https://tailscale.com/docs/features/access-control/device-management/device-approval).

## Add HTTPS if you need it

You don't need HTTPS for the steps above. You need it for browser features that work only on secure pages, such as [notifications in a desktop browser](/docs/approvals/). [Tailscale Serve](https://tailscale.com/docs/features/tailscale-serve) puts an HTTPS address in front of Pitline, inside your network. The [phone access page](/docs/phone-access/#add-https) has the steps.

Don't use Tailscale Funnel for this. Funnel [shares a service publicly on the internet](https://tailscale.com/docs/reference/tailscale-cli/serve).

## If you lose the phone

1. In the Tailscale admin console, open **Machines** and [remove the phone](https://tailscale.com/docs/features/access-control/device-management/how-to/remove). It loses its connection at once.
2. Change Pitline's token, which signs out every browser. On Linux:

   ```sh frame="none"
   mv ~/.local/share/pitline/token ~/old-pitline-token
   pitline install-service --yes
   pitline token
   ```

   On a Mac the file is `~/Library/Application Support/pitline/token`. Pitline makes a new token when it finds none. Delete the old file afterwards.

## When it does not connect

- **Nothing loads.** Check that Tailscale is connected on both devices and the computer is [awake](/guides/keep-agents-running/).
- **Still nothing.** Run `pitline bind`. It prints the address Pitline uses. If that is `127.0.0.1`, repeat step 4.
- **It worked before you changed the rules.** Add `tcp:7337` for your own devices again.
- **"Pitline does not answer to the name …"** You opened a device name. Use the `100.` address, or [allow the name](/docs/configuration/).

To go back to this computer only:

```sh frame="none"
pitline bind 127.0.0.1:7337 --auth off
```

Next: [run coding agents on a Linux server or VPS](/guides/run-agents-on-a-vps/) or [approve Claude Code from your phone](/guides/approve-claude-code-from-your-phone/).
