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
| `auto-edit` | Made without asking, inside the workspace | As in `ask` |
| `full-auto` | Made without asking, inside the workspace | Run inside the [sandbox](../sandbox/) without asking |

Choose the mode with `--mode`, with `mode` in your configuration, or during a session with `/permissions <mode>`. `/permissions` alone shows the mode and every rule in force, with the file it came from. `/plan` switches to read-only until you accept its plan.

## What always asks

In every mode:

- an edit, a read or a write outside the workspace;
- a write to a protected path: `.git`, any `.openclank/config.toml`, or OpenClank's own directories;
- a command that names a secret file, such as `.env` or a private key;
- `git push`;
- a command OpenClank can't read into its parts, such as one using shell syntax it doesn't follow;
- a call to an [MCP server's](../mcp/) tool, unless an allow rule names it;
- `web_fetch` of a host outside the documentation sites it reads freely, unless you've allowed the host.

## What never runs

A built-in deny list that no rule lifts: `rm -rf` of `/` or `~`, `mkfs`, `dd` onto a device, and a forced `git push` (`--force`, `-f`, `--force-with-lease` or a `+ref`).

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
- `fetch` lists hosts `web_fetch` reaches without asking.
- "Don't ask again" on a prompt saves an allow rule for that project only, in OpenClank's data directory, never in the repository. You can edit the rule before saving it.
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

The first time you start `openclank` in a folder, it asks whether you trust it: a session reads the folder's instructions and runs the commands you allow there, and Git's own configuration in it can run programs too. The answer is remembered.
