---
title: "Sessions"
description: "The interactive session: the screen, keys, approvals, output, goals, scrollback and continuing a session."
---

`openclank` in a folder opens a session there: a conversation with the model, which reads, edits and runs commands in the folder as your [permissions](../permissions/) allow.

## The screen

The session fills the terminal's screen. The conversation scrolls above the input, and below the input the status line shows the model, its effort level when it takes one, the mode, and what the session has cost so far. The first line names OpenClank, its version and the folder.

While a turn runs, a small `•` beside it fades in and out, or pulses in the `terminal` theme and without color; the tab's title shows a still `•`. A waiting `○` stays still. If a request fails and is about to be tried again, the status line says how long until the retry, and to check your network.

| Key or action | What it does |
| --- | --- |
| PgUp and PgDn | Move half a screen |
| The mouse wheel | Moves three rows a notch |
| Ctrl+Home and Ctrl+End | Jump to the start and to the latest |
| Dragging across text | Selects it, and copies it to the clipboard when you let go |
| Ctrl+C, while text is selected | Copies it |
| Shift while dragging | Selects with the terminal's own selection instead |
| Right-click | Pastes the clipboard into the input |

While you're scrolled up, new output doesn't move the view, and a "Jump to bottom" row at the foot counts what's new. Esc, End, Ctrl+End or a click on that row returns to the latest, as do scrolling to the bottom and sending a message. A resize redraws at the new size and clears nothing.

When you quit, the terminal shows what your shell printed before `openclank` started, followed by how to continue the conversation.

### Copy and paste

Copying runs your system's clipboard program: `pbcopy` on macOS, `wl-copy` on Wayland, `xclip` or `xsel` on X11, whichever is installed, or PowerShell on Windows. The line after the copy names it, as in `Copied with wl-copy`.

Over SSH, or where no clipboard program is installed, the copy is sent to the terminal as OSC 52 instead. Some terminals apply it, kitty for example, and some don't, such as GNOME's Terminal and Ptyxis, and nothing confirms it either way, so the line says `Sent to the terminal (OSC 52), not confirmed`. Where no program is installed on a Linux desktop, it says what to install: `Sent to the terminal, not confirmed; install wl-clipboard, or select with Shift` on Wayland, and `xclip or xsel` in its place on X11. A program that's installed but fails gives its error after `not confirmed`.

Holding Shift while you drag uses the terminal's own selection instead of OpenClank's. On Linux that works in the terminals built on VTE, GNOME's Terminal and Ptyxis among them, and in kitty, WezTerm, xterm and VS Code's terminal.

Right-click reads the clipboard through the same programs: `pbpaste`, `wl-paste`, `xclip` or `xsel`, or PowerShell. With none installed it says `Couldn't paste: install wl-clipboard, or paste with Ctrl+Shift+V`, or `xclip or xsel` on X11, and your terminal's own paste works meanwhile. Over SSH it says `Couldn't read the clipboard over SSH: use your terminal's own paste`. `openclank doctor` shows which programs a copy and a paste would run, on its [`clipboard` line](../troubleshooting/#openclank-doctor).

## Keys

| Key | What it does |
| --- | --- |
| Enter | Sends the input |
| Alt+Enter, Ctrl+J, or a `\` at the end of a line | Starts a new line in the input |
| Up and Down | Move between the input's lines; past the first or the last, recall what you sent earlier in this project, earlier sessions included |
| Ctrl+R | Searches what you sent earlier in this project |
| Tab | On a `/model` line, completes the model's name as far as the models agree, or lists the ones that match |
| Esc | Stops the turn that's running, when the view is at the bottom |
| Ctrl+C | Stops the turn that's running; with none, clears the input, or on an empty input asks for a second press to quit |
| Ctrl+D | Quits, when the input is empty |
| Ctrl+O | Shows long output whole, or collapses it again |
| Ctrl+T | Opens `/tasks` |
| Ctrl+Z | Suspends to the shell on Linux and macOS; `fg` brings the session back |
| Shift+Tab | Switches to ask, auto-edit or read-only in turn |

Pasted text goes into the input as it is, newlines included. [Keyboard shortcuts](../keys/) has every key on one page.

## Typing during a turn

A message you send while a turn is running is recorded at once and shown as queued. It reaches the model at the next turn boundary, or as soon as you stop the turn. Up on the input's first line takes a queued message back into the input, before the model gets it.

## In the background

The model can hand tasks to [agents](../agents/) and start long-running commands, such as a dev server, that run while the session goes on. A line above the input counts what needs you, what is running and what is left to do. `/tasks`, or Ctrl+T, lists them: Enter opens an agent's thread or a command's output, and `x` stops one.

When something starts to need you, or a turn ends, while the terminal isn't in focus, the session rings the terminal's bell once. The tab's title shows the session's state and the folder.

## Approvals

When the model asks to do something that needs your answer, the question opens above the input with what would happen: the command, or the change as a diff. Answer `y` for yes or `n` for no, or move to a choice and press Enter.

Where a lasting answer fits, a third choice, `a`, offers it. For a command or a page it reads "Yes, and don't ask again for …", naming the rule it saves, which `/permissions` then lists. For an MCP tool it reads "Yes, and don't ask again for this server's tools", and saves one rule for the whole server. For an edit it reads "Yes, and allow edits for the rest of this session", which switches the session to `auto-edit`, as the status line then shows; that mode also runs some file commands, such as `mkdir`, `cp` and `mv`, without asking. Answering "don't ask again" also answers the same request where other agents are already waiting on it. Keys typed just before the question appeared don't answer it.

## Output

How much a session shows is set by Output, `output` in your configuration or in `/config`:

| Output | Shows |
| --- | --- |
| `minimal` | Replies, approvals, errors and the todo list, with one line per edit, write, command and delegation |
| `normal`, the default | Minimal's, with each edit's and write's diff, each command's output and what a delegation returned in place of their lines |
| `verbose` | Normal's, plus a line for each file lookup, the model's reasoning summaries, and each request's tokens and cost |

In `minimal` and `normal`, a long result shows its first three lines and a count of the rest; Ctrl+O shows it whole. Replies render Markdown, tables included.

Output changes only what you see: the model gets the same prompt and results in every setting. A change in `/config` applies at once. `view`, the setting's older name, is still read.

## Themes

`/theme` picks the colors, and saves your choice for later sessions:

| Theme | Colors |
| --- | --- |
| `auto`, the default | Dark or light, as the terminal's background is; the terminal's own colors when it doesn't say |
| `dark` | OpenClank's colors for a dark background |
| `light` | OpenClank's colors for a light background |
| `terminal` | Your terminal's own palette |

The themes never set the background. `NO_COLOR` turns color off whatever the theme. [Configuration](../configuration/#colors) shows how to recolor parts on top of a theme.

## Effort

For a model that reasons, `/effort` picks how hard it thinks in this session: the model's own default, `low`, `medium`, `high` or `max`. The status line shows it beside the model. [Effort](../models/#effort) sets the default.

## Goals

`/goal <condition>` keeps the session working until the condition is met:

```text
/goal all tests pass and cargo clippy is clean
```

The condition starts the first turn. After each turn a judge, the session's model or the [`judge` role](../models/#roles), answers whether the conversation has met it; if not, its reason starts the next turn. The goal ends when the judge says it's met or impossible. It pauses, until your next message, when you stop a turn, when a request fails, when eight turns in a row call no tool, or when the session is opened again. Approvals and the mode stay as they are, so a goal in `ask` still stops at each question.

`/goal` alone shows the goal and how many turns it has taken; `/goal clear` ends it.

## A new conversation

`/clear` starts a new conversation in the same folder. The one you leave is kept, and `/resume` opens it again. Either way, the next session opens in the mode this one is in, not the mode you launched with.

## The scrollback screen

To draw the session under what your shell printed instead, set `tui = "scrollback"` in your configuration, or Screen in `/config`. Finished lines then go into the terminal's own scrollback, so the terminal's scrolling, selection and search work on the whole conversation, and the keys for scrolling, selecting and pasting above are the terminal's own.

After you change the window's width in scrollback, the conversation is written again at the new width once you stop dragging: wrapped at words, its newest 10,000 rows, and a line saying so when older ones were left out. Doing so clears the terminal's screen and scrollback, including what your shell printed before `openclank` started. A change of height alone clears nothing.

## Continuing a session

Each session is kept in a file of its own. To continue one:

| Command | Continues |
| --- | --- |
| `openclank --continue` | The newest session in this folder |
| `openclank --resume <id>` | The session with that id in this folder |
| `/resume` | Lists the folder's other sessions and opens the one you pick |

A continued session shows the conversation so far. Anything that was interrupted when it ended, a command or an edit, is shown as interrupted and never runs again by itself: check it, then ask again if you need it.

## Cost and context

The status line shows what the session has cost, at the catalog's prices, and how full the model's context is. `/cost` shows what the session has spent. As the context fills, the conversation is compacted automatically into a summary sized to the model's window; `/compact` does it now. Text after it says what that summary keeps, as in `/compact keep the API decisions`; it applies to that one summary, and automatic compaction doesn't use it.

[Costs](../costs/) says how the figure is counted and how to keep it down.

Long output from a command or a tool is cut to a bound in the conversation, with a note, and kept whole for the model to read further with `read_output`.
