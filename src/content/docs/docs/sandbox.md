---
title: "The sandbox"
description: "How full-auto runs commands in the operating system's sandbox, and what a sandboxed command can do."
---

In [full-auto](../full-auto/), commands run inside the operating system's sandbox without asking: bubblewrap on Linux, Seatbelt on macOS, and Microsoft Execution Containers (MXC) on Windows. The sandbox, not a prompt, is what keeps a command in bounds.

## What a sandboxed command can do

- **Write** only the workspace and the session's temp directory, which is the command's `$TMPDIR`, or `$env:TEMP` on Windows. Everything else is read-only.
- **Not write** the workspace's `.git` and `.openclank`, or OpenClank's own files, even inside the workspace. A command doesn't run when the path to one of these goes through a link it could change.
- **Reach no network,** unless you turn it on, and no other program's local socket either way. On Windows a sandboxed command keeps its own windows and reaches no other program's.

The file tools are separate from the sandbox: they follow the mode and the rules, and can write `.openclank`.

An [agent](../agents/#a-checkout-of-its-own) that works in a checkout of its own has a sandbox of its own, in which that checkout is the workspace.

## Commands that need more

The model marks a command that needs more than the sandbox gives as one to run outside it. Every Git command that writes `.git`, such as `git add`, `git commit`, `git switch` or `git fetch`, is one. A command to run outside asks, as in ask mode, unless your allow rules cover every part of it. A built-in read-only command doesn't run outside without asking either, since a sandboxed command could have replaced the program it starts.

## The network

```toml
# ~/.config/openclank/config.toml
[sandbox]
network = true
```

With the network on, sandboxed commands share your network and can reach servers. With it off, a server one command starts can't be reached from the next command or from your browser; the model starts such a server outside the sandbox, which asks. Your home stays read-only, so a package manager that writes a cache there, as `cargo` and `npm` do, still fails inside the sandbox; fetch dependencies with a command run outside it, which asks. A repository's configuration can't turn it on. You can also turn it on or off for the running session in `/config`; it applies from the next sandboxed command. The status line shows `full-auto (network)` while it's on.

## Without a sandbox

Switching to full-auto first runs one command in the sandbox; if that fails, the session stays in its mode and says why. Full-auto also doesn't start in your home directory or at a root, such as `/` or `C:\`, where the sandbox would protect nothing. `openclank doctor` shows whether the sandbox works on your machine:

```text
note  sandbox              works: bubblewrap 0.9.0 at /usr/bin/bwrap
```

| Platform | The sandbox | What it needs |
| --- | --- | --- |
| Linux | bubblewrap, with a seccomp filter | bubblewrap from your distribution, for example `sudo apt install bubblewrap`, and a system that lets it create a user namespace |
| macOS | Seatbelt | Nothing: it is part of the system |
| Windows | Microsoft Execution Containers, a process container for each command | Windows 11 24H2 build 26100.9278, 25H2 build 26200.9278, or later |

Where the sandbox isn't available, the other three modes work as usual, and full-auto says what is missing.

`--no-sandbox` runs full-auto's commands as you, without the sandbox and without asking. The session then says so: "The sandbox is off: commands run as you, without asking." Use it only where you would let the model run anything.
