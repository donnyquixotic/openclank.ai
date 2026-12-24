---
title: "Keyboard shortcuts"
description: "Every key in a session and in its lists, panels and questions."
---

This page lists every key. In a session, `/help` lists the commands and the most-used keys, and so does `?` on an empty input.

## In a session

| Key | What it does |
| --- | --- |
| Enter | Sends the input |
| Alt+Enter, Ctrl+J, or a `\` at the end of a line | Starts a new line in the input |
| Up and Down | Move between the input's lines; past the first or the last, recall what you sent earlier in this project, earlier sessions included |
| Up, while a message is queued | Takes the queued message back into the input |
| Ctrl+R | Searches what you sent earlier in this project |
| Tab | On a `/model` line, completes the model's name as far as the matching names agree, or lists the matches. At the end of any other line, completes an [`@path`](../sessions/#completing-an-path) the same way |
| Esc | Stops the turn that's running, when the view is at the bottom |
| Esc Esc | Clears the input; the text stays in the history |
| Ctrl+C | Stops the turn that's running; with none, clears the input, or on an empty input asks for a second press to quit. With text selected, or right after a drag's copy, it [copies instead](../sessions/#copy-and-paste) |
| Ctrl+D | Quits, when the input is empty |
| Ctrl+O | Shows long output whole, or collapses it again |
| Ctrl+F | Searches the session, or the thread open in its place, in the full-screen view; `/find <words>` does too. See [In search](#in-search) |
| Ctrl+T | Opens [`/tasks`](#in-tasks), in place of a list that's open; does nothing while an approval or another question is open |
| Ctrl+Z | Suspends the session to the shell on Linux and macOS, and prints ``OpenClank is suspended; `fg` brings it back.``; `fg` brings the session back |
| Shift+Tab | Switches to `ask`, `allow`, `read` and `auto` in turn. `auto (no sandbox)` comes before `auto` once the session [chose it](../permissions/#auto-without-the-sandbox); otherwise no number of presses turns the sandbox off. The press from `auto (no sandbox)` to `auto` leaves `● sandbox ready` |
| `/` | Opens the menu of commands and skills; Tab completes, Enter runs |
| Up and Down, while the menu is open | Move through it |
| Enter, on a command that needs text after it, such as `/plan` | Completes it, as Tab does |
| Esc, while the menu is open | Closes it |
| `?` | Lists the commands and keys, when the input is empty |

## Editing the input

| Key | What it does |
| --- | --- |
| Left and Right | Move one character |
| Home, or Ctrl+A | Moves to the start of the line |
| End, or Ctrl+E | Moves to the end of the line |
| Backspace | Deletes the character before the cursor |
| Delete | Deletes the character after the cursor |
| Ctrl+U | Deletes from the start of the line to the cursor |
| Ctrl+K | Deletes from the cursor to the end of the line |
| Ctrl+W | Deletes the word before the cursor |

Pasted text goes into the input as it is, newlines included.

## In the search of what you sent

Ctrl+R searches what you sent earlier in this project, newest first.

| Key | What it does |
| --- | --- |
| Typing | Narrows the search to the newest message that holds what you typed |
| Backspace | Takes back the last letter typed |
| Ctrl+R | Goes to an older match |
| Enter | Puts the match in the input, unsent |
| Esc or Ctrl+C | Closes the search and leaves the input as it was |

## On the screen

| Key or action | What it does |
| --- | --- |
| PgUp and PgDn | Move half a screen |
| The mouse wheel | Moves three rows per notch |
| Ctrl+Home and Ctrl+End | Jump to the start and to the latest output |
| Esc or End, while scrolled up | Jumps to the latest output |
| A click on the "Jump to bottom" row | Jumps to the latest output |
| Dragging across anything on the screen | Selects it, and copies it to the clipboard when you let go: the conversation, what you've typed, the status line, a question or a list. The selection stays in the part it began in |
| Ctrl+C, while text is selected | Copies it again, and clears the selection |
| Any other key, while text is selected | Clears the selection |
| Shift while dragging | Selects with the terminal's own selection instead, which the terminal's own key copies: Ctrl+Shift+C in most Linux terminals |
| Right-click | Pastes the clipboard into the input, through the same clipboard program as a copy; with none, it says what to install, and your terminal's own paste, such as Ctrl+Shift+V, still works |

[Copy and paste](../sessions/#copy-and-paste) says which program each uses and what the line after a copy means.

While an approval, a menu or search is open, Esc goes to that, not to the screen. With [`tui = "scrollback"`](../sessions/#the-scrollback-screen), scrolling, selecting and pasting are the terminal's own.

## On an approval

| Key | What it does |
| --- | --- |
| `y` | Yes |
| `a` | The lasting choice, where there is one: "Yes, and don't ask again", or for an edit "Yes, and allow edits for the rest of this session", which switches to `allow`, or for a read outside the workspace "Yes, and allow reads in this directory for the rest of this session" |
| `n` | No |
| Esc | No; with `/tasks` open, closes the list first |
| `o` | On an approval from an agent, opens that agent's thread |
| Up and Down, then Enter | Pick a choice |

Keys typed just before the question appeared don't answer it.

While an approval or another question is open, Ctrl+T does nothing: the question takes the place of the `/tasks` list. Answer it, then press Ctrl+T.

## In /tasks

`/tasks`, or Ctrl+T, lists the background [agents](../agents/) and commands, and the todo list. With another list open, such as `/model`'s or `/resume`'s, it closes that list and opens in its place. With nothing to list it says `Nothing has run in the background in this session.`, and a list that's open stays open.

| Key | What it does |
| --- | --- |
| Up and Down | Move the selection |
| Home and End | Jump to the first and the last task |
| Enter | Opens the selected agent's thread, or the selected command's output |
| `x` | Stops the selected task |
| `X` | Stops every agent |
| Esc | Closes the list |

In an agent's thread, Esc returns to the session and Ctrl+C stops the agent. In the full-screen view a thread scrolls with the keys [on the screen](#on-the-screen). In a thread or a command's output, Ctrl+O shows long output whole, or collapses it again.

## In search

Ctrl+F or `/find <words>` opens [search](../sessions/#search) in the full-screen view. Typing searches again with each letter.

| Key | What it does |
| --- | --- |
| Up | Goes to an older match |
| Down | Goes to a newer one |
| Backspace | Takes back the last letter typed, and searches again |
| Enter | Closes search and keeps the view at the match |
| Esc | Closes search and puts the view back where it was |

## In /diff

| Key | What it does |
| --- | --- |
| Up and Down | Move through the list of files; in scrollback, scroll an open file |
| Enter | Opens the selected file |
| Left and Right | Go to the file before or after the one open |
| Esc | Goes back from a file to the list, closes the list, or stops `/diff` while it reads the changes |

In the full-screen view an open file scrolls with the keys [on the screen](#on-the-screen); in scrollback, PgUp and PgDn scroll it too.

Typing on the list of files closes it, and what you typed goes into the input. An open file takes no typing.

## In a list that filters

`/resume`, `/fork`, `/model` and the model lines of `/config` (the default, planner, reviewer, agents and fallback models) open a list that narrows as you type. A `Filter:` row under the heading shows what you typed, and the heading counts the matches, as in `1 of 2 match`.

| Key | What it does |
| --- | --- |
| Typing or pasting | Narrows the list to the rows that hold what you typed, ignoring case |
| Backspace | Takes back the last letter typed |
| Up and Down | Move the selection |
| Home and End | Jump to the first and the last row; not in `/resume` |
| Enter | Picks the selected row; with no row matching, it does nothing |
| Tab, in `/model`'s list | Picks the selected model and also saves it as your default model |
| Esc | Clears the filter; with nothing typed, closes the list. In a `/config` line's list, it goes back to the settings |
| `/`, with nothing typed | Closes the list and opens the menu of commands; in `/resume`, it goes into the filter |

The last row says which. `/resume`'s reads `↑↓ move · Enter resume · Esc close`, and ends `Esc clear` once something is typed. In the others it ends `type to filter, Esc to close` with nothing typed and `type to filter, Esc to clear` once something is, and `/model`'s reads `↑↓ to move, Enter to pick, Tab to pick as default, type to filter, Esc to close`. `/resume` matches a session's first and last message; the others match the model's name or the message. When nothing matches, the list says so, as in `No model matches` or `No session matches`.

## In a list

`/effort`, `/theme` and the `/remote` panel open a list, and so does a question with choices of its own: a plan's, `/undo`'s "Undo it?", taking over a session open in another terminal, and pairing a phone.

| Key | What it does |
| --- | --- |
| Up and Down | Move the selection |
| Home and End | Jump to the first and the last row |
| Enter | Picks the selected row |
| Esc | Closes the list and picks nothing; on pairing a phone, it answers no |
| Typing or pasting | In a list, closes it, and what you typed goes into the input. A question stays open: what you type goes nowhere, and a paste goes into the input. The offer to accept a plan stays open too, and what you type or paste goes into the input, still planning |

A list that typing closes says so in its last row, `↑↓ to move, Enter to pick, Esc or type to close`, where a question's row ends `Esc to close`. The [offer to accept a plan](../plan-to-pull-request/#1-plan) stays on screen while you type. With the input empty, its row reads `↑↓ to move, Enter to pick, Esc to close`, and the arrows, Enter and Esc answer it. With text in the input, every key but Esc is the input's, the highlight sits on `No, keep planning`, and the row reads `Enter sends what you typed, Esc closes`, or `Clear the text to pick, Esc closes` over spaces alone or a history search; clear the text, with Backspace or Ctrl+C, to pick a row. Esc on a draft closes the offer and keeps the draft. So you can type the next command over an open list: `/theme` typed over `/effort`'s list closes it and opens the menu of commands. A key held with Ctrl or Alt closes nothing. The input's cursor shows only while what you type goes into the input.

`/mcp`'s list only shows the servers, and Esc or typing closes it; its last row reads `Esc or type to close`.

## In /permissions

Tab, Shift+Tab, or Left and Right, switches between the Modes and Rules tabs of the [`/permissions` panel](../permissions/#the-permissions-panel). Up and Down move, Home and End jump to the first and the last row, Enter picks, and Esc closes. Typing closes the panel too, as [in a list](#in-a-list).

## In /config

Tab, or Left and Right, switches between the Config and Status tabs. Up and Down move, Enter picks a setting and then its value, and Esc closes. Shift+Tab switches tabs too, Home and End jump to the first and the last row, and Esc on a setting's values goes back to the settings. Typing closes the panel from either tab, as [in a list](#in-a-list). The list of values for a model line narrows as you type instead, as [in a list that filters](#in-a-list-that-filters).

## In /setup

Enter answers a question and Backspace deletes the last character. Esc, Ctrl+C or Ctrl+D ends [setup](../models/#setup-in-a-session) with nothing saved.

## On the trust question

The question that asks whether you [trust a folder](../permissions/#trusting-a-folder) has a screen of its own.

| Key or action | What it does |
| --- | --- |
| Up and Down, then Enter | Pick a choice |
| `1` | Trusts the folder and continues |
| `2`, Esc or Ctrl+C | Exits |
| PgUp, PgDn and the mouse wheel | Scroll the question, when the window is too short to show it whole |

## In a message

| Syntax | What it does |
| --- | --- |
| `/command` | Runs a [command](../commands/) |
| `!command` | Runs the command directly, between turns, without asking |
| `@path` | Attaches the file to your message; Tab completes the path |
