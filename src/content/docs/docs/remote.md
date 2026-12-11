---
title: "From your phone"
description: "Use a running session from your phone's browser with /remote, encrypted end to end through a relay you run, or reach it over SSH on your home network."
---

Turn on remote in a running session and your phone's browser shows the same session: you can read along, type, answer approvals and stop a turn, from the couch or from anywhere. Your desk keeps working at the same time, like a second keyboard on the same computer.

- **Nothing to install on the phone.** It's a web page. Add it to your Home screen once to open it in one tap.
- **Off until you turn it on.** OpenClank never listens on the network. While remote is on, it connects out to a relay you run; on the Tailscale and Cloudflare routes that relay runs on your computer and serves only it, for the tunnel.
- **Encrypted end to end.** The relay passes bytes it can't read. Your API keys and files never leave your computer.
- **No accounts, no service of ours.** The relay is part of `openclank` itself, and you run it.

The computer has to be on and the session running; the phone is a window into it.

:::note[To be confirmed before release]
The remote is built, and its commands and messages here are the program's own. OpenClank isn't released yet. The Cloudflare Tunnel route has been run end to end. The own-server, Tailscale and SSH steps below are written from the program and each tool's own documentation, and haven't been run end to end yet.
:::

## What you need

One of these, in the order we recommend:

| Route | You need | Best for |
| --- | --- | --- |
| [Your own server](#your-own-server) | A small server (a $5 one is plenty) and a domain name | Using it from anywhere, depending on no company's product |
| [Tailscale](#tailscale) | Tailscale on your computer and, for Serve, on your phone | Anywhere, with nothing exposed to the internet |
| [Cloudflare Tunnel](#cloudflare-tunnel) | A Cloudflare account and a domain on Cloudflare | Anywhere, if you already use Cloudflare |
| [SSH at home](#on-your-home-network-with-ssh) | An SSH app and tmux | The home network only, with no setup in OpenClank |

A plain `http://192.168.x.x` address can't work: phone browsers allow the page's encryption only over HTTPS. For home-only use without a server or an account, use the SSH route.

## Your own server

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
4. **On your computer, in any session,** type `/remote` followed by the line from step 2. The secret is kept in your keychain, or in a private file beside your configuration where there's no keychain. After that, `/remote` alone turns remote on.

Then [pair your phone](#pair-your-phone).

The server's hosting company has the machine, and the server serves the page your phone loads, so keep the server updated and use one you trust.

## Tailscale

The relay runs on your own computer, only while remote is on, and Tailscale makes it reachable.

- **Serve,** for a phone with the Tailscale app: once, run
  ```sh
  tailscale serve --bg 7443
  ```
  Your phone reaches the relay from anywhere over your own Tailscale network, and nothing is open to the internet.
- **Funnel,** for a phone without the app:
  ```sh
  tailscale funnel --bg 7443
  ```
  This gives the relay a public `ts.net` address.

Then, the first time, type `/remote local https://your-machine.ts.net` (Tailscale's address for your computer) in a session; `/remote` alone afterwards. It starts the relay and shows the QR code. HTTPS ends on your own computer, so Tailscale passes traffic it can't read. A port other than 7443 is set with [`port` under `[remote]`](../configuration/#remote) in your configuration.

## Cloudflare Tunnel

The relay runs on your own computer, only while remote is on, and a tunnel to port 7443 makes it reachable.

- **A named tunnel** with a domain on Cloudflare gives a stable address; set it up once with `cloudflared` to point at `http://localhost:7443`.
- **A quick tunnel,** for a ten-minute trial with no account:
  ```sh
  cloudflared tunnel --url http://localhost:7443
  ```
  Its address changes every run, so you'd pair again each time.

Then, the first time, type `/remote local https://` and the tunnel's address in a session; `/remote` alone afterwards.

HTTPS ends at Cloudflare, which serves the page on its way to your phone. The session itself stays encrypted end to end, but trust Cloudflare as you would a server of your own.

## Pair your phone

1. Type `/remote`. A QR code appears, with its link written under it.
2. Scan it with the phone's camera. The page opens and shows a four-digit code.
3. Your desk asks: 'Pair the phone "Android phone"? Pair it only if it shows 4821.' (an iPhone is "iPhone"). Check that the code matches, then choose **Pair it**. The question starts on **Don't pair it**, so a stray Enter pairs nobody.
4. Add the page to your Home screen.

From then on: `/remote` in the session, then open the page from your Home screen. Or start a session with `openclank --remote`.

A pairing code is good for five minutes and one phone, and never works without your yes at the desk.

## Using it

- **Typing:** the text box at the bottom sends a whole prompt, so dictation, autocorrect and paste work as usual. Your draft at the desk isn't touched.
- **The key row:** Esc, Ctrl+C, Tab, Shift+Tab, the arrows, Page Up and Page Down, and Enter, for what a phone keyboard doesn't have.
- **Approvals:** the first answer counts, from the desk or the phone.
- **One phone at a time.** Another phone or browser tab that opens the page takes over; the first shows "Opened on another device. Tap here to take it back."
- **The status line** at the desk says `remote` while remote is on, and `remote, phone connected` while a phone is.

`/remote` again shows a new QR code and link, and a panel: **Keep remote on**, **Forget** with the name of each paired phone, and **Turn off**. From a shell, `openclank remote forget <name>`, or `--all`, forgets one too. A forgotten phone is cut off at once, and can't connect until it pairs again.

## Security and privacy

A paired phone has your keyboard's power, `!` commands included, much as an SSH login does. Pair only phones you control, and forget one you lose.

The session is encrypted end to end with Noise. Reconnecting mixes in a pre-shared key the phone made when it paired: the phone keeps it beside its own key in the page's storage, and your computer keeps it with its own remote key, in the keychain or in a private file in the configuration's `keys` folder. A pre-shared key protects recorded sessions if X25519 is later broken, as WireGuard's optional key does. Its limits: the key never changes, so someone who later takes it from the phone or the computer, and can break X25519, can read every recorded session of that phone; and the relay's HTTPS has no such key, so someone who can break today's public-key cryptography as it happens could serve your phone a changed page.

| Who | Can see or do |
| --- | --- |
| The relay, a tunnel or the network, reading the traffic | Encrypted bytes, their sizes and timing, and the addresses connecting |
| Whoever can change the page your phone loads | Everything you can do, at your next visit; this is why the page comes from your own server or computer |
| Someone with your unlocked, paired phone | Your keyboard, until you forget the phone at the desk |
| Someone who sees a pairing code | Nothing without your yes at the desk, and nothing after five minutes or one use |

While remote is on, OpenClank also talks to the relay you configured, and `openclank relay --domain` contacts Let's Encrypt for its certificate; [Privacy and data](../privacy/#every-connection-openclank-makes) lists both. Nothing goes to OpenClank's authors. Provider keys are never shown on either screen. Remote settings come only from your own configuration, never a project's.

## When something goes wrong

| You see | Why | What to do |
| --- | --- | --- |
| "Paste your relay's line after /remote: …" | Remote has no relay yet | Type `/remote` and the line your relay printed, or `local` and your tunnel's `https` address |
| "This code has expired. /remote shows a new one." | Five minutes passed, or it was used | `/remote` shows a new one |
| "Not confirmed: look at the screen, then send again if it isn't there." | The connection dropped as you pressed Send | Check the screen once it reconnects, then send again if it isn't there |
| "Reconnecting…" on the phone | The computer slept, the session ended, or the relay stopped | Wake the computer, or start again with `openclank --continue --remote` |
| "Remote: can't reach the relay" at the desk | The relay or the network is down | The session carries on and retries by itself |
| "Remote: the relay refused this computer" | The relay's line is wrong or was replaced | Type `/remote` and the relay's line again |
| "Remote moved to another session" | `/remote` ran in another session | `/remote` takes it back |
| "Update the relay: it serves another version of OpenClank than your computer runs." | The server's `openclank` is a different version from your computer's | Install the same version on the server |
| The relay stops: "listening on 0.0.0.0:443: Permission denied …" | Ports below 1024 need root | Run it as root, as the service file does, or grant it `CAP_NET_BIND_SERVICE` |
| The relay logs "the certificate: …" | The name doesn't point at the server, or port 80 or 443 is closed | Fix the DNS or the firewall; it retries by itself |
| "no data directory: set OPENCLANK_DATA_DIR" | The relay runs without a home folder, as a service can | Set `OPENCLANK_DATA_DIR`, as the service file does |
| "This phone isn't paired. Scan the code /remote shows to pair it." | It was forgotten at the desk | Scan the code `/remote` shows to pair it again |
| "Disconnected: remote was turned off at your computer. Tap here once it's on again." | Remote was turned off | Tap there once it's on again |
| "Scan the code /remote shows at your computer to pair this phone." | The page has no pairing, for example after the browser cleared its storage | Pair again, and forget its old entry at the desk |
| `/remote` doesn't turn on and names the keychain or a file in `keys` | The remote's secret can't be read | Unlock the keychain, or fix the file it names, and turn remote on again |
| "Remote: <name> wasn't paired: …" at the desk | The keychain or the `keys` folder refused the phone's key | Fix what it names, then pair again |
| An iPhone asks to pair again after a week unused | Safari clears a site's storage unless it's on the Home screen | Add it to the Home screen and pair once more |

## On your home network, with SSH

An SSH app on your phone reaches OpenClank on a computer on the same Wi-Fi or wired network. Nothing in OpenClank needs setting up, and no relay runs.

**Once, on the computer** (Linux shown; macOS has tmux in Homebrew and "Remote Login" in Sharing):

```sh
sudo apt install openssh-server tmux
```

**Once, on the phone.** Install an SSH app, such as ConnectBot or Termius on Android, or Termius or Blink on iPhone. Create a key in the app, copy its public key, and add that line to `~/.ssh/authorized_keys` on the computer. Connect to `you@computer-name.local`, or to the computer's address on your network.

**Every time.**

```sh
tmux new -A -s openclank
openclank
```

`tmux new -A` joins the session if it's already running and starts it if not. Run the same line at your desk and the phone shows the very session you left, mid-turn included. Detach with `Ctrl-b d`; OpenClank keeps working.

If you'd rather not use tmux, [`openclank --continue`](../sessions/#continuing-a-session) picks up your last session once the one at the desk has been closed.

### Worth doing

- Once the key works, turn password sign-in off: put `PasswordAuthentication no` in a new file under `/etc/ssh/sshd_config.d/` and reload SSH.
- In your router, reserve the computer's address so it doesn't change.
- Keep the computer from sleeping while you're away from it.

### If it doesn't connect

- The phone may be on a guest network, which routers keep apart from other devices.
- A firewall on the computer may block port 22. Allow it from your home network only.

### If OpenClank says no keychain can be reached

A system keychain is often locked in an SSH session. Keep that endpoint's key in a file or an environment variable instead, with `key = "file"` or `key = { env = "NAME" }`; see [Endpoints](../models/#endpoints).

### Away from home

The same works over a private network, such as Tailscale or WireGuard, which gives your phone an address for the computer wherever you are.

## Without a session open

[`openclank exec`](../headless/) runs one task without the interface, from any shell you can reach, and [scheduled runs](../scheduled-runs/) do it on a timer.
