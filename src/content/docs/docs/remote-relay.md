---
title: "Remote with your own relay"
description: "The built-in remote, as designed: your phone's browser shows a running session through a relay you run, encrypted end to end."
---

:::note[Coming]
The built-in remote isn't in a release yet. This page describes it as designed, so commands and messages may change before it ships. To reach a session from your phone today, [use SSH](../remote/).
:::

Turn on remote in a running session and your phone's browser shows the same session. You can read along, type, answer approvals and stop a turn, from the couch or from anywhere. Your desk keeps working at the same time, like a second keyboard on the same computer.

- **Nothing to install on the phone.** It's a web page. Add it to your Home screen once and it opens like an app.
- **Off until you turn it on.** OpenClank never listens for connections. While remote is on, it connects out to a relay you run.
- **Encrypted end to end.** The relay passes bytes it can't read. Your API keys and files never leave your computer.
- **No accounts and no hosted service.** The relay is part of `openclank` itself, and you run it. OpenClank's authors run nothing for it.

The computer has to be on and the session running. The phone is a window into it.

## What you need

One of these routes:

| Route | You need | Best for |
| --- | --- | --- |
| [Your own server](#your-own-server) | A small server and a domain name | Anywhere, depending on no company's product |
| [Tailscale](#tailscale) | Tailscale on your computer and, for Serve, on your phone | Anywhere, with nothing exposed to the internet |
| [Cloudflare Tunnel](#cloudflare-tunnel) | A Cloudflare account and a domain on Cloudflare | Anywhere, if you already use Cloudflare |
| [SSH at home](../remote/#on-your-home-network-with-ssh) | An SSH app and tmux | The home network, with no setup beyond SSH |

A plain `http://192.168.x.x` address can't work: phone browsers allow the page's encryption only over HTTPS. For home-only use without a server or an account, use the SSH route.

## Your own server

1. **Point a name at the server.** In your domain's DNS, add an `A` record such as `phone.example.com` with the server's address. Ports 80 and 443 must be open to it.

2. **Install OpenClank and start the relay** on the server:

   ```sh
   curl -fsSL https://openclank.ai/install.sh | sh
   openclank relay --domain phone.example.com
   ```

   It gets its own certificate and prints one line: the relay's address and a token.

3. **Keep it running** across restarts with a service file, `/etc/systemd/system/openclank-relay.service`:

   ```ini
   [Unit]
   Description=OpenClank relay
   After=network-online.target

   [Service]
   ExecStart=/usr/local/bin/openclank relay --domain phone.example.com
   Restart=on-failure

   [Install]
   WantedBy=multi-user.target
   ```

   ```sh
   sudo systemctl enable --now openclank-relay
   ```

   `command -v openclank` prints the path to use in `ExecStart`.

4. **On your computer, in any session,** type `/remote`. The first time, it asks for your relay's line: paste the one from step 2. The token is kept in your keychain.

Then [pair your phone](#pair-your-phone).

The server's hosting company has the machine, and the server serves the page your phone loads, so keep the server updated and use one you trust.

## Tailscale

The relay runs on your own computer, only while remote is on, and Tailscale makes it reachable.

**Serve,** for a phone with the Tailscale app. Run this once:

```sh
tailscale serve --bg 7443
```

Your phone reaches the relay from anywhere over your own Tailscale network, and nothing is open to the internet.

**Funnel,** for a phone without the app:

```sh
tailscale funnel --bg 7443
```

This gives the relay a public `ts.net` address.

Then type `/remote` in a session. It starts the relay and shows the QR code. HTTPS ends on your own computer, so Tailscale passes traffic it can't read.

## Cloudflare Tunnel

The relay runs on your own computer, only while remote is on, and a tunnel to port 7443 makes it reachable.

**A named tunnel** with a domain on Cloudflare gives a stable address. Set it up once with `cloudflared` to point at `http://localhost:7443`.

**A quick tunnel** needs no account, for a ten-minute trial:

```sh
cloudflared tunnel --url http://localhost:7443
```

Its address changes every run, so you'd pair again each time.

HTTPS ends at Cloudflare, which serves the page on its way to your phone. The session itself stays encrypted end to end, but trust Cloudflare as you would a server of your own.

## Pair your phone

1. Type `/remote`. A QR code appears.
2. Scan it with the phone's camera. The page opens and shows a four-digit code.
3. Your desk shows the phone's name and the same code, such as "Pixel 8, Chrome, 4821. Pair?". Check that the code matches and press Enter.
4. Add the page to your Home screen.

From then on, type `/remote` in the session and tap the icon on the phone. Or start a session with `openclank --remote`.

A pairing code works once and only for five minutes, and never without your Enter at the desk.

## Using it

- **Typing.** The text box at the bottom sends a whole prompt, so dictation, autocorrect and paste work as usual. Your draft at the desk isn't touched.
- **The key row.** Esc, Tab, Shift+Tab, Ctrl, the arrows, Page Up, Page Down and Enter, for what a phone keyboard doesn't have.
- **Selecting text.** Long-press and drag, as anywhere on the phone.
- **Approvals.** The first answer counts, from the desk or the phone.
- **One phone at a time.** A second paired phone that connects takes over. The first shows "Opened on another device" and can tap to take it back.
- **The status line** at the desk shows when remote is on and whether a phone is connected.

`/remote` again shows a panel: the address and QR code, your paired phones with **Forget**, and **Turn off**. From a shell, `openclank remote forget` does the same. A forgotten phone is cut off at once.

## Security and privacy

A paired phone has your keyboard's power, `!` commands included, much as an SSH login does. Pair only phones you control, and forget one you lose.

| Who | Can see or do |
| --- | --- |
| The relay, a tunnel or the network, reading the traffic | Encrypted bytes, their sizes and timing, and the addresses connecting |
| Whoever can change the page your phone loads | Everything you can do, at your next visit; this is why the page comes from your own server or computer |
| Someone with your unlocked, paired phone | Your keyboard, until you forget the phone at the desk |
| Someone who sees a pairing code | Nothing without your Enter at the desk, and nothing after five minutes or one use |

While remote is on, OpenClank also talks to the relay you configured and to your phone browser's push service, and `openclank relay --domain` contacts the certificate authority for its certificate. Nothing goes to OpenClank's authors. Provider keys are never shown on either screen. Remote settings come only from your own configuration, never a project's.

## When something goes wrong

| You see | Why | What to do |
| --- | --- | --- |
| "This code has expired" | Five minutes passed, or it was used | `/remote` shows a new one |
| "Not confirmed" on text you sent | The connection dropped as you pressed Send | Check the screen once it reconnects, then send again if it isn't there |
| "Reconnecting…" on the phone | The computer slept, the session ended, or the relay stopped | Wake the computer, or start again with `openclank --continue --remote` |
| "Remote: can't reach the relay" at the desk | The relay or the network is down | Nothing: the session carries on and retries by itself |
| "Remote: the relay refused this computer" | The relay's line is wrong or was replaced | `/remote` asks for it again |
| "Remote moved to another session" | `/remote` ran in another session | `/remote` takes it back |
| "Update the relay" | The server's `openclank` is older than your computer's | Install the same version on the server |
| The relay won't start: "no certificate" | Ports 80 and 443 are closed, or the name doesn't point at the server | The message names the step that failed |
| An iPhone asks to pair again after a week unused | Safari clears a site's storage unless it's on the Home screen | Add it to the Home screen and pair once more |
