---
title: "From your phone"
description: "Use a running session from your phone's browser with /remote, encrypted end to end through a relay you run on your own server or behind a tunnel."
---

Turn on remote in a running session and your phone's browser shows the same session: you can read along, type, answer approvals and stop a turn, from the couch or from anywhere. Your desk keeps working at the same time, like a second keyboard on the same computer.

- **Nothing to install on the phone.** It's a web page. Add it to your Home screen once to open it in one tap.
- **Off until you turn it on.** OpenClank never listens on the network. While remote is on, it connects out to a relay you run; on the Tailscale and Cloudflare routes that relay runs on your computer and serves only it, for the tunnel.
- **Encrypted end to end.** The relay passes bytes it can't read. Your API keys and files never leave your computer.
- **No accounts, no service of ours.** The relay is part of `openclank` itself, and you run it.

The computer has to be on and the session running; the phone is a window into it.

:::note[To be confirmed before release]
The remote's commands and messages here are the program's own, and a Cloudflare named tunnel has been run end to end with an Android phone and an iPhone. Not yet followed as written: the Cloudflare steps here, quick tunnel and named tunnel alike, which come from Cloudflare's current documentation. Not yet run end to end: the own-server and Tailscale routes, written from the program and each tool's documentation.
:::

## Try it in five minutes

A Cloudflare quick tunnel needs no account and no domain. Its address changes every time you run it, so you'd pair again each run: it's for trying the remote, not for keeping. You need [`cloudflared`](https://developers.cloudflare.com/cloudflare-one/networks/connectors/cloudflare-tunnel/downloads/) on your computer (`brew install cloudflared` on macOS).

1. In a terminal, start the tunnel and leave it running. It prints a `trycloudflare.com` address:
   ```sh
   cloudflared tunnel --url http://localhost:7443
   ```
2. In an OpenClank session, type `/remote local` followed by the address it printed, which starts with `https://`:
   ```text
   /remote local https://<name>.trycloudflare.com
   ```
   A QR code appears once the relay has answered the session's first attempt to join it.
3. Scan the code with your phone's camera, check that the four-digit code on the phone is the one your desk shows, and choose **Pair it**. [Pair your phone](#pair-your-phone) has each step.

To stop, choose **Turn off** from `/remote` and stop `cloudflared` with Ctrl+C.

## What you need

One of these, in the order we recommend:

| Route | You need | The relay runs | Best for |
| --- | --- | --- | --- |
| [Your own server](#your-own-server) | A small server (a $5 one is plenty) and a domain name | On the server, always on | Using it from anywhere, depending on no company's product |
| [Tailscale](#tailscale) | Tailscale on your computer and, for Serve, on your phone | On your computer, only while remote is on | Anywhere, with nothing exposed to the internet |
| [Cloudflare Tunnel](#cloudflare-tunnel) | A Cloudflare account and a domain on Cloudflare | On your computer, only while remote is on | Anywhere, if you already use Cloudflare |
| [SSH at home](../remote-ssh/) | An SSH app and tmux | Nowhere: there is no relay | The home network only, with no setup in OpenClank |

A plain `http://192.168.x.x` address can't work: phone browsers allow the page's encryption only over HTTPS. For home-only use without a server or an account, use the SSH route, which has [a page of its own](../remote-ssh/).

## Your own server

### Once

1. **Point a name at the server.** In your domain's DNS, add an `A` record such as `phone.example.com` with the server's address. Ports 80 and 443 must be open to it.
2. **Install and start the relay** on the server:
   ```sh
   curl -fsSL https://openclank.ai/install.sh | sh
   openclank relay --domain phone.example.com
   ```
   It gets its own certificate from Let's Encrypt and prints, once only, a line with the relay's address and secret, under "paste this line into /remote; it's shown only now:". Copy it now. Started again, it says its line was shown when it first started; to get a new one, delete the file it names and start it again.
3. **Keep it running** across restarts with a service file:
   ```ini
   # /etc/systemd/system/openclank-relay.service
   [Unit]
   Description=OpenClank relay
   After=network-online.target

   [Service]
   Environment=OPENCLANK_DATA_DIR=/var/lib/openclank-relay
   ExecStart=/root/.local/bin/openclank relay --domain phone.example.com
   Restart=on-failure

   [Install]
   WantedBy=multi-user.target
   ```
   ```sh
   sudo systemctl enable --now openclank-relay
   ```
   `command -v openclank` shows the path `openclank` was installed to, for `ExecStart`. The relay keeps its certificate and its secret's hash in `OPENCLANK_DATA_DIR`. Started as a service for the first time, it prints its line to the journal: `journalctl -u openclank-relay`.
4. **On your computer, in any session,** type `/remote` followed by the line from step 2. The secret is kept in your keychain, or in a private file beside your configuration where there's no keychain.
5. **[Pair your phone](#pair-your-phone).**

The server's hosting company has the machine, and the server serves the page your phone loads, so keep the server updated and use one you trust.

### Every time

Type `/remote` in the session, or start it with `openclank --remote`, and open the page from your phone's Home screen.

### If it doesn't work

[The relay and the server](#the-relay-and-the-server) lists what the relay says when it can't start or can't get its certificate. If the desk says "Remote: the relay refused this computer", type `/remote` and the relay's line again.

## Tailscale

The relay runs on your own computer, only while remote is on, and Tailscale makes it reachable. HTTPS ends on your own computer, so Tailscale passes traffic it can't read.

### Once

1. **Make port 7443 reachable,** one of two ways. Either lasts until you turn it off, restarts included, and neither needs root. If your Tailscale network doesn't have HTTPS turned on yet, the command gives you a link that turns it on.
   - **Serve,** for a phone with the Tailscale app. Your phone reaches the relay from anywhere over your own Tailscale network, and nothing is open to the internet:
     ```sh
     tailscale serve --bg 7443
     ```
   - **Funnel,** for a phone without the app. This gives the relay a public `ts.net` address:
     ```sh
     tailscale funnel --bg 7443
     ```
   Either prints the address, such as `https://your-machine.your-tailnet.ts.net`.
2. **In a session,** type `/remote local` followed by that address:
   ```text
   /remote local https://your-machine.your-tailnet.ts.net
   ```
   It starts the relay and shows the QR code.
3. **[Pair your phone](#pair-your-phone).**

A port other than 7443 is set with [`port` under `[remote]`](../configuration/#remote) in your configuration.

### Every time

Type `/remote` in the session, or start it with `openclank --remote`, and open the page from your phone's Home screen.

### If it doesn't work

- **The page never loads.** With Serve, the phone has to be connected to your Tailscale network. `tailscale serve status` or `tailscale funnel status` shows whether port 7443 is still being passed on.
- **To stop passing the port on,** run `tailscale serve reset` or `tailscale funnel reset`.

## Cloudflare Tunnel

The relay runs on your own computer, only while remote is on, and a tunnel to port 7443 makes it reachable. HTTPS ends at Cloudflare, which serves the page on its way to your phone. The session itself stays encrypted end to end, but trust Cloudflare as you would a server of your own.

**The tunnel must be running for the phone to load the page.** Installed as a service, as below, it starts with the computer.

### Once

Your domain has to be on Cloudflare first. These steps follow Cloudflare's [Create a tunnel (dashboard)](https://developers.cloudflare.com/cloudflare-one/networks/connectors/cloudflare-tunnel/get-started/create-remote-tunnel/).

1. **Create the tunnel.** In the Cloudflare dashboard, go to **Networking** > **Tunnels**, select **Create a tunnel**, give it a name, and select **Create Tunnel**.
2. **Install the connector as a service.** Choose your computer's operating system, copy the installation command the dashboard shows, and run it in a terminal on your computer. The command contains the tunnel's token, so treat it like a password and don't paste it anywhere else. It installs `cloudflared` as a service with this tunnel's token (`cloudflared service install`), so the tunnel starts with the computer. Wait until the dashboard shows the tunnel connected, then select **Continue**.
3. **Add the public hostname.** On the tunnel's **Routes** tab, select **Add route**, then **Published application**. Enter a subdomain such as `phone` and select your **Domain**. In **Service URL**, enter:
   ```text
   http://localhost:7443
   ```
   Select **Add route**. The tunnel should be listed as `Healthy`.
4. **In a session,** type `/remote local https://` followed by that hostname:
   ```text
   /remote local https://phone.example.com
   ```
   It starts the relay and shows the QR code.
5. **[Pair your phone](#pair-your-phone).**

If you'd rather keep the tunnel's settings in a file on your computer, Cloudflare's [locally-managed tunnel](https://developers.cloudflare.com/cloudflare-one/networks/connectors/cloudflare-tunnel/do-more-with-tunnels/local-management/create-local-tunnel/) does the same with `cloudflared tunnel create`, a `config.yml` whose `url` is `http://localhost:7443`, `cloudflared tunnel route dns` and `cloudflared service install`.

### Every time

Type `/remote` in the session, or start it with `openclank --remote`, and open the page from your phone's Home screen. With a [quick tunnel](#try-it-in-five-minutes) instead, start `cloudflared` first, give `/remote local https://…` its new address, and pair again.

### If it doesn't work

| You see | Why | What to do |
| --- | --- | --- |
| Cloudflare's "Error 1033" on the phone, or "it answered 530" in the line under the QR code at the desk | The tunnel's connector isn't running on your computer, or connectors for two different tunnels are. Cloudflare answers 530 for the page while its connector is down, and shows the phone Error 1033 | Start the connector for this tunnel, and stop any other. The dashboard's **Networking** > **Tunnels** shows whether it's `Healthy` |
| The page never loads, or Cloudflare shows another error | The tunnel is running but the relay isn't: remote is off, or the session ended | Type `/remote` in a session |

## A relay you start yourself

On the Tailscale and Cloudflare routes, the session starts the relay and stops it when remote goes off or the session ends. To keep one running between sessions, so that the tunnel always has the page to serve, start it yourself:

```sh
openclank relay --local
```

It serves port 7443 of this computer only, or the port `--port` names, which has to be the [`port` under `[remote]`](../configuration/#remote) if you set one, and says "openclank relay: serving http://127.0.0.1:7443, for a tunnel in front of it". A session with remote on joins it, and it keeps running when the session ends.

Start it only after `/remote local` and your tunnel's address have been typed in a session once: that is when the secret it checks is kept. A relay started before that makes a secret of its own, and the desk then says "Remote: the relay refused this computer": stop that relay and start it again.

## Pair your phone

Once for each phone:

1. Type `/remote`. A QR code appears, with its link written under it. When remote is turning on, the code waits until the relay has answered the session's first attempt to join it; until then the status line says `remote connecting`.
2. Scan it with the phone's camera. The page opens and shows a four-digit code.
3. Your desk asks: 'Pair the phone "Android phone"? Pair it only if it shows 4821.' (an iPhone is "iPhone"). Check that the code matches, then choose **Pair it**. The question starts on **Don't pair it**, so a stray Enter pairs nobody.
4. Add the page to your Home screen.

A pairing code is good for five minutes and one phone, and never works without your yes at the desk.

## Using it

- **Typing:** the text box at the bottom sends a whole prompt, so dictation, autocorrect and paste work as usual. Your draft at the desk isn't touched.
- **The key row:** Esc, Ctrl+C, Tab, Shift+Tab, the arrows, Page Up and Page Down, and Enter, for what a phone keyboard doesn't have.
- **Search:** `/find <words>` from the text box [searches](../sessions/#search) the phone's view; the key row's arrows, Enter and Esc do the rest.
- **Approvals:** the first answer counts, from the desk or the phone.
- **One phone at a time.** Another phone or browser tab that opens the page takes over; the first shows "Opened on another device. Tap here to take it back."
- **One session at a time.** With several sessions open, only the one where you last ran `/remote` has it; the others say "Remote moved to another session".
- **Across sessions.** Remote stays on, and the phone connected, when `/clear`, `/resume`, `/fork`, `/setup` or `/mcp` opens the next session; the phone's screen is drawn anew. What the phone sent between the two, while setup asks its questions say, is dropped. Quitting turns remote off, and so does another terminal [taking the session over](../sessions/#a-session-open-in-another-terminal).
- **`/setup` stays at the desk.** It asks for a key at the computer's terminal, so from the phone it's refused. `/mcp add` and the other commands work from the phone.
- **The status line** at the desk says `remote` while remote is on, and `remote, phone connected` while a phone is.

`/remote` again shows a new QR code and link, and a panel: **Keep remote on**, **Forget** with the name of each paired phone, and **Turn off**. From a shell, `openclank remote forget <name>`, or `--all`, forgets one too. A forgotten phone is cut off at once, and can't connect until it pairs again.

## Security and privacy

- **A paired phone has your keyboard's power,** `!` commands included, much as an SSH login does.
- **Pair only phones you control.**
- **Forget a phone you lose:** `/remote` at the desk, or `openclank remote forget <name>`.

| Who | Can see or do |
| --- | --- |
| The relay, a tunnel or the network, reading the traffic | Encrypted bytes, their sizes and timing, and the addresses connecting |
| Whoever can change the page your phone loads | Everything you can do, at your next visit; this is why the page comes from your own server or computer |
| Someone with your unlocked, paired phone | Your keyboard, until you forget the phone at the desk |
| Someone who sees a pairing code | Nothing without your yes at the desk, and nothing after five minutes or one use |

The session is encrypted end to end with Noise, and reconnecting mixes in a pre-shared key made at pairing; the [security model](../security/#the-phone-remote) says what that key protects and where it stops.

While remote is on, OpenClank also talks to the relay you configured and, once each time it shows a QR code, opens the page's address to check that it can be reached; `openclank relay --domain` contacts Let's Encrypt for its certificate. [Privacy and data](../privacy/#every-connection-openclank-makes) lists each. Nothing goes to OpenClank's authors. Provider keys are never shown on either screen. Remote settings come only from your own configuration, never a project's.

## When something goes wrong

### Pairing and the phone

| You see | Why | What to do |
| --- | --- | --- |
| "Paste your relay's line after /remote: …" | Remote has no relay yet | Type `/remote` and the line your relay printed, or `local` and your tunnel's `https` address |
| The QR code opens a page that never loads | The tunnel or the relay isn't running. With a relay on your computer the status line can look fine all the same, since the session talks to its own relay without the tunnel | If "This computer couldn't open …" appears under the code, as in the next row, this computer couldn't open the page either. Start your tunnel or check your relay; see your route's "If it doesn't work" |
| "This computer couldn't open …: …. If your phone can't either, start your tunnel." under the QR code; with your own server, "… check your relay." | Once the session has joined the relay, it opens the page's address once from this computer, and that failed: it gave no answer within five seconds ("it timed out"), couldn't connect, or answered with an error, such as "it answered 530" from a Cloudflare tunnel whose connector isn't running. The check can fail on some networks while your phone still reaches the page, which is why the code is shown anyway | Try the code. If the phone can't open the page either, start your tunnel, or check your relay; with Cloudflare, see "Error 1033" in [Cloudflare Tunnel](#cloudflare-tunnel)'s "If it doesn't work" |
| "This code has expired. /remote shows a new one." | Five minutes passed, or it was used | `/remote` shows a new one |
| "Scan the code /remote shows at your computer to pair this phone." | The page has no pairing, for example after the browser cleared its storage | Pair again, and forget its old entry at the desk |
| "This phone isn't paired. Scan the code /remote shows to pair it." | It was forgotten at the desk | Scan the code `/remote` shows to pair it again |
| "Remote: <name> wasn't paired: …" at the desk | The keychain or the `keys` folder refused the phone's key | Fix what it names, then pair again |
| An iPhone asks to pair again after a week unused | Safari clears a site's storage unless it's on the Home screen | Add it to the Home screen and pair once more |
| "Reconnecting…" on the phone | The computer slept, the session ended, or the relay stopped | Wake the computer, or start again with `openclank --continue --remote` |
| "Remote moved to another session" at the desk | `/remote` ran in another session. With several sessions open, only the newest to turn remote on has it | `/remote` takes it back |
| "Disconnected: remote was turned off at your computer. Tap here once it's on again." | Remote was turned off | Tap there once it's on again |
| "Not confirmed: look at the screen, then send again if it isn't there." | The connection dropped as you pressed Send | Check the screen once it reconnects, then send again if it isn't there |
| `/remote` doesn't turn on and names the keychain or a file in `keys` | The remote's secret can't be read | Unlock the keychain, or fix the file it names, and turn remote on again |

### The relay and the server

| You see | Why | What to do |
| --- | --- | --- |
| "Remote: can't reach the relay" at the desk | The relay or the network is down | The session carries on and retries by itself |
| "Remote can't reach the relay at …; check that it's running." under the QR code | Your server's relay didn't answer the session's first attempt to join it: it's stopped, or the network is down. The code is shown anyway | Start the relay on the server (`sudo systemctl start openclank-relay` with the service file); the session retries by itself |
| "Remote: the relay refused this computer" | The relay's line is wrong or was replaced | Type `/remote` and the relay's line again |
| "Update the relay: it serves another version of OpenClank than your computer runs." on the phone | The server's `openclank` is a different version from your computer's | Install the same version on the server |
| The relay stops: "listening on 0.0.0.0:443: Permission denied …" | Ports below 1024 need root | Run it as root, as the service file does, or grant it `CAP_NET_BIND_SERVICE` |
| The relay logs "the certificate: …" | The name doesn't point at the server, or port 80 or 443 is closed | Fix the DNS or the firewall; it retries by itself |
| "no data directory: set OPENCLANK_DATA_DIR" | The relay runs without a home folder, as a service can | Set `OPENCLANK_DATA_DIR`, as the service file does |

## Without a session open

[`openclank exec`](../headless/) runs one task without the interface, from any shell you can reach, and [scheduled runs](../scheduled-runs/) do it on a timer.
