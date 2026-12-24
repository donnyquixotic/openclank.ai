---
title: "The sandbox"
description: "How auto runs commands in the operating system's sandbox, and what a sandboxed command can do."
---

In [auto mode](../auto/), commands run inside the operating system's sandbox without asking: bubblewrap on Linux, Seatbelt on macOS, and Microsoft Execution Containers (MXC) on Windows. The sandbox, not a prompt, is what keeps a command in bounds.

Sent here by a message that the sandbox is unavailable? [If the sandbox is unavailable](#if-the-sandbox-is-unavailable) says what to do for each cause.

## What a sandboxed command can do

- **It can write** only the workspace and the session's temporary folder, which is the command's `$TMPDIR`, or `$env:TEMP` on Windows. Everything else is read-only.
- **It can't write** the workspace's `.git` and `.openclank`, or OpenClank's own files, even inside the workspace. If the path to one of these goes through a link the command could change, the command doesn't run. The real file behind [a file your configuration links to](../security/#files-your-configuration-links-to) is read-only too, wherever it is. Where the workspace has no repository of its own, auto keeps an empty `.git` folder there while the session lasts, so a command can't make one: see [Auto mode where the folder has no repository](../security/#auto-mode-where-the-folder-has-no-repository).
- **It can't reach the network** unless you turn it on, and it can't reach another program's local socket whether the network is on or off. On Windows, a sandboxed command keeps its own windows and reaches no other program's.

The file tools are separate from the sandbox: they follow the mode and the rules, and can write `.openclank`.

An [agent](../agents/#in-your-folder)'s commands run in the same sandbox, with the same workspace.

A command the sandbox can't take is refused. It is never run outside the sandbox unasked. Its result starts `Not run: ` and says why and what to do, as here, where a link from your configuration leads to a file that isn't there:

```text
Not run: the sandbox can't protect `/home/you/.config/openclank/rules.toml`, because it links to `/home/you/project/rules.toml`, which doesn't exist and a command could make. Make that file or remove the link, or use another mode or auto (no sandbox).
```

The messages about a link end with the same two ways on: another mode, or [`auto (no sandbox)`](../permissions/#auto-without-the-sandbox).

## Commands that need more

When a command needs more than the sandbox gives, the model marks it to run outside the sandbox. Every Git command that writes `.git`, such as `git add`, `git commit`, `git switch` or `git fetch`, is such a command. A command marked to run outside is decided as in ask mode, with one difference: only your allow rules let it out without asking. With the sandbox on, any command you approve runs outside it, so every approval prompt for a command in auto mode reads `Run outside the sandbox?`, and an agent's names it, as in `explorer wants to run this outside the sandbox`.

### What leaves without asking

A command leaves the sandbox without asking when your [allow rules](../permissions/#rules) cover it:

- **A built-in read-only command rides along** beside a part your rule covers. With rules for `git push origin` and `gh pr`, this line runs without asking, `tail` included:

  ```sh
  git push -q -u origin topic 2>&1 | tail -1; gh pr create --fill 2>&1 | tail -1
  ```

- **No read-only command leaves alone.** With no part your rules cover, `ls | tail -1` asks, since a sandboxed command could have replaced the program it starts.
- **`git` never rides along.** `git status` beside a covered part still asks, and so does every other `git` command no rule of yours covers, since Git runs the programs a repository's configuration names, such as hooks, a pager and filters.
- **A change of directory never rides along:** `cd`, `pushd` and `popd`, and PowerShell's `Set-Location`, `Push-Location` and `Pop-Location`. Your rule's command would then run in a folder where a sandboxed command could have put a repository's hooks.

Deny rules, ask rules and everything under [What always asks](../permissions/#what-always-asks) decide as they do in ask mode, with their own reasons.

### The question to leave

When ask mode would have run the whole command, but no rule of yours covers some part of it, the question names each such part:

```text
The model asked to leave the sandbox. `ls` and `tail -1` have no allow rule of yours; only those leave it without asking. /permissions lists them.
Run outside the sandbox?
❯ Yes (y)
  Yes, and don't ask again for `ls`, `tail -1`, outside the sandbox too (a)
  No (n)
```

When a part would have asked in ask mode too, the question gives ask mode's reason instead.

The `a` choice saves an allow rule for each part named, for this project, as [`Yes, and don't ask again`](../permissions/#rules) does on any command. It ends `outside the sandbox too` because the rule it saves then lets that command leave the sandbox without asking. The session then says what it saved, as in `Added allow rule: touch o.txt, outside the sandbox too`, or `Added allow rules: ls, tail -1, outside the sandbox too` for more than one. It is left out where ask mode offers none, as for a command that names a secret file, and in these cases:

- **A change of directory.** No rule is ever saved for one outside the sandbox. So where an allow rule of yours covers `gh pr`, `cd src && gh pr list` has no `a` choice; without one, its `a` saves `gh pr` alone. `pushd src && curl -s x` offers only `curl -s`.
- **A part inside a substitution,** such as `$(…)`.
- **More than five rules to save.**

A line that runs nothing, such as a comment, asks with "The model asked to leave the sandbox with a command that runs nothing; only commands your allow rules cover leave it without asking."

To add or remove a rule without waiting for a question, use [`/permissions add` and `/permissions remove`](../permissions/#adding-and-removing-a-rule-in-a-session).

## The network

A sandboxed command has no network unless you turn it on in your own configuration:

```toml
# ~/.config/openclank/config.toml
[sandbox]
network = true
```

With the network on, sandboxed commands share your network and can reach servers. With it off, a server one command starts can't be reached from the next command or from your browser; the model starts such a server outside the sandbox, which asks. Your home folder stays read-only, so a package manager that writes a cache there, as `cargo` and `npm` do, still fails inside the sandbox; fetch dependencies with a command run outside it, which asks. A repository's configuration can't turn the network on. You can also turn it on or off for the running session in `/config`; the change applies from the next sandboxed command. The status line shows `auto (network)` while it's on.

## When auto checks the sandbox

A session started in another mode doesn't look for the sandbox: Sandbox in the Status tab of `/config` says `checked when you switch to auto`. Switching to auto, with `/permissions auto`, in the `/permissions` panel or with Shift+Tab, first runs one command in the sandbox. If that works, the switch leaves `Mode: auto`, then `● sandbox ready` (Shift+Tab's switch leaves nothing, except from `auto (no sandbox)`, where it leaves `● sandbox ready` without `Mode: auto`), and the Status tab says `ready`. If it fails, the session stays in its mode and shows only why; from then on the panel shows auto as unavailable and Shift+Tab passes over it. While the mode is `auto (no sandbox)`, and only then, the Status tab says `off: auto runs commands as you`.

`openclank doctor` shows whether the sandbox works, without a session, in the folder you run it in:

```text
ok    sandbox              works: bubblewrap 0.9.0 at /usr/bin/bwrap
```

Where the sandbox works but auto is refused in that folder, the line is a `note` that reads `works: <sandbox>, but not here: <reason>`. The reasons are your home folder or a root, a link on the way to a protected path, and a configuration file linked to a file that isn't there. The check writes nothing in the folder.

### Your home folder or a root

Auto in the sandbox doesn't start where the workspace is your home folder or a root, such as `/` or `C:\`: the workspace would be everything you own, your shell's start files included. A start in auto is refused there before the trust question, so the folder isn't saved as trusted, and a switch to auto in a session is refused with the same sentence, after `error:` in place of `openclank:`:

```text
openclank: Auto's sandbox can't protect your home folder or a root, such as / or C:\: a command could change your shell's start files and the programs you run. Use auto in a project folder; here, use ask, allow or auto (no sandbox).
```

`openclank doctor`, run there, says it on its sandbox line:

```text
note  sandbox              works: bubblewrap 0.9.0 at /usr/bin/bwrap, but not here: Auto's sandbox can't protect your home folder or a root, such as / or C:\: a command could change your shell's start files and the programs you run. Use auto in a project folder; here, use ask, allow or auto (no sandbox).
```

[`auto (no sandbox)`](../permissions/#in-your-home-folder-or-at-a-root) does start there, and says what it reaches.

## What each platform needs

| Platform | The sandbox | What it needs |
| --- | --- | --- |
| Linux | bubblewrap, with a seccomp filter | bubblewrap from your distribution, for example `sudo apt install bubblewrap`, and a system that lets it [create a user namespace](#the-system-stops-bubblewrap-creating-a-user-namespace) |
| macOS | Seatbelt | Nothing: it's part of the system |
| Windows | Microsoft Execution Containers, a process container for each command | A recent Windows 11; [Platform support](../platforms/#windows) has the builds |

## If the sandbox is unavailable

`openclank doctor` says so on its sandbox line, with the cause and what to do:

```text
note  sandbox              unavailable: bubblewrap isn't installed. Install your distribution's bubblewrap package (with apt: sudo apt install bubblewrap), then switch to auto again; or run auto without the sandbox, as you: start with --mode auto --no-sandbox, or pick auto (no sandbox) in /permissions
```

Switching to auto is refused with the same sentence, as `sandbox unavailable: …`, and the session stays in its mode; `openclank exec --mode auto` stops with it. Auto mode never falls back to running commands without the sandbox; only you can turn it off, by choosing [`auto (no sandbox)`](../permissions/#auto-without-the-sandbox): with `--mode auto --no-sandbox` when you start `openclank`, with your saved mode, or with `/permissions auto --no-sandbox` during a session. The other three modes work as usual. Once you've fixed the cause, switch to auto again: it looks for the sandbox anew, so there's no need to restart the session.

### bubblewrap isn't installed

Install your distribution's `bubblewrap` package:

| Distribution | Command |
| --- | --- |
| Debian and Ubuntu | `sudo apt install bubblewrap` |
| Fedora | `sudo dnf install bubblewrap` |
| Arch | `sudo pacman -S bubblewrap` |
| openSUSE | `sudo zypper install bubblewrap` |

OpenClank runs the first `bwrap` on your `PATH`.

### The system stops bubblewrap creating a user namespace

**On Ubuntu,** AppArmor lets a program create a user namespace only if a profile allows it. Ubuntu 23.10 brought the restriction in, switched off; [Ubuntu 24.04 LTS](https://documentation.ubuntu.com/release-notes/24.04/#unprivileged-user-namespace-restrictions) turned it on, and later releases keep it. Ubuntu's first answer is a profile for the one program, and for bubblewrap Ubuntu ships one, `bwrap-userns-restrict`: bubblewrap may create its namespaces, and the commands it runs get no capabilities in them, so it can't be used to get around the restriction. The profile applies to `/usr/bin/bwrap`, the bubblewrap Ubuntu's package installs.

- **Ubuntu 24.04 LTS** ships the profile in the `apparmor-profiles` package, switched off. To turn it on:

  ```sh
  sudo apt install apparmor-profiles
  sudo cp /usr/share/apparmor/extra-profiles/bwrap-userns-restrict /etc/apparmor.d/
  sudo apparmor_parser -r /etc/apparmor.d/bwrap-userns-restrict
  ```

  It stays on after a reboot. Then switch to auto again.
- **Ubuntu 25.10 and later,** 26.04 LTS among them, ship the profile switched on in the `apparmor` package, so Ubuntu's bubblewrap works as installed. If `doctor` still says this, the first `bwrap` on your `PATH` isn't `/usr/bin/bwrap`, as with one you built yourself; `command -v bwrap` shows which it is.

Ubuntu also documents a setting that lifts the restriction for the whole system:

```sh
echo 0 | sudo tee /proc/sys/kernel/apparmor_restrict_unprivileged_userns
```

That lasts until you restart; Ubuntu's release notes also give the file that keeps it. It loosens far more than bubblewrap: every program you run can create user namespaces again, and with them reach kernel interfaces otherwise kept for root, which kernel exploits have repeatedly used. Ubuntu notes that the setting gives no protection against those exploits. Prefer the profile.

**In a container,** the container has to allow user namespaces. That is the container's setting, made where you start it, not OpenClank's.

### Windows without MXC

`this Windows has no MXC sandbox` means your Windows build is older than the sandbox needs. Update Windows to a build [Platform support](../platforms/#windows) lists, then switch to auto again.

### When there's nothing to fix

When the line says the sandbox has no socket filter for this processor, that bubblewrap, MXC or Seatbelt failed, or that Windows refused to sandbox commands that can read a Dev Drive, there's no fix to make, and auto runs here only without the sandbox.

You turn the sandbox off with `--mode auto --no-sandbox` when you start `openclank`, or, in a session, with `/permissions auto --no-sandbox` or the panel's `auto (no sandbox)`. Commands then run as you, with no sandbox and without asking, and the session says so: `The sandbox is off: commands run as you, without asking.` When you switch from a mode other than auto, that line follows `Mode: auto`. The sandbox stays off while the mode is `auto (no sandbox)`, and any other mode turns it back on; [Auto without the sandbox](../permissions/#auto-without-the-sandbox) has the rest. Turn the sandbox off only where you'd run those commands yourself.

:::note[What has been tried]
The messages here are the program's own. On Ubuntu 24.04 with the restriction on, with `bwrap-userns-restrict` in `/etc/apparmor.d`, `openclank doctor` says the sandbox works, the commands bubblewrap runs are confined by the profile, and the profile is still in force after a restart. On Ubuntu 26.04.1, with bubblewrap 0.11.1, the restriction on and `bwrap-userns-restrict` switched on as it ships, `openclank doctor` says the sandbox works and auto runs with no setup: a write inside the project and reading commands run without asking, a write to the home folder fails and asks, and the network is blocked. The commands that put the profile there, Ubuntu 25.10, containers, and the install commands on Debian, Fedora, Arch and openSUSE haven't been run: the package names are checked against each distribution's package lists, and the 25.10 profile against its `apparmor` package.
:::
