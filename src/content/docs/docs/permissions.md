---
title: "Permissions"
description: "The four permission modes, what always asks, what never runs, and your own rules."
---

The session's mode, your rules and a few built-in lists decide what the model may do without asking. Your rules live outside the repository, and a repository can only make them stricter.

## Modes

| Mode | Edits | Commands |
| --- | --- | --- |
| `read` | None: the edit tools aren't offered | Built-in read-only commands run; anything else asks, with no `Yes, and don't ask again` choice |
| `ask`, the default | Ask | Built-in read-only commands and your allow rules run; anything else asks |
| `allow` | Made without asking, inside the workspace | As in `ask`. On Linux and macOS, also `mkdir`, `touch`, `cp` and `mv` on plain paths inside the workspace, and `rm` of files this session created. A `cp` or `mv` that names [a file your configuration links to](../security/#files-your-configuration-links-to), or a folder that holds one, asks |
| `auto` | Made without asking, inside the workspace | Run inside the [sandbox](../sandbox/) without asking |

Choose the mode a session starts in with `--mode`, or with `mode` in your configuration, which the Default mode line of [`/config`](../configuration/#config) saves for the next start. During a session, switch in the [`/permissions` panel](#the-permissions-panel), with `/permissions <mode>`, or with Shift+Tab. A change leaves one line in the session, such as `Mode: allow`; a switch to the mode already in force leaves nothing. A switch to auto mode [first checks the sandbox](../sandbox/#when-auto-checks-the-sandbox). When the sandbox works, the switch leaves `Mode: auto`, then `● sandbox ready`. When the switch is refused, the session shows only why, and nothing changes. Only the switch to `auto` can be refused. `/plan` switches to read mode until you accept its plan, and accepting returns to the mode you planned from; [Plan](../plan-to-pull-request/#1-plan) says what that means for the sandbox.

Shift+Tab switches to the next mode in turn: ask, allow, read, then auto, then ask again. It changes the status line and, except for two steps in a session that chose auto without the sandbox, leaves no line in the session. In an ordinary session no number of presses turns the sandbox off. In a session that already chose [auto without the sandbox](#auto-without-the-sandbox), the order is ask, allow, read, `auto (no sandbox)`, auto, then ask again, each press into `auto (no sandbox)` leaves the line that says the sandbox is off, and the next press, from `auto (no sandbox)` to `auto`, leaves `● sandbox ready`, with no line naming the mode. Every other press is silent, the one from read to auto included. If a press to auto finds the sandbox unavailable, the session shows why once and the mode stays as it is; later presses pass over auto. `/help` says of the key: `auto (no sandbox) comes before auto once you chose it`.

### Auto without the sandbox

Auto mode normally runs commands in the [sandbox](../sandbox/). Without it, commands run as you, without asking. One rule decides which: `auto` always means the sandbox, and `auto (no sandbox)` never does. The sandbox is off exactly while the session's mode is `auto (no sandbox)`, and a switch to any other mode turns it back on.

The session is in `auto (no sandbox)` only when you ask for it:

- When you start `openclank`, with `--mode auto --no-sandbox`. `--no-sandbox` turns the sandbox off only for a start in auto, wherever auto came from: with `mode = "auto"` saved, `--no-sandbox` alone does it. With a start in any other mode, the flag changes nothing that runs.
- As your saved default, with `mode = "auto-no-sandbox"` in your own `config.toml`; see [Saved as your default](#saved-as-your-default).
- During a session, by typing `/permissions auto --no-sandbox`, or picking `auto (no sandbox)` in the panel, from the terminal or a [paired phone](../remote/).
- With Shift+Tab, but only in a session that already chose it: one started with `--no-sandbox`, in whatever mode; one started from the saved mode; or one where `auto (no sandbox)` was typed or picked.

A hook, a skill and the model can't turn the sandbox off. Everything under [What always asks](#what-always-asks) and [What never runs](#what-never-runs) still applies. The status line shows `auto (no sandbox)`, in the warning color, while it's off, and each switch into it leaves `The sandbox is off: commands run as you, without asking.` From a mode other than auto, that line follows `Mode: auto`.

To turn the sandbox back on, switch to any other mode. `/permissions auto` goes to auto in the sandbox, from `auto (no sandbox)` too; if the sandbox can't be used, that switch is refused, changes nothing and says why. A command that is already running finishes as it started, and [agents](../agents/#what-an-agent-may-do) follow the session from their next command. If you leave `auto (no sandbox)` while an agent, a background command or a command the turn waits for is running, the session adds one line:

```text
Commands already running finish outside the sandbox; agents use it from their next command.
```

`--no-sandbox` applies to the first session only. `/clear`, `/resume` and `/fork` hand on the mode and the sandbox as they stood, and so do `/setup`, `/mcp add`, `/mcp remove` and `/mcp context7`, which open the same session again. Each keeps `auto (no sandbox)` on Shift+Tab once the session chose it. A new start of `openclank` goes by its command line and your configuration again.

#### Saved as your default

`mode = "auto-no-sandbox"` in your own `config.toml` starts every session, and every [`openclank exec`](../headless/) run, in `auto (no sandbox)`. The Default mode line of [`/config`](../configuration/#config) saves it, listed there as `auto (no sandbox)`; it applies from the next start.

- Only your own file may hold it. A repository's `.openclank/config.toml` can't set `mode` at all, and one that does [stops the start](#what-a-repository-can-set).
- `--mode` wins over it, and `--mode auto` means the sandbox.
- Every start from it shows the mode in the warning color and the line that says the sandbox is off. `openclank exec` writes that line to standard error.
- In a folder you haven't trusted yet, the [trust question](#trusting-a-folder) has the row `Sandbox off, as mode in config.toml asks`.

#### In your home folder or at a root

`auto (no sandbox)` starts where the workspace is your home folder or a root, such as `/` or `C:\`, however you ask for it. Its line then says what file edits reach:

```text
The sandbox is off: commands run as you, without asking. This is your home folder, so file edits reach all of it too.
```

At a root it ends `This is a root folder, so file edits reach every file you can write too.` Auto in the sandbox is [refused there](../sandbox/#your-home-folder-or-a-root). So when you leave `auto (no sandbox)` there while an agent or a command is running, the line is:

```text
Commands already running finish outside the sandbox. Here, agents' next commands are refused; their file edits go on.
```

An agent keeps the mode it started with, so one started in `auto (no sandbox)` is still in auto after you switch: its commands need the sandbox, which is refused there, and its edits inside the workspace go on without asking. Stop the agent in [`/tasks`](../agents/#following-the-work-tasks) if you don't want that.

## The /permissions panel

`/permissions` alone opens a panel with two tabs, Modes and Rules. Tab, Shift+Tab or the left and right arrows switch between them, Enter picks, and Esc closes the panel, leaving nothing in the session. Typing closes it too, and what you typed goes into the input. Each tab starts with a link to this page.

The **Modes** tab says what no mode changes, then lists the modes:

```text
Every mode asks before a push, an unlisted site, an MCP tool without a rule and
a file outside the workspace. Deny rules always refuse.
    read   Refuses edits; read-only commands run, others ask
❯ ● ask    Asks before each edit and each command that isn't read-only
    allow  Edits the workspace without asking; most commands still ask
    auto   Edits and runs commands in the sandbox unasked; asks to leave it
    auto (no sandbox)  Edits the workspace and runs commands as you, unasked
```

The cursor starts on the mode in force, marked `●`, so pressing Enter right away changes nothing. Picking a mode does what `/permissions <mode>` does. Once a switch to auto has been refused, its row shows why, dimmed, and the cursor passes over it; `auto (no sandbox)` can still be picked, and the Status tab of `/config` gives the whole reason. A later switch to auto that works makes the row available again. The list always has these five rows, with `●` on the one in force, `auto (no sandbox)` included.

The **Rules** tab shows:

- **Rules.** Its heading adds `in auto, allow rules let commands leave the sandbox`. Under it is every rule in force: `allow`, `ask` or `deny`, the rule, and the file it came from, or `built in`. A line then says how to change them, `/permissions add <words> adds an allow rule; remove <words> takes one out`, and a problem reading a rules file follows, marked `!` and ending `using the rules read before it broke`.
- **Autonomy.** Its heading adds `off by default; turning one off removes its rules, yours too`. Under it is each of the three [switches](#autonomy-switches), `on` or `off`, with the rules it adds and a line of what it risks.

Under them is a list: `Keep as it is`, which is selected first, so pressing Enter right away changes nothing, then `Turn on:` or `Turn off:` and each switch's name. Turning a switch on or off leaves one line, such as `Turned on: Git without asking` or `Turned off: Git without asking`. If OpenClank has no configuration folder to keep the switches in, the tab has no Autonomy and no list.

## What always asks

In every mode:

- An edit, a read or a write outside the workspace.
- A command that would write a protected path, unless an allow rule of yours covers the command: inside any `.git`, any `.openclank/config.toml`, OpenClank's own folders, or [a file your configuration links to](../security/#files-your-configuration-links-to). In auto it runs in the sandbox, which keeps the workspace's `.git` and `.openclank` and OpenClank's own files read-only. The edit tools [never write one](#what-never-runs).
- A command that names a secret file, such as `.env` or a private key.
- `git push`, unless a rule of yours allows it, force pushes included.
- `git push --mirror`, whatever your rules allow, since it deletes every branch and tag the remote has and this repository doesn't.
- A `git` command with an option that names a program for Git to run, whatever your rules allow: a global option other than `-C` and a few harmless ones, a `<transport>::` address, `--upload-pack` or `-u`, `--receive-pack` or `--exec`, or `-s` or `--strategy`.
- A command OpenClank can't parse, such as one that uses shell syntax it doesn't support.
- A call to an [MCP server's](../mcp/) tool, unless an allow rule names it; in read mode it asks even then.
- `web_fetch` of a host outside the documentation sites it reads freely, unless you've allowed the host.

## What never runs

A built-in deny list refuses these commands, and no rule lifts it: `rm -rf` of `/` or `~`, `mkfs`, and `dd` onto a device.

A force push isn't on it. It's a push like any other: it asks unless the [push switch](#autonomy-switches) or a rule of yours allows it, and then it runs. To keep a branch's history from being rewritten, protect the branch in your Git host's settings.

The edit tools never write a protected path: inside any `.git`, any `.openclank/config.toml`, OpenClank's own folders, or [a file your configuration links to](../security/#files-your-configuration-links-to). The call is refused in every mode, and the model is told `The requested path is protected and is never written; change files elsewhere.`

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
- `fetch` lists the hosts `web_fetch` reaches without asking. `"*"` lets auto mode fetch from any host without asking; the other modes still ask.
- `Yes, and don't ask again` on a prompt saves an allow rule for that project only, in OpenClank's data folder, never in the repository. The choice names the rule it saves, unless the rule is the command shown. The session then names what it saved, when the allowed call starts: `Added allow rule: touch note.txt`, `Added allow rules: touch a.txt, mkdir -p` for more than one, or `Added allowed site: example.com` for a page. The Rules tab of `/permissions` lists it with the file it's in. To undo it, [`/permissions remove <words>`](#adding-and-removing-a-rule-in-a-session) with the words the line named takes an allow rule out again, one rule at a time; or edit that file. An allowed site is a `fetch` host, which `/permissions remove` leaves alone: take it out of `fetch` in that file. On a question to [leave the sandbox](../sandbox/#the-question-to-leave), the choice ends `outside the sandbox too`, and so does the line: `Added allow rule: touch o.txt, outside the sandbox too`.
- The two other lasting answers, for edits and for reads outside the workspace, last for the session and save no rule; [Approvals](../sessions/#approvals) describes them.
- OpenClank doesn't start while a rules file can't be read or isn't valid. [A rules file that can't be read](#a-rules-file-that-cant-be-read) says what happens then, and when a file breaks during a session.
- In auto mode, your allow rules also decide what [leaves the sandbox without asking](../sandbox/#what-leaves-without-asking).

### Adding and removing a rule in a session

`/permissions add <words>` adds an allow rule, and `/permissions remove <words>` takes one out:

```text
/permissions add cargo build
/permissions remove cargo build
```

- **Add** saves the rule for this project only, in the file `Yes, and don't ask again` saves to, and it decides from the next command on. The words are a command prefix, as in `rules.toml`, so `cargo` covers `cargo build`. The session then says `Added allow rule: cargo build`. A `*` or a quote is refused with ``Not a rule: a rule is a command prefix and needs no wildcard or quotes; `cargo` covers `cargo build`.``, and an operator or an assignment with `Not a rule: a rule is a command prefix: plain words, no operators or assignments`.
- **Add refuses a rule that would change nothing**, and says why:

  ```text
  Not added: `cargo build` is already an allow rule of yours, in <the file that holds it>.
  Not added: the built-in deny list refuses removing / or ~ recursively, and no rule lifts it.
  Not added: the deny rule `docker system prune` in <your rules.toml> refuses it. Take that rule out of the file first.
  ```

  The first is for a rule you already have, the second for one the built-in deny list always refuses, and the third for one a deny rule of yours refuses with whatever words follow. A broader rule is still added: with that deny rule, `/permissions add docker` works. An MCP tool's name is compared with a deny rule as written, capitals included, on every system. A rule that names a whole MCP server covers each of its tools, so with `mcp__github` denied or allowed, `/permissions add mcp__github__list` gets one of these:

  ```text
  Not added: the deny rule `mcp__github` in <your rules.toml> refuses it. Take that rule out of the file first.
  Not added: `mcp__github` is already an allow rule of yours, in <the file that holds it>.
  ```
- **Remove** takes the rule out of that file and out of your own `rules.toml`, whichever holds it. So it takes back a rule that `Yes, and don't ask again` saved, one you wrote, or one an [autonomy switch](#autonomy-switches) added; a switch that loses a rule reads `off`. Give the rule as the Rules tab shows it. Deny rules, ask rules, `fetch` hosts and a repository's configuration stay as they are. The session then says `Removed allow rule: cargo build`. When no allow rule of yours matches, it says ``No allow rule of yours reads `npm test`.``
- **Either one** leaves that one line in the session and doesn't open the panel; the Rules tab of `/permissions` shows the rules as they now are. While a rules file is broken, a `!` line under it names the file.

`/permissions allow` alone still switches to allow mode and adds no rule. Words after a mode's name, as in `/permissions allow cargo build`, change nothing: the session says ``` `/permissions allow cargo build` isn't one of its forms. Use /permissions alone for the panel, /permissions read, ask, allow, auto or auto --no-sandbox to switch the mode, or /permissions add or remove <words> to change an allow rule.```

## What a repository can set

A repository's rules file is `<project>/.openclank/config.toml`, at its root or in any folder down to where you started. You write it by hand: no command creates it. It isn't your own settings file of the same name, `~/.config/openclank/config.toml`, and takes none of its keys. It may add ask and deny rules and secret patterns, never allow rules or hosts:

```toml
# .openclank/config.toml
ask = ["make deploy"]
deny = ["terraform apply"]
exclude = ["fixtures/keys/"]
```

`exclude` patterns use `.gitignore` syntax, relative to the folder that holds that `.openclank`, and add to the built-in secret names; the file tools then treat those files as secret. It takes only `ask`, `deny` and `exclude`. Any other key in this file is refused, with the reason shown, and OpenClank doesn't start until the file is fixed.

### A rules file that can't be read

A rules file is your own `rules.toml`, the file a project's saved rules are in, or a project's `.openclank/config.toml`. While one of them can't be read or isn't valid, OpenClank doesn't start. It names the file and the problem, and exits with status 1:

```text
openclank: <project>/.openclank/config.toml, line 1: unknown field `allow`, expected one of `ask`, `deny`, `exclude`; nothing was started. Fix the file and run again.
```

[`openclank exec`](../headless/) does the same, and starts no session. `openclank doctor` and `openclank --help` still run.

A file that breaks during a session doesn't end the session. The rules and the `exclude` patterns last read from that file stay in force, and one note says so, once:

```text
<project>/.openclank/config.toml, line 1: unclosed array, expected `]`. The rules and exclusions read before it broke still apply; your next message after a fix reads it again.
```

Fix the file and send your next message: the file is read again then. Meanwhile `/permissions add` still saves a rule to the project's saved rules, and adds a line that starts `!` and names the broken file. If the broken file is the one that holds the saved rules, the rule isn't saved, and the session says `The rule was not saved:` with the file and the problem.

## Trusting a folder

The first time you start `openclank` in a folder, a screen of its own asks whether you trust the folder: OpenClank and the models you use can read, edit and run files there as your permission settings allow, and the folder's Git configuration can run programs whenever Git runs there. When the [sandbox](../sandbox/) can't be used there, one row under the question says why, how to fix it, and the two ways to run auto without it. When the session is about to start in [`auto (no sandbox)`](#auto-without-the-sandbox), the row reads `Sandbox off, as --no-sandbox asked`, or `Sandbox off, as mode in config.toml asks` when your saved mode asked for it. In your home folder or at a root it names the folder too, as in `Sandbox off, as --no-sandbox asked. This is your home folder.`; at a root it ends `This is a root folder.` Choose `Trust and continue` or `No, exit`. The answer is remembered, and nothing of the question is left on the screen. [Keyboard shortcuts](../keys/#on-the-trust-question) lists the question's keys.

The question is about the project: inside a Git repository it asks about, and remembers, the repository's top folder, whichever of its folders you start in; outside one, the folder you start in.

No command takes the answer back. To take it back by hand, delete the folder's path from the list in `trusted-folders.json`, in the [data folder](../configuration/#environment-variables), and leave the rest valid JSON; `openclank` then asks again there.

## Autonomy switches

For auto mode left to run on its own, the Rules tab of `/permissions` lists three switches under `Autonomy`, all off by default, and offers to turn each on or off. A switch is only a set of ordinary rules: turning it on adds them to your own `~/.config/openclank/rules.toml`, for every project, and turning it off takes out exactly those, even one you'd written yourself before. The [Rules tab](#the-permissions-panel) shows each switch with the rules it adds and a line of what it risks; the table below gives the risk in full. A repository can't turn one on.

| Switch | Adds | What it risks |
| --- | --- | --- |
| Git without asking | `allow` for `git add`, `git commit`, `git merge`, `git switch`, `git checkout`, `git branch`, `git stash`, `git fetch` and `git pull` | A convenience, not a boundary. These run outside the sandbox as your own user account, with the repository's Git hooks: a sandboxed command can plant a hook in the project, or a nested repository whose hooks a later fetch or pull runs. Fetch and pull reach any address, not only `origin`. `git remote` and `git config` still ask, so `origin` can't be repointed unasked |
| Push to origin without asking | `allow` for `git push origin` | Your commits leave this computer for `origin` unasked, and a push can delete a branch or tag there. It includes force pushes, which can rewrite a branch's history; protect branches you never want rewritten in your Git host's settings. A push to any other address still asks, and so does `--mirror` |
| Fetch any site without asking in auto mode | `fetch` for `"*"` | A page can steer the model, and a fetch's address can carry data out |

A `git` command with an option that names a program for Git to run still asks with the switches on, as [What always asks](#what-always-asks) says.
