---
title: "Keyboard shortcuts"
description: "Every key in a session, on the screen, on an approval and in /tasks."
---

`/help` in the session lists the commands and the keys used most, and `?` on an empty input does too. This page has every key.

## In a session

| Key | What it does |
| --- | --- |
| Enter | Sends the input |
| Alt+Enter, Ctrl+J, or a `\` at the end of a line | Starts a new line in the input |
| Up and Down | Move between the input's lines; past the first or the last, recall what you sent earlier in this project |
| Up, while a message is queued | Takes the queued message back into the input |
| Ctrl+R | Searches what you sent earlier in this project |
| Tab | On a `/model` line, completes the model's name as far as the models agree, or lists the ones that match |
| Esc | Stops the turn that's running, when the view is at the bottom |
| Esc Esc | Clears the input, which stays in the history |
| Ctrl+C | Stops the turn that's running; with none, clears the input, or on an empty input asks for a second press to quit |
| Ctrl+D | Quits, when the input is empty |
| Ctrl+O | Shows long output whole, or collapses it again |
| Ctrl+T | Opens [`/tasks`](#in-tasks) |
| Ctrl+Z | Suspends to the shell on Linux and macOS; `fg` brings the session back |
| Shift+Tab | Switches to ask, auto-edit or read-only in turn |
| `/` | Opens the menu of commands and skills; Tab completes, Enter runs |
| `?` | Lists the commands and keys, when the input is empty |

## On the screen

| Key or action | What it does |
| --- | --- |
| PgUp and PgDn | Move half a screen |
| The mouse wheel | Moves three rows a notch |
| Ctrl+Home and Ctrl+End | Jump to the start and to the latest |
| Esc or End, while scrolled up | Jumps to the latest |
| Dragging across text | Selects it, and copies it when you let go |
| Ctrl+C, while text is selected | Copies it |
| Shift while dragging | Selects with the terminal's own selection instead |
| Right-click | Pastes the clipboard into the input, through the same clipboard program as a copy; with none, it says what to install, and your terminal's own paste, such as Ctrl+Shift+V, still works |

[Copy and paste](../sessions/#copy-and-paste) says which program each uses and what the line after a copy means.

An open approval, menu or search takes Esc before the screen does. With [`tui = "scrollback"`](../sessions/#the-scrollback-screen), scrolling, selecting and pasting are the terminal's own.

## On an approval

| Key | What it does |
| --- | --- |
| `y` | Yes |
| `a` | The lasting choice, where there is one: "Yes, and don't ask again", or for an edit "Yes, and allow edits for the rest of this session", which switches to `auto-edit` |
| `n` | No |
| `o` | On a question from an agent, opens that agent's thread |
| Up and Down, then Enter | Pick a choice |

Keys typed just before the question appeared don't answer it.

## In /tasks

`/tasks`, or Ctrl+T, lists the background [agents](../agents/) and commands, and the todo list.

| Key | What it does |
| --- | --- |
| Up and Down | Move the selection |
| Enter | Opens the selected agent's thread, or the selected command's output |
| `x` | Stops the selected task |
| `X` | Stops every agent |
| `a` | Applies the selected agent's work to your folder |
| `d` | Discards the selected agent's work, after asking |
| Esc | Closes the list |

In an agent's thread, Esc returns to the session and Ctrl+C stops the agent.

## In /config

Tab, or Left and Right, switches between the Config and Status tabs. Up and Down move, Enter picks a setting and then its value, and Esc closes.

## In a message

| Syntax | What it does |
| --- | --- |
| `/command` | Runs a [command](../commands/) |
| `!command` | Runs the command yourself, between turns, without asking |
| `@path` | Attaches the file to your message |
