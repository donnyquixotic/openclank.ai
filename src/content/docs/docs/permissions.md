---
title: "Permissions"
description: "The four permission modes, what always asks, what never runs, and your own rules."
---

What the model may do without asking is decided by the session's mode, your rules and a few built-in lists. The rules live outside the repository, and a repository can only make them stricter.

## Modes

| Mode | Edits | Commands |
| --- | --- | --- |
| `read-only` | None: the edit tools aren't offered | Built-in read-only commands run; anything else asks, with no "don't ask again" |
| `ask`, the default | Ask | Built-in read-only commands and your allow rules run; anything else asks |
| `auto-edit` | Made without asking, inside the workspace | As in `ask`, plus `mkdir`, `touch`, `cp` and `mv` on plain paths inside the workspace, and `rm` of files this session created; on Linux and macOS |
| `full-auto` | Made without asking, inside the workspace | Run inside the [sandbox](../sandbox/) without asking |

Choose the mode with `--mode`, with `mode` in your configuration, or during a session with `/permissions <mode>` or in `/config`. A change leaves one line in the conversation, such as `Mode: auto-edit`. A switch to full-auto leaves `Mode: full-auto · sandbox ready`, since it checks the [sandbox](../sandbox/#without-a-sandbox) first; one refused shows only why. `/plan` switches to read-only until you accept its plan.

## The /permissions panel

`/permissions` alone opens a panel headed `Permissions  in full at https://openclank.ai/docs/permissions`, this page. It shows:

- **Mode,** the mode in force, then `switch with /permissions read-only, ask, auto-edit or full-auto`.
- **Rules,** every rule in force: `allow`, `ask` or `deny`, the rule, and the file it came from, or `built in`. A problem reading a rules file follows, marked `!`.
- **Autonomy,** `off by default; turning one off removes its rules, yours too`: each of the three [switches](#autonomy-switches), `on` or `off`, with the rules it adds and a line of what it risks.

Under the panel is a list: `Keep as it is`, which is selected first, so Enter at once changes nothing, then `Turn on:` or `Turn off:` and each switch's name. The panel shows only while that list is open, and closing it with Esc leaves nothing in the conversation. Turning a switch leaves one line, such as `Turned on: Git without asking` or `Turned off: Git without asking`. Where OpenClank has no configuration directory to keep the switches in, the panel has no Autonomy and no list, and Esc closes it.

## What always asks

In every mode:

- an edit, a read or a write outside the workspace;
- a write to a protected path: `.git`, any `.openclank/config.toml`, or OpenClank's own directories;
- a command that names a secret file, such as `.env` or a private key;
- `git push`, unless a rule of yours allows it, force pushes included;
- `git push --mirror`, whatever your rules allow, since it deletes every branch and tag the remote has and this repository doesn't;
- a `git` command with an option that names a program for Git to run, whatever your rules allow: a global option other than `-C` and a few harmless ones, a `<transport>::` address, `--upload-pack` or `-u`, `--receive-pack` or `--exec`, or `-s` or `--strategy`;
- a command OpenClank can't read into its parts, such as one using shell syntax it doesn't follow;
- a call to an [MCP server's](../mcp/) tool, unless an allow rule names it;
- `web_fetch` of a host outside the documentation sites it reads freely, unless you've allowed the host.

## What never runs

A built-in deny list that no rule lifts: `rm -rf` of `/` or `~`, `mkfs` and `dd` onto a device.

A force push isn't on it. It's a push like any other: it asks unless the [push switch](#autonomy-switches) or a rule of yours allows it, and then it runs. To keep a branch's history from being rewritten, protect the branch in your Git host's settings.

A [hook](../hooks/) of yours can also refuse a call before it runs. A hook can never allow one.

## How a command is decided

A command line is split at the shell's operators into the simple commands it runs. Then:

1. A deny rule, or the built-in deny list, refuses it if it matches any part, including parts inside a subshell or a substitution.
2. An ask rule makes it ask if it matches any part.
3. Otherwise each top-level part must be allowed: by the mode, by an allow rule, or by being a built-in read-only command such as `ls`, `cat`, `grep`, `rg`, `find`, `git status` or `git log`. If any part isn't, the command asks.

## Rules

Rules are command prefixes, in TOML:

```toml
# ~/.config/openclank/rules.toml
allow = ["cargo test", "npm run lint"]
ask = ["cargo publish"]
deny = ["docker system prune"]
fetch = ["docs.example.com"]
```

- `allow`, `ask` and `deny` match a command that starts with the rule's words.
- `fetch` lists hosts `web_fetch` reaches without asking. `"*"` lets full-auto fetch any site without asking; other modes still ask.
- "Yes, and don't ask again" on a prompt saves an allow rule for that project only, in OpenClank's data directory, never in the repository. The choice names the rule it saves. `/permissions` lists it with the file it's in; edit that file to change or remove it.
- While a rules file can't be read, every command asks, and the session says which file and why.

## What a repository can set

A repository's `.openclank/config.toml`, at its root or in any folder down to where you started, may add ask and deny rules and secret patterns, never allow rules or hosts:

```toml
# .openclank/config.toml
ask = ["make deploy"]
deny = ["terraform apply"]
exclude = ["fixtures/keys/"]
```

`exclude` patterns read as `.gitignore` lines, relative to the folder holding that `.openclank`, and add to the built-in secret names; the file tools then treat those files as secret. Any other key in this file is refused, with the reason shown.

## Trusting a folder

The first time you start `openclank` in a folder, it asks on a screen of its own whether you trust it: OpenClank and the models you use can read, edit and run files there as your permission settings allow, and the folder's Git configuration can run programs whenever Git runs there. Choose "Trust and continue", or "No, exit". The answer is remembered, and nothing of the question is left on the screen.

## Autonomy switches

For full-auto left to run on its own, `/permissions` lists three switches under "Autonomy", all off by default, and offers to turn each on or off. A switch is nothing but ordinary rules: turning it on adds them to your own `~/.config/openclank/rules.toml`, for every project, and turning it off takes out exactly those, even one you'd written yourself before. The [panel](#the-permissions-panel) shows each switch with the rules it adds and a line of what it risks; the table says it in full. A repository can't turn one on.

| Switch | Adds | What it risks |
| --- | --- | --- |
| Git without asking | `allow` for `git add`, `git commit`, `git merge`, `git switch`, `git checkout`, `git branch`, `git stash`, `git fetch` and `git pull` | A convenience, not a boundary. These run outside the sandbox as your own user account, with the repository's Git hooks: a sandboxed command can plant a hook in the project, or a nested repository whose hooks a later fetch or pull runs. Fetch and pull reach any address, not only `origin`. `git remote` and `git config` still ask, so `origin` can't be repointed unasked |
| Push to origin without asking | `allow` for `git push origin` | Your commits leave this computer for `origin` unasked, and a push can delete a branch or tag there. It includes force pushes, which can rewrite a branch's history; protect branches you never want rewritten in your Git host's settings. A push to any other address still asks, and so does `--mirror` |
| Fetch any site without asking in full-auto | `fetch` for `"*"` | A page can steer the model, and a fetch's address can carry data out |

A `git` command with an option that names a program for Git to run still asks with the switches on, as [above](#what-always-asks).
