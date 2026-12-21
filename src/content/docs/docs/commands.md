---
title: "Commands"
description: "Every slash command, and the !command and @path syntax."
---

Type a command at the start of the input. `/` opens a menu of them, and `/help` lists them all in the session, with the keys used most.

## Session

| Command | What it does |
| --- | --- |
| `/plan <task>` | Explores in read mode and proposes a plan; accepting it returns to your mode and starts the work |
| `/goal [condition]` | Keeps working until the condition is met; alone, shows the goal; `/goal clear` stops it. A condition holds at most 4,000 characters. See [Goals](../sessions/#goals) |
| `/remote [line]` | Turns the [phone remote](../remote/) on and shows the QR code that pairs a phone; with the relay's line after it the first time. While remote is on, it shows a new code and a panel to forget a phone or turn remote off |
| `/init [text]` | Has the model draft an `AGENTS.md` for the project |
| `/resume [number]` | Lists this folder's other sessions, last used first, and opens the one you pick; typing narrows the list. One open in another terminal is taken over, once you say so. See [Continuing a session](../sessions/#continuing-a-session) |
| `/clear` | Starts a new conversation; this one stays for `/resume` |
| `/compact [focus]` | Summarizes the earlier turns to free context; text after it says what the summary keeps |
| `/undo` | Puts back the files the last turn changed; again for the turn before. A command's or an agent's changes stay, except to a file the turn's own edits changed. If a file has changed since the turn, it asks first. See [Undoing a turn](../sessions/#undoing-a-turn-undo) |
| `/diff` | Opens a list of the files changed since the last commit, untracked files included, and Enter reads one; it opens during a turn too. See [Reviewing changes](../sessions/#reviewing-changes-diff) |
| `/find <words>` | Searches the conversation, or the thread open in its place, in the full-screen view; Ctrl+F does too. See [Search](../sessions/#search) |
| `/fork` | Continues in a copy of the conversation, whole or from one of your messages; the original stays as it is. See [Forking a conversation](../sessions/#forking-a-conversation) |
| `/tasks` | Lists what needs you, the [agents](../agents/#following-the-work-tasks) and commands in the background, and the todo list; Ctrl+T opens it too |
| `/cost` | What this session has spent, by model when it used several, with its tokens and its requests. See [Costs](../costs/#where-you-see-it) |
| `/exit`, `/quit` | Quits |

## Settings

| Command | What it does |
| --- | --- |
| `/model [name]` | Opens a list of the models you can switch to, each with its prices per million tokens, in and out, its context and `recommended` beside the one the catalog recommends for its endpoint; or switches to the one named, and Tab completes the name |
| `/setup` | Adds an endpoint and a model, or changes a key, with setup's questions at the terminal, then continues this session on the model just set up. See [Setup in a session](../models/#setup-in-a-session) |
| `/effort` | Picks how hard this session's model reasons, for a model that takes an effort level |
| `/theme` | Picks the colors: `auto`, `dark`, `light` or `terminal`, saved for later sessions |
| `/permissions [mode]` | Opens a [panel](../permissions/#the-permissions-panel) in two tabs: Modes, to pick a mode, and Rules, with every rule in force and the autonomy switches to turn on or off; or switches to the mode named, `auto --no-sandbox` included |
| `/config` | Opens a panel with two tabs: Config, your settings, which save as you pick them; and Status, the version, the model, the sandbox, your endpoints, and the files your settings, rules and instructions come from |
| `/mcp [add\|remove\|context7]` | Lists your [MCP servers](../mcp/) and whether each started here, with how many tools it offers, and offers [Context7](../mcp/#context7) while it isn't configured. `/mcp add`, `/mcp remove` and `/mcp context7` change them [from the session](../mcp/#in-a-session) |
| `/help` | Lists the commands and keys |

Anything else that starts with `/` and isn't a command or a skill is refused, not sent: "/name isn't a command; /help lists them. Start with a space to send it as a message."

## Built-in skills

| Command | What it does |
| --- | --- |
| `/review [text]` | Has the reviewer agent review the current changes |
| `/fix [text]` | Fixes what you name, or the last review's findings |
| `/test [text]` | Runs the tests and explains any failure |
| `/commit [text]` | Commits the changes in the repository's own style |
| `/pr [text]` | Pushes the branch and opens a pull request; on the default branch it first creates a branch named `openclank/<slug>` |
| `/<skill> [text]` | Runs one of your [skills](../instructions-and-skills/) with your text |

A skill of yours or the project's with the same name as a built-in skill replaces it.

## In a message

| Syntax | What it does |
| --- | --- |
| `!command` | Runs the command yourself, between turns, without asking, since you typed it. Its result is shown, and reaches the model with your next message |
| `@path` | Attaches the file to your message |
| An image's path | Attaches the image, for models that accept one |
