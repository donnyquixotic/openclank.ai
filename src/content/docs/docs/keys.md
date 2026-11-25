---
title: "Keyboard shortcuts"
description: "Every key in a session, in the fullscreen view and on an approval."
---

`/help` lists the commands and keys in the session itself.

## In a session

| Key | What it does |
| --- | --- |
| Enter | Sends the input |
| Alt+Enter, Ctrl+J, or a `\` at the end of a line | Starts a new line in the input |
| Up and Down | Move between the input's lines; past the first or the last, recall earlier messages |
| Tab | On a `/model` line, completes the model's name as far as the models agree, or lists the ones that match |
| Ctrl-C or Esc | Stops the turn that's running |
| Ctrl-C | With no turn running, clears the input, or quits when it's empty |
| Ctrl-D | Quits, when the input is empty |

## On an approval

| Key | What it does |
| --- | --- |
| `y` | Yes |
| `n` | No |
| Up and Down, then Enter | Pick a choice, such as "don't ask again" |

Keys typed just before the question appeared don't answer it.

## In the fullscreen view

With [`tui = "fullscreen"`](../sessions/#the-fullscreen-view):

| Key | What it does |
| --- | --- |
| PgUp and PgDn | Move half a screen |
| Ctrl+Home and Ctrl+End | Jump to the start and to the latest |
| The mouse wheel | Moves three rows a notch |
| Shift while you drag (Option in iTerm2, Fn in Terminal.app) | Selects text |

## In a message

| Syntax | What it does |
| --- | --- |
| `/command` | Runs a [command](../commands/) |
| `!command` | Runs the command yourself, between turns, without asking |
| `@path` | Attaches the file to your message |
