---
title: "Commands"
description: "Every slash command, and the !command and @path syntax."
---

Type a command at the start of the input. `/` opens a menu of the commands, and `/help` lists every command in the session, with the most-used keys.

## Session

| Command | What it does |
| --- | --- |
| `/plan <task>` | Explores in read mode and proposes a plan; accepting it returns to your mode and starts the work. See [Plan](../plan-to-pull-request/#1-plan) in the walkthrough |
| `/goal [condition]` | Keeps working until the condition is met; alone, shows the goal; `/goal clear` stops it. A condition holds at most 4,000 characters. See [Goals](../sessions/#goals) |
| `/remote [line]` | Turns the [phone remote](../remote/) on and shows the QR code that pairs a phone. The first time, put the relay's line after the command. While remote is on, it shows a new code and a panel where you forget a phone or turn remote off |
| `/init [text]` | Has the model draft an `AGENTS.md` for the project |
| `/resume [number]` | Lists this folder's other sessions, last used first, and opens the one you pick; typing narrows the list. It runs on the model and at the effort it last ran at, whatever `--model` started `openclank` with. A session that's open in another terminal is taken over once you confirm. See [Continuing a session](../sessions/#continuing-a-session) |
| `/clear` | Starts a new session, on the model and effort in force; this one stays for `/resume` |
| `/compact [focus]` | Summarizes the earlier turns to free context; text after it says what the summary keeps. With nothing to summarize, it sends nothing and says so. See [Cost and context](../sessions/#cost-and-context) |
| `/undo` | Puts back the files the last turn changed; run it again for the turn before. A command's or an agent's changes stay, except to a file the turn's own edits changed. If a file has changed since the turn, `/undo` asks first. See [Undoing a turn](../sessions/#undoing-a-turn-undo) |
| `/diff` | Opens a list of the files changed since the last commit, untracked files included; Enter reads one. It opens during a turn too. See [Reviewing changes](../sessions/#reviewing-changes-diff) |
| `/find <words>` | Searches the session, or the thread open in its place, in the full-screen view; Ctrl+F does too. See [Search](../sessions/#search) |
| `/fork` | Continues in a copy of the session, whole or from one of your messages, on the model and at the effort the session last ran at; the original stays as it is. Typing narrows the list of messages. See [Forking a session](../sessions/#forking-a-session-fork) |
| `/tasks` | Lists what needs you, the [agents](../agents/#following-the-work-tasks) and commands in the background, and the todo list; Ctrl+T opens it too, in place of a list that's open |
| `/cost` | Shows what this session has spent, by model when it used several, with its tokens and its requests. See [Costs](../costs/#where-you-see-it) |
| `/exit`, `/quit` | Quits |

## Settings

| Command | What it does |
| --- | --- |
| `/model [name]` | Opens a list of the models you can switch to. Each has its prices per million tokens, in and out, and its context; `recommended` marks the one the catalog recommends for its endpoint, and `default` the one new sessions start on. Typing narrows the list, Enter switches this session to the selected model, and Tab switches and also saves the model as your default. With a name, switches to that model; Tab completes the name. See [Choosing a model](../models/#choose-a-model) |
| `/setup` | Adds an endpoint and a model, or changes an API key, with setup's questions in the terminal, then continues this session on the model you set up. See [Setup in a session](../models/#setup-in-a-session) |
| `/effort` | Picks how hard this session's model reasons, for a model that takes an effort level |
| `/theme` | Picks the colors: `auto`, `dark`, `light` or `terminal`, saved for later sessions |
| `/permissions [mode]` | Opens the [`/permissions` panel](../permissions/#the-permissions-panel), which has two tabs: Modes, to pick a mode, and Rules, with every rule in force and the autonomy switches to turn on or off. With a mode's name, switches to that mode: `auto` always means auto in the sandbox, and `auto --no-sandbox` turns the sandbox off. `/permissions add <words>` and `/permissions remove <words>` [add and remove an allow rule](../permissions/#adding-and-removing-a-rule-in-a-session), and say what they did in one line |
| `/config` | Opens a panel with two tabs. Config holds your settings, which are saved as you pick them. Status shows the version, the model, the sandbox, your endpoints, and the files your settings, rules and instructions come from |
| `/mcp [add\|remove\|context7]` | Lists your [MCP servers](../mcp/) and whether each started here, with how many tools it offers, and offers [Context7](../mcp/#context7) while it isn't configured. `/mcp add`, `/mcp remove` and `/mcp context7` change them [from the session](../mcp/#in-a-session) |
| `/doctor` | Runs [`openclank doctor`](../troubleshooting/#openclank-doctor)'s checks inside the session: that the endpoints can be reached and their keys read, and the sandbox, with each MCP server as the session's start found it |
| `/help` | Lists the commands and keys |

Anything else that starts with `/` and isn't a command or a skill isn't sent. The session says: "/name isn't a command; /help lists them. Start with a space to send it as a message."

## Built-in skills

| Command | What it does |
| --- | --- |
| `/review [text]` | Has the reviewer agent review the current changes |
| `/fix [text]` | Fixes what you name, or the last review's findings |
| `/test [text]` | Runs the tests and explains any failure |
| `/commit [text]` | Commits the changes in the repository's own style |
| `/pr [text]` | Pushes the branch and opens a pull request; on the default branch it first creates a branch named `openclank/<slug>` |
| `/create [skill\|agent] [text]` | Has the model write a new skill or agent file into the project's `.openclank` folder, from what you say it should do; alone, the model asks which. See [Writing one with /create](../instructions-and-skills/#writing-one-with-create) |
| `/<skill> [text]` | Runs one of your [skills](../instructions-and-skills/) with your text |

[A task from plan to pull request](../plan-to-pull-request/) shows the first five at work. A skill of yours or the project's with the same name as a built-in skill replaces it.

## In a message

| Syntax | What it does |
| --- | --- |
| `!command` | Runs the command directly, between turns, without asking, because you typed it. You see its result, and the model receives it with your next message |
| `@path` | Attaches the file to your message. At the end of the input, Tab completes the path. See [Completing an @path](../sessions/#completing-an-path) |
| An image's path | Attaches the image, for models that accept images |
