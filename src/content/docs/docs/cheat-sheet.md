---
title: "Cheat sheet"
description: "The commands, keys, modes and options you use most, on one page."
---

This page lists the commands, keys, modes and options you use most. Each section links to its full reference.

## Start and continue

| Command | Does |
| --- | --- |
| `openclank` | Opens a session in this folder; the first time, with nothing set up, it starts setup first |
| `openclank --continue` | Continues the session you used last in this folder |
| `openclank --resume <id>` | Continues the session with that id |
| `openclank setup` | Adds an endpoint and picks a model |
| `openclank doctor` | Checks what a session needs, without calling a model |
| `openclank exec "<task>"` | Runs one task without the interface |
| `openclank --model <endpoint/model>` | Opens a session on that model |
| `openclank --remote` | Opens a session with the [phone remote](../remote/) on |
| `openclank mcp add <name> -- <command>` | Adds an MCP server; `--url <url>` for one at an address |

More in the [CLI reference](../cli/).

## In a session

| Command | Does |
| --- | --- |
| `/help` | Lists the commands and keys |
| `/plan <task>` | Explores in read mode and proposes a plan |
| `/goal [condition]` | Keeps working until the condition is met |
| `/init [text]` | Has the model draft an `AGENTS.md` for the project |
| `/test [text]` | Runs the tests and explains any failure |
| `/review [text]` | Has the reviewer agent review the current changes |
| `/fix [text]` | Fixes what you name, or the last review's findings |
| `/commit [text]` | Commits in the repository's own style |
| `/pr [text]` | Pushes the branch and opens a pull request |
| `/diff` | Lists the changed files; Enter reads one |
| `/undo` | Puts back the files the last turn changed |
| `/tasks` | Lists what needs you, the background agents and commands, and the todo list |
| `/model [name]` | Lists the models with their prices and context, or switches to the one named. In the list, typing narrows it, Enter switches and Tab also saves the model as your default |
| `/setup` | Adds an endpoint and a model, or changes an API key |
| `/effort` | Picks how hard the model reasons |
| `/permissions [mode]` | Picks a mode and shows the rules, or switches to the mode named |
| `/permissions add <words>`, `/permissions remove <words>` | Adds or removes an allow rule of yours |
| `/config` | Opens your settings and the session's status |
| `/mcp [add\|remove\|context7]` | Lists your MCP servers and whether they started; adds or removes one |
| `/doctor` | Checks that the endpoints can be reached and their keys read, and the sandbox, as `openclank doctor` does |
| `/theme` | Picks the colors |
| `/cost` | Shows what this session has spent |
| `/compact [focus]` | Frees context |
| `/clear` | Starts a new session |
| `/resume [number]` | Opens another of this folder's sessions; typing narrows the list |
| `/fork` | Continues in a copy of the session; typing narrows the list of messages |
| `/find <words>` | Searches the screen |
| `/remote [line]` | Turns the phone remote on, to use this session from your phone |
| `/create [skill\|agent] [text]` | Has the model write a new skill or agent for the project |
| `/<skill> [text]` | Runs one of your skills with your text |
| `/exit`, `/quit` | Quits |

More in [Commands](../commands/).

## Keys

| Key | Does |
| --- | --- |
| Enter | Sends |
| Alt+Enter or Ctrl+J | New line |
| Esc or Ctrl+C | Stops the turn |
| Ctrl+C twice, or Ctrl+D | Quits, on an empty input |
| Ctrl+O | Shows long output whole |
| Ctrl+T | Opens `/tasks`, in place of a list that's open; does nothing while a question is open |
| Ctrl+F | Searches the screen |
| Ctrl+R | Searches what you sent earlier |
| Shift+Tab | Switches the mode: `ask`, `allow`, `read`, `auto`; `auto (no sandbox)` comes before `auto` once the session chose it, and the step from it to `auto` leaves `● sandbox ready` |
| `y`, `a` and `n` | Answer an approval: `y` yes, `a` yes and don't ask again, `n` no |
| Esc, on an approval | Answers no |
| Drag, right-click | Copy anything on the screen, paste |

More in [Keyboard shortcuts](../keys/).

## Agents

| In `/tasks` | Does |
| --- | --- |
| Enter | Opens an agent's thread |
| `x`, `X` | Stops the selected task, or every agent |

More in [Agents](../agents/).

## Modes

| Mode | Edits | Commands |
| --- | --- | --- |
| `read` | None | Read-only ones run; the rest ask |
| `ask`, the default | Ask | Read-only ones and your allow rules run; the rest ask |
| `allow` | Without asking, inside the workspace | As in `ask`, plus simple file commands inside the workspace, on Linux and macOS |
| `auto` | Without asking, inside the workspace | In the sandbox, without asking |

More in [Permissions](../permissions/).

## In a message

| Syntax | Does |
| --- | --- |
| `!command` | Runs the command directly |
| `@path` | Attaches the file; Tab completes the path |

## Headless

| Option | Does |
| --- | --- |
| `--model <endpoint/model>` | The model for this run |
| `--mode <mode>` | The mode for this run |
| `--continue` | Continues the session you used last in this folder |
| `--json` | Prints every record as a JSON line |
| `--stream` | With `--json`, also prints text, reasoning and spending as they stream |
| `--no-sandbox` | In auto mode, runs commands as you, without the sandbox; in another mode, changes nothing |
| `--max-budget-usd <USD>` | Sends no further request once the run has spent this many dollars |

More in [Headless mode](../headless/).

## Files

| File | Holds |
| --- | --- |
| `~/.config/openclank/config.toml` | Your settings, endpoints, roles, MCP servers and hooks |
| `~/.config/openclank/rules.toml` | Your permission rules |
| `~/.config/openclank/AGENTS.md` | Your standing instructions |
| `<repository>/AGENTS.md` | The project's instructions |
| `<repository>/.openclank/` | The project's skills, agents and stricter rules |
| `~/.agents/skills/`, `<repository>/.agents/skills/` | Skills other tools such as Codex read too |

On Windows, `~/.config/openclank` is `%APPDATA%\openclank`, and `~/.agents` is in your home folder, `%USERPROFILE%\.agents`. More in [Configuration](../configuration/).
