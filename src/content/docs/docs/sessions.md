---
title: "Sessions"
description: "The interactive session: the screen, keys, approvals, views, the fullscreen view and continuing a session."
---

`openclank` in a folder opens a session there: a conversation with the model, which reads, edits and runs commands in the folder as your [permissions](../permissions/) allow.

## The screen

By default the session is drawn under what your shell printed, and finished lines go into the terminal's own scrollback, so your terminal's scrolling, selection and search work on the whole conversation. Below them sit the reply still streaming, the input, and the status line with the model, the mode and the session's cost.

## Keys

| Key | What it does |
| --- | --- |
| Enter | Sends the input |
| Alt+Enter, Ctrl+J, or a `\` at the end of a line | Starts a new line in the input |
| Up and Down | Move between the input's lines; past the first or the last, recall earlier messages |
| Tab | On a `/model` line, completes the model's name as far as the models agree, or lists the ones that match |
| Ctrl-C or Esc | Stops the turn that's running |
| Ctrl-C | With no turn running, clears the input, or quits when it's empty |
| Ctrl-D | Quits, when the input is empty |
| Ctrl+T | Opens `/tasks` |
| Ctrl+R | Searches what you sent earlier |
| Shift+Tab | Switches to ask, auto-edit or read-only in turn |

Pasted text goes into the input as it is, newlines included. [Keyboard shortcuts](../keys/) has every key on one page.

## Typing during a turn

A message you send while a turn is running is recorded at once and shown as queued. It reaches the model at the next turn boundary, or as soon as you stop the turn with Ctrl-C.

## In the background

The model can hand tasks to [agents](../agents/) and start long-running commands, such as a dev server, that run while the session goes on. A line above the input counts what needs you, what is running and what is left to do. `/tasks`, or Ctrl+T, lists them: Enter opens an agent's thread or a command's output, and `x` stops one.

When something starts to need you, or a turn ends, while the terminal isn't in focus, the session rings the terminal's bell once. The tab's title shows the session's state and the folder.

## Approvals

When the model asks to do something that needs your answer, the question opens above the input with what would happen: the command, or the change as a diff. Answer with `y` or `n`, or move to a choice and press Enter. "Don't ask again" adds a rule, which you can see with `/permissions`. Keys typed just before the question appeared don't answer it.

## Views

How much a session shows is the view, set with `view` in your configuration or in `/config`:

| View | Shows |
| --- | --- |
| `minimal` | Replies, approvals, errors and the todo list, with one line per edit, write, command and delegation |
| `normal`, the default | Minimal's, with each edit's and write's diff, each command's output and what a delegation returned in place of their lines |
| `verbose` | Normal's, plus a line for each file lookup, the model's reasoning summaries, and each request's tokens and cost |

A view changes only what you see: the model gets the same prompt and results in every one. A change in `/config` applies at once.

## Resizing

After you change the window's width, the conversation is written again at the new width once you stop dragging: wrapped at words, its newest 10,000 rows, and a line saying so when older ones were left out. Doing so clears the terminal's screen and scrollback, including what your shell printed before `openclank` started. A change of height alone clears nothing.

## The fullscreen view

Set `tui = "fullscreen"` in your configuration, or Screen in `/config`, to draw the session on the terminal's alternate screen instead. The conversation then fills the screen above the input, and `openclank` scrolls it itself:

| Key | What it does |
| --- | --- |
| PgUp and PgDn | Move half a screen |
| Ctrl+Home and Ctrl+End | Jump to the start and to the latest |
| The mouse wheel | Moves three rows a notch |

While you're scrolled up, new output doesn't move the view, and a line above the input says how to return. Ctrl+End, scrolling to the bottom or sending a message follows the latest again. A resize redraws at the new size and clears nothing.

The mouse is captured for the wheel, so to select text hold Shift while you drag (Option in iTerm2, Fn in Terminal.app). There's no search inside `openclank`: switch Screen to scrollback in `/config`, which writes the conversation into the terminal's scrollback, and use the terminal's search there.

When you quit, the terminal shows what your shell printed before `openclank` started, followed by how to continue the conversation.

## Continuing a session

Each session is kept in a file of its own. To continue one:

| Command | Continues |
| --- | --- |
| `openclank --continue` | The newest session in this folder |
| `openclank --resume <id>` | The session with that id in this folder |
| `/resume` | Lists the folder's other sessions and opens the one you pick |

A continued session shows the conversation so far. Anything that was interrupted when it ended, a command or an edit, is shown as interrupted and never runs again by itself: check it, then ask again if you need it.

## Cost and context

The status line shows what the session has cost, at the catalog's prices, and how full the model's context is. `/cost` shows what the session has spent. As the context fills, the conversation is compacted automatically into a summary sized to the model's window; `/compact` does it now.

[Costs](../costs/) says how the figure is counted and how to keep it down.

Long output from a command or a tool is cut to a bound in the conversation, with a note, and kept whole for the model to read further with `read_output`.
