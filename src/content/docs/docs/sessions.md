---
title: "Sessions"
description: "The interactive session: the screen, search, keys, approvals, reviewing changes, output, goals, scrollback, continuing and forking a session."
---

`openclank` in a folder opens a session there: a conversation with the model, which reads, edits and runs commands in the folder as your [permissions](../permissions/) allow.

## The screen

The session fills the terminal's screen. The conversation scrolls above the input, and below the input the status line shows the model, its effort level when it takes one, the mode, and what the session has cost so far. The first two lines name OpenClank with its version, and the folder. In the first session after you trust a folder with no `AGENTS.md`, a third says `No AGENTS.md here · /init drafts one`.

The status line starts with what the session is doing: a still `○` while nothing runs, how long the turn has run and `esc to stop` while one does, or `needs you` while a question waits for you. It also shows a [goal's](#goals) time, as in `goal 2m 05s`, or `goal paused`; the [phone remote's](../remote/) state; how full the context is, as in `12% of context`; the Git branch; and `? for help` while nothing runs. The mode and what the session has used are always there; in a window too narrow for the rest, the other parts are left out whole, the least important first.

While a turn runs, a small `•` beside it fades in and out, or pulses in the `terminal` theme and without color; the tab's title shows a still `•`. A waiting `○` stays still. If a request fails and is about to be tried again, the status line says how long until the retry, and to check your network.

Where the locale isn't UTF-8, going by the first of `LC_ALL`, `LC_CTYPE` and `LANG` that's set, the marks and separators are drawn in plain ASCII: `o` and `*` for the marks, ` | ` for ` · `, `...` for `…` and `>` for `❯`. A terminal on Windows is always taken as UTF-8.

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

An agent's thread, or a background command's output, opened from `/tasks` takes the conversation's place and scrolls with the same keys. It opens at its newest line and follows it until you scroll up; Esc returns to the conversation where you left it.

When you quit, the terminal shows what your shell printed before `openclank` started, followed by how to continue the conversation.

### Copy and paste

Copying runs your system's clipboard program: `pbcopy` on macOS, `wl-copy` on Wayland, `xclip` or `xsel` on X11, whichever is installed, or PowerShell on Windows. The line after the copy names it, as in `Copied with wl-copy`.

Over SSH, or where no clipboard program is installed, the copy is sent to the terminal as OSC 52 instead. Some terminals apply it, kitty for example, and some don't, such as GNOME's Terminal and Ptyxis, and nothing confirms it either way, so the line says `Sent to the terminal (OSC 52), not confirmed`. Where no program is installed on a Linux desktop, it says what to install: `Sent to the terminal, not confirmed; install wl-clipboard, or select with Shift` on Wayland, and `xclip or xsel` in its place on X11. A program that's installed but fails gives its error after `not confirmed`.

Holding Shift while you drag uses the terminal's own selection instead of OpenClank's. On Linux that works in the terminals built on VTE, GNOME's Terminal and Ptyxis among them, and in kitty, WezTerm, xterm and VS Code's terminal.

Right-click reads the clipboard through the same programs: `pbpaste`, `wl-paste`, `xclip` or `xsel`, or PowerShell. With none installed it says `Couldn't paste: install wl-clipboard, or paste with Ctrl+Shift+V`, or `xclip or xsel` on X11, and your terminal's own paste works meanwhile. Over SSH it says `Couldn't read the clipboard over SSH: use your terminal's own paste`. `openclank doctor` shows which programs a copy and a paste would run, on its [`clipboard` line](../troubleshooting/#openclank-doctor).

### Search

Ctrl+F, or `/find <words>`, searches what's on the screen: the conversation, or the thread or command output open in its place. It matches the words as typed, ignoring case, and searches again with each letter. The foot of the screen shows where you are, as in `Find: retry · 3 of 7 · ↑↓ match · Enter keep · Esc back`:

| Key | In search |
| --- | --- |
| Up | Goes to an older match |
| Down | Goes to a newer one |
| Enter | Closes search and keeps the view at the match |
| Esc | Closes search and puts the view back where it was |

The current match is shown reversed and the others underlined. While search is open, long output shows whole, so a match inside it can be seen, and a reply that's still arriving is searched as it comes. Search works only in the full-screen view: in [scrollback](#the-scrollback-screen), `/find` says "In scrollback, find with your terminal's own search."

## Keys

| Key | What it does |
| --- | --- |
| Enter | Sends the input |
| Alt+Enter, Ctrl+J, or a `\` at the end of a line | Starts a new line in the input |
| Up and Down | Move between the input's lines; past the first or the last, recall what you sent earlier in this project, earlier sessions included |
| Up, while a message is queued | Takes the queued message back into the input |
| Ctrl+R | Searches what you sent earlier in this project |
| Tab | On a `/model` line, completes the model's name as far as the models agree, or lists the ones that match |
| Esc | Stops the turn that's running, when the view is at the bottom |
| Esc Esc | Clears the input, which stays in the history |
| Ctrl+C | Stops the turn that's running; with none, clears the input, or on an empty input asks for a second press to quit |
| Ctrl+D | Quits, when the input is empty |
| Ctrl+O | Shows long output whole, or collapses it again |
| Ctrl+F | Searches the screen; see [Search](#search) |
| Ctrl+T | Opens `/tasks`, where Enter opens an agent's thread |
| Ctrl+Z | Suspends to the shell on Linux and macOS, which then shows "OpenClank is suspended; `fg` brings it back."; `fg` brings the session back |
| Shift+Tab | Switches to ask, allow, read and auto in turn; never to auto without the sandbox |
| `/` | Opens the menu of commands and skills; Tab completes, Enter runs |
| `?` | Lists the commands and keys, when the input is empty |

Pasted text goes into the input as it is, newlines included. [Keyboard shortcuts](../keys/) has every key on one page.

## Typing during a turn

A message you send while a turn is running is recorded at once and shown as queued. It reaches the model before the model's next request in the running turn. If the turn makes no further request, it starts the next turn as soon as that one ends or you stop it. Up on the input's first line takes a queued message back into the input, before the model gets it.

## In the background

The model can hand tasks to [agents](../agents/) and start long-running commands, such as a dev server, that run while the session goes on. A line above the input says "working" while a turn runs, and counts what needs you, what is running and what is left to do, as in `• working · 2 agents`. `/tasks`, or Ctrl+T, lists them: Enter opens an agent's thread or a command's output, and `x` stops one.

When something starts to need you, or a turn ends, while the terminal isn't in focus, the session rings the terminal's bell once. The tab's title shows the session's state and the folder.

## Approvals

When the model asks to do something that needs your answer, the question opens above the input with what would happen: the command, or the change as a diff. Answer `y` for yes or `n` for no, or move to a choice and press Enter. Esc answers no too.

Where a lasting answer fits, a third choice, `a`, offers it. For a command or a page it reads "Yes, and don't ask again", followed by "for …" and the rule it saves when that isn't the command shown; `/permissions` then lists the rule. For an MCP tool it reads "Yes, and don't ask again for this server's tools", with the rule in parentheses, and saves one rule for the whole server. For an edit it reads "Yes, and allow edits for the rest of this session", which switches the session to `allow`, as the status line then shows; on Linux and macOS, that mode also runs some file commands, such as `mkdir`, `cp` and `mv`, without asking. For a read outside the workspace it reads "Yes, and allow reads in this directory for the rest of this session", which lets the model read in the file's folder, and in the folders below it, without asking again; it saves no rule, and a session you continue later asks again. Answering "don't ask again" also answers the same request where other agents are already waiting on it. Keys typed just before the question appeared don't answer it.

## Output

How much a session shows is set by Output, `output` in your configuration or in `/config`:

| Output | Shows |
| --- | --- |
| `minimal` | Replies, approvals, errors and the todo list, with one line per edit, write, command and delegation |
| `normal`, the default | Minimal's, with each edit's and write's diff and each command's output in place of their lines; an edit's own result, such as "Wrote …", only when it says the file had other changes since it was read |
| `verbose` | Normal's, plus a line for each file lookup, what a delegation returned, the model's reasoning summaries, and each request's tokens and cost |

A command the model runs is shown as a line led by a bold `$`, such as `$ cargo test`. A call's result hangs under the call, its first line led by a dim `└`; on a screen under 50 columns wide, as on a phone, it isn't indented. In `minimal` and `normal`, a long result shows its first three lines and a count of the rest, and a diff its first 20 rows; Ctrl+O shows them whole. Replies render Markdown, tables included.

Output changes only what you see: the model gets the same prompt and results in every setting. A change in `/config` applies at once. `view`, the setting's older name, is still read.

## Themes

`/theme` picks the colors, and saves your choice for later sessions:

| Theme | Colors |
| --- | --- |
| `auto`, the default | Dark or light, as the terminal's background is; the terminal's own colors when it doesn't say |
| `dark` | OpenClank's colors for a dark background |
| `light` | OpenClank's colors for a light background |
| `terminal` | Your terminal's own palette |

In `dark` and `light`, each message you send, `!commands` included, sits on a band a shade lighter than a dark background, or a shade darker than a light one, across the whole row, so you can find your turns at a glance. These two themes and `auto` ask the terminal for its background as the session starts; Windows consoles aren't asked. Nothing else sets the background, and `terminal`, `auto` without an answer and `NO_COLOR` paint no band. `NO_COLOR` turns color off whatever the theme. [Configuration](../configuration/#colors) shows how to recolor parts on top of a theme.

## Effort

For a model that reasons, `/effort` picks how hard it thinks in this session: the model's own default, `low`, `medium`, `high` or `max`. The status line shows it beside the model. [Effort](../models/#effort) sets the default.

## Goals

`/goal <condition>` keeps the session working until the condition is met:

```text
/goal all tests pass and cargo clippy is clean
```

The condition starts the first turn. After each turn a judge, the session's model or the [`judge` role](../models/#roles), answers whether the conversation has met it; if not, its reason starts the next turn. The goal ends when the judge says it's met or impossible. It pauses, until your next message, when you stop a turn, when a request fails, when eight turns in a row call no tool, or when the session is opened again. It pauses too when the judge's answer is unclear, when a `Stop` [hook](../hooks/) ends the turn, and when the conversation is too big for the `judge` role's model. Approvals and the mode stay as they are, so a goal in `ask` still stops at each question.

`/goal` alone shows the goal and how many turns it has taken; `/goal clear` ends it. Beside those, `/goal` alone says whether the goal is `running` or `paused` and for how long, and gives the judge's last reason as `last verdict: …`; with no goal it says "No goal is set: /goal <condition> sets one."

A condition holds at most 4,000 characters; a longer one is refused with "A goal is a condition of at most 4000 characters."

## Reviewing changes: /diff

`/diff` opens a list of the files changed since the last commit, untracked files included, under a heading such as "Changes since the last commit · 5 files · +214 -37". Each file shows its lines added and removed, or that it's `new`, `deleted`, `binary`, a `link`, a `submodule` or a `repository` inside yours.

Up and Down move, Enter opens the file, and Esc closes the list. An open file shows its diff, or a new file's lines, up to 8 MB; Left and Right go to the file before or after it, and Esc goes back to the list. In the full-screen view the file takes the conversation's place and scrolls as the conversation does; in scrollback, Up, Down, PgUp and PgDn scroll it.

`/diff` opens during a turn too, with "Reading changes…" while the changes are read; Esc stops the reading. An approval that arrives meanwhile comes first. Nothing `/diff` shows goes into the conversation, and the model never sees it. With nothing changed it says "No changes since the last commit.", and outside a Git repository "This folder isn't in a Git repository, so /diff has nothing to compare with."

## Undoing a turn: /undo

`/undo` puts back the files the last turn changed with its own edits and writes, as they were before the turn, and deletes the files the turn created. `/undo` again does the same for the turn before. It reads what the session kept, so it works in a session you continue and after a compaction too.

- **What stays.** A command's or an agent's changes stay, except to a file the turn's own edits changed. When the turn ran commands or delegated, the line after the undo says so, as in "It also ran 2 commands. Changes they made to other files may remain; see /diff." Git restores those; [Agents](../agents/#in-your-folder) says what that means for an agent's work.
- **When it asks.** If a file has changed since the turn ended, `/undo` first names each such file under "These files changed after it; those changes will be lost:" and asks "Undo it?", with "Yes, undo" and "No, cancel". Otherwise it acts at once and says what it did, as in `Undid turn 3 ("rename the flag"): restored 2 files, deleted 1.`
- **When it can't.** While a turn runs it says "Stop the turn first (Ctrl+C), then /undo.", and with no turn left to undo, "Nothing to undo." A file that is now a link, or no longer a file, is left as it is and listed.

The model is told of the undo with your next message. In a [fork](#forking-a-conversation), `/undo` reaches only the fork's own turns.

## A new conversation

`/clear` starts a new conversation in the same folder. The one you leave is kept, and `/resume` opens it again. Either way, the next session opens in the mode this one is in, not the mode you launched with. One that ends in [auto without the sandbox](../permissions/#auto-without-the-sandbox), turned off during the session, is the exception: the next opens in the mode you launched with. `/setup`, `/mcp add`, `/mcp remove` and `/mcp context7` open the same session again, not a new one, so they keep auto and the sandbox stays off.

## The scrollback screen

To draw the session under what your shell printed instead, set `tui = "scrollback"` in your configuration, or Screen in `/config`. Finished lines then go into the terminal's own scrollback, so the terminal's scrolling, selection and search work on the whole conversation, and the keys for scrolling, selecting and pasting above are the terminal's own. Search is the terminal's own too, and an agent's thread is shown below the conversation instead of in its place.

After you change the window's width in scrollback, the conversation is written again at the new width once you stop dragging: wrapped at words, its newest 10,000 rows, and a line saying so when older ones were left out. Doing so clears the terminal's screen and scrollback, including what your shell printed before `openclank` started. A change of height alone clears nothing.

## Continuing a session

Each session is kept in a file of its own. To continue one:

| Command | Continues |
| --- | --- |
| `openclank --continue` | The session of this folder used last, passing over sessions you sent nothing in |
| `openclank --resume <id>` | The session with that id in this folder |
| `/resume` | Lists the folder's other sessions and opens the one you pick |

`/resume` lists this folder's sessions you sent something in, last used first, each with its number, how long ago it was used and your first message. Typing narrows the list to the sessions whose first or last message contains what you type, ignoring case; the selected one shows the last thing you typed in it. Enter opens it, and Esc closes the list. A session keeps its number while you type, and `/resume 6` opens the sixth without the list.

A continued session shows the conversation so far. Anything that was interrupted when it ended, a command or an edit, is shown as interrupted and never runs again by itself: check it, then ask again if you need it. A session from an older build in which you applied or discarded an agent's work still opens, and shows those lines, such as "Applied worker-1's changes to your folder: 2 files"; `/undo` doesn't take such an apply back.

### A session open in another terminal

One OpenClank process writes a session at a time. Continuing a session that's still open in another terminal takes it over: `openclank --continue` and `--resume <id>` do so at once, and `/resume` asks first, "That session is open in another terminal. Take it over?", with "Yes, take it over" and "No, stay here". The other terminal ends the session as quitting does, so its running turn, agents and background commands stop, and it says:

```text
This session moved to another terminal.
```

If the other one doesn't let go within three seconds, because it's suspended, busy or an older build, it's left alone, and this terminal opens a copy instead, as [`/fork`](#forking-a-conversation) makes one, and says so:

```text
That session is open in another OpenClank process (pid 48213) that didn't let go, so this is a copy of it. The original keeps its cost, /undo, agents and background commands; if you suspended it, `fg` in its terminal brings it back.
```

[`openclank exec --continue`](../headless/) never takes a session over: it works in a copy and says so on standard error.

### When the terminal closes

Closing the terminal's window, a dropped SSH connection, or a signal sent from outside (SIGINT, SIGTERM or SIGHUP) ends the session as quitting does: the running turn, its commands, the agents and the background commands are stopped and recorded, nothing is left running behind it, and `openclank --continue` picks the conversation up. On Windows, Ctrl+Break ends the session the same way. So does a closed window, in the few seconds Windows allows a program before it ends it, and a logoff where Windows tells the program of it.

## Forking a conversation

`/fork` continues in a copy of the conversation and leaves the original as it is. It lists "From here", for the whole conversation, then the messages of yours that began a turn, newest first. Picking a message copies the conversation up to just before it, and puts that message in the new session's input, unsent, to send as it is or change.

The fork opens as a resumed session does, in the mode the original ended in (unless it ended in auto with the sandbox turned off during the session, as with `/clear`), with a line between the copied conversation and its own: "Forked here: the conversation before this is a copy. No file was changed, and the original session keeps its cost, /undo, agents and background commands." So the fork's cost starts at $0, `/undo` reaches only the fork's own turns, and the original's agents and background commands don't come with it. Reads you allowed for the session outside the folder stay allowed in the fork; resuming the fork later asks again, as resuming any session does.

While a turn, an agent or a background command runs, or a message waits to be sent, `/fork` says "Wait until no turn, agent or background command runs and no message waits to be sent, or stop them, then /fork again."

In `/resume`, a fork is listed as `fork · ` and your first message since the fork, once you've sent one.

## Cost and context

The status line shows what the session has cost, at the catalog's prices, and how full the model's context is. `/cost` shows what the session has spent. Under the total it gives a row for each model with its amount and its requests, when the session used more than one, then the tokens, in, out, read from the cache and written to it, and the number of requests. As the context fills, the conversation is compacted automatically into a summary sized to the model's window; `/compact` does it now. Text after it says what that summary keeps, as in `/compact keep the API decisions`; it applies to that one summary, and automatic compaction doesn't use it.

[Costs](../costs/) says how the figure is counted and how to keep it down.

Long output from a command or a tool is cut to a bound in the conversation, with a note, and kept whole for the model to read further with `read_output`.
