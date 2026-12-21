---
title: "Over SSH at home"
description: "Reach a session from an SSH app on your phone over your home network, with tmux and nothing to set up in OpenClank."
---

An SSH app on your phone reaches OpenClank on a computer on the same Wi-Fi or wired network. Nothing in OpenClank needs setting up, and no relay runs. To use a session from your phone's browser instead, from anywhere, see [From your phone](../remote/).

:::note[To be confirmed before release]
These steps are written from each tool's own documentation and haven't been run end to end from a phone yet.
:::

## Once

**On the computer,** install an SSH server and tmux. On Linux, with `apt`:

```sh
sudo apt install openssh-server tmux
```

macOS has tmux in Homebrew and "Remote Login" in Sharing.

**On the phone.** Install an SSH app, such as ConnectBot or Termius on Android, or Termius or Blink on iPhone. Create a key in the app, copy its public key, and add that line to `~/.ssh/authorized_keys` on the computer. Connect to `<user>@<computer-name>.local`, or to the computer's address on your network.

## Every time

```sh
tmux new -A -s openclank
openclank
```

`tmux new -A` joins the tmux session if it's already running and starts it if not. Run the same `tmux` line at your desk, and the phone shows the session you left, even in the middle of a turn. To detach, press Ctrl+B, then `d`; OpenClank keeps working.

tmux is what keeps the session running when the phone's connection drops. Without it, a dropped SSH connection [ends the session as quitting does](../sessions/#when-the-terminal-closes).

If you'd rather not use tmux, [`openclank --continue`](../sessions/#continuing-a-session) picks up your last session. If it's still open at the desk, the phone [takes it over](../sessions/#a-session-open-in-another-terminal): the desk's terminal ends it as quitting does, so its running turn, agents and background commands stop.

## Worth doing

- Once the key works, turn password sign-in off: put `PasswordAuthentication no` in a new file under `/etc/ssh/sshd_config.d/` and reload SSH.
- In your router, reserve the computer's address so it doesn't change.
- Keep the computer from sleeping while you're away from it.

## If it doesn't work

- The phone may be on a guest network, which routers keep apart from other devices.
- A firewall on the computer may block port 22. Allow it from your home network only.

**OpenClank says `no keychain can be reached`.** A system keychain is often locked in an SSH session. Keep the endpoint's key in a file or an environment variable instead, with `key = "file"` or `key = { env = "NAME" }`; see [Endpoints](../models/#endpoints).

## Away from home

The same works over a private network, such as Tailscale or WireGuard, which gives your phone an address for the computer wherever you are.
