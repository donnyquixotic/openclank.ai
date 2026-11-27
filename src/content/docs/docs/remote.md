---
title: "From your phone"
description: "Reach a session from your phone: over SSH today, and in your phone's browser when the built-in remote ships."
---

A session runs on your computer. There are two ways to reach it from a phone:

- **SSH, today.** An SSH app on the phone opens the same terminal session. It needs nothing from OpenClank, and this page covers it.
- **The built-in remote, coming.** Your phone's browser shows the session through a relay you run, encrypted end to end. [Remote with your own relay](../remote-relay/) describes it as designed.

:::note[To be confirmed before release]
The recipes on this page are written from each tool's own documentation and haven't been run end to end yet.
:::

## On your home network, with SSH

An SSH app on your phone reaches OpenClank on a computer on the same Wi-Fi or wired network. Nothing in OpenClank needs setting up.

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

## Away from home

The same SSH session works from anywhere once the phone can reach the computer. Three ways, none of which opens your computer to the internet at large:

### A private network

A private network gives your phone an address for the computer wherever you are, after which everything above works unchanged.

- **Tailscale** is the quick trial: install it on both devices and sign in. It tells you in ten minutes whether a phone terminal suits you.
- **WireGuard on a small server of your own.** Install [WireGuard](https://www.wireguard.com/quickstart/) on the server, the computer and the phone. The server listens on one UDP port, and the computer and the phone are its two peers. Allow SSH on the computer from the WireGuard range as well as the home range.
- **headscale** runs Tailscale's network on your own server: start [headscale](https://github.com/juanfont/headscale) there, then sign the computer and the phone in to it with Tailscale's ordinary apps.

### A relay you run, with a plain SSH tunnel

This needs a server with a public address and an account on it for the tunnel. On the computer, kept running by a systemd user service or `autossh`:

```sh
ssh -N -o ServerAliveInterval=30 -o ExitOnForwardFailure=yes \
    -R 127.0.0.1:2222:localhost:22 tunnel@your-server
```

On the phone, connect to the computer through the server: host `127.0.0.1`, port `2222`, with `your-server` set as the jump host. In OpenSSH's terms:

```text
Host desk
    HostName 127.0.0.1
    Port 2222
    User you
    ProxyJump tunnel@your-server
```

Check first that your SSH app supports a jump host. The server only forwards; the computer still checks the phone's key.

[upterm](https://github.com/owenthereal/upterm) is the packaged form of the same idea, and its README covers running your own relay.

### A web page

A terminal in the phone's browser, for when you'd rather not use an SSH app. With [ttyd](https://github.com/tsl0922/ttyd), bound to the computer itself so nothing is exposed until you put something in front of it:

```sh
ttyd --writable --interface lo --port 7681 tmux new -A -s openclank
```

- **Through your server:** forward port 7681 as in the tunnel above, and put a web server such as Caddy in front on the server with your domain, which gets its certificate by itself. Add ttyd's `--credential user:password` so the page asks who you are.
- **Over a private network:** open `http://<the computer's private address>:7681`. The network encrypts the traffic, but the browser still counts the page as insecure, so copying to the clipboard may not work.

To get a Home screen icon, open the HTTPS page in the phone's browser and choose "Add to Home screen".

## What to check on a phone

Whichever way you choose, try these before you rely on it: a narrow screen, scrolling back, paste and dictation, and what happens when the connection drops. On a web page, check too that the on-screen keyboard offers Esc, Ctrl and the arrow keys, which a session uses.

## Without a session open

[`openclank exec`](../headless/) runs one task without the interface, from any shell you can reach, and [scheduled runs](../scheduled-runs/) do it on a timer.
