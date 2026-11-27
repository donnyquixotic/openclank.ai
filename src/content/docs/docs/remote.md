---
title: "From your phone"
description: "A built-in remote for your phone's browser is planned. Over your home network, an SSH app reaches a session with no setup in OpenClank."
---

:::note[Coming soon]
A built-in remote is planned: your phone's browser would show a running session, encrypted end to end, through a relay you run yourself. It's built last and may not be in v1.0.0, so this page will describe it once it ships.
:::

Until then, and whenever you'd rather not run a relay, an SSH app on your phone reaches a session on a computer on your home network. It needs nothing from OpenClank, so it will work with any OpenClank build once OpenClank is released.

:::note[To be confirmed before release]
The steps below are written from each tool's own documentation and haven't been run end to end yet.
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

### Away from home

The same works over a private network, such as Tailscale or WireGuard, which gives your phone an address for the computer wherever you are.

## Without a session open

[`openclank exec`](../headless/) runs one task without the interface, from any shell you can reach, and [scheduled runs](../scheduled-runs/) do it on a timer.
