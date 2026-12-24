---
title: "Sessions"
description: "The interactive session: the screen, search, keys, approvals, reviewing changes, output, goals, scrollback, continuing and forking a session."
---

Running `openclank` in a folder opens a session there: a conversation with the model, which reads and edits files and runs commands in the folder as your [permissions](../permissions/) allow.

## The screen

The session fills the terminal's screen. The conversation scrolls above the input, and below the input the status line shows the model, its effort level if the model takes one, the mode, and what the session has cost so far. The first two lines show OpenClank's name and version, and the folder. The name is its wordmark, in lowercase with `clank` in bold: `openclank v<version>`. In the first session after you trust a folder with no `AGENTS.md`, a third line says `No AGENTS.md here · /init drafts one`.

The status line starts with what the session is doing: a still `○` while nothing runs, `working`, how long it has run and `esc to stop` while a turn, a `!command` or `/compact` runs, as in `● working 12s · esc to stop`, or `needs you` while a question waits for you. It also shows a [goal's](#goals) time, as in `goal 2m 05s`, or `goal paused`; the [phone remote's](../remote/) state; how full the context is, as in `12% of context`; the Git branch; and `? for help` while nothing runs. The mode and what the session has used are always there; in a window too narrow for the rest, each other part shows only if it fits, the most important tried first. The word `working` leaves when that makes room for `esc to stop`, so the line can start `● 12s · esc to stop`.

While a turn runs, a `●` beside it fades in and out, or pulses in the `terminal` theme and without color; the tab's title shows a still `●`. A waiting `○` stays still. The two marks are one size, and each state mark in the conversation and in `/tasks` is a `●` too: green for what finished, red for what failed, yellow for what needs you, and dim for what was stopped. A `•` is only a list's bullet. Only one mark moves at a time: while the status line's moves, the mark of the [line above the input](#in-the-background) holds still. If a request fails and is about to be tried again, the status line says why, how long until the next try and which try it is, as in `busy (429) · trying again in 2s · attempt 2 of 3`. During that wait the line shows the turn's time without the word `working`, which comes back when the next try starts. [Troubleshooting](../troubleshooting/#keys-and-endpoints) lists what it can say.

Where the locale isn't UTF-8, going by the first of `LC_ALL`, `LC_CTYPE` and `LANG` that's set, the marks and separators are drawn in plain ASCII: `o` and `*` for the marks, ` | ` for ` · `, `...` for `…` and `>` for `❯`. The first line's `clank` isn't bold there. A terminal on Windows is always taken as UTF-8. There, the prompt's `❯` alone is drawn as `>` unless the terminal is one known to have it: Windows Terminal, VS Code's or a JetBrains terminal, Cmder, alacritty, or a terminal that sets `TERM` to `xterm-256color`. The classic Windows console's font has no `❯`.

| Key or action | What it does |
| --- | --- |
| PgUp and PgDn | Move half a screen |
| The mouse wheel | Moves three rows per notch |
| Ctrl+Home and Ctrl+End | Jump to the start and to the latest output |
| Dragging across anything on the screen | Selects it, and copies it to the clipboard when you let go |
| Ctrl+C, while text is selected | Copies it again, and clears the selection |
| Shift while dragging | Selects with the terminal's own selection instead, which the terminal's own key copies: Ctrl+Shift+C in most Linux terminals |
| Right-click | Pastes the clipboard into the input, through the same clipboard program as a copy; with none, it says what to install, and your terminal's own paste, such as Ctrl+Shift+V, still works |

While you're scrolled up, new output doesn't move the view, and a "Jump to bottom" row at the bottom of the screen counts what's new, without what [`minimal` output](#output) folds away. To return to the latest output, press Esc, End or Ctrl+End, click that row, scroll to the bottom, or send a message. Resizing the window redraws the screen at the new size and clears nothing.

An agent's thread, or a background command's output, opened from `/tasks` takes the conversation's place and scrolls with the same keys. It opens at its newest line and follows it until you scroll up; Esc returns to the conversation where you left it.

When you quit, the terminal shows what your shell printed before `openclank` started, followed by how to continue the session.

### Copy and paste

A drag copies whatever is on the screen: the conversation, what you've typed, the status line, a question or a list. The selection stays in the part it began in, so a drag that starts in the conversation never takes in your draft or the status line. Lines that were wrapped in the conversation or in your draft are copied as one line; anywhere else, each row is copied as a line of its own. In your draft, a saved key is copied as its marker, `[REDACTED:credential]`, and a tab as a space. A drag over blank space, or a click without a drag, copies nothing.

The selection stays marked after the copy. Ctrl+C copies it again, and any other key clears it. It also goes when the text under it changes or the window is resized. Right after a drag's copy, while its line is still up, one Ctrl+C counts as that copy even when the selection has already gone: it doesn't stop the turn, clear your draft or ask to quit.

Copying runs your system's clipboard program: `pbcopy` on macOS, `wl-copy` on Wayland, `xclip` or `xsel` on X11, whichever is installed, or PowerShell on Windows. A line in the status line's place names it, as in `Copied with wl-copy`, for two seconds or until your next key; a line that asks for an install, or says a copy or a paste failed, stays six seconds. That six-second line stays while you type, and any other key clears it.

Over SSH, or where no clipboard program is installed, the copy is sent to the terminal as OSC 52 instead. Some terminals apply it (kitty, for example) and some don't (GNOME Terminal and Ptyxis, for example). Nothing confirms it either way, so the line says `Sent to the terminal (OSC 52), not confirmed`. Where no program is installed on a Linux desktop, it says what to install: `Sent to the terminal, not confirmed; install wl-clipboard, or select with Shift` on Wayland, and `xclip or xsel` in its place on X11. A program that's installed but fails gives its error after `not confirmed`.

Holding Shift while you drag uses the terminal's own selection instead of OpenClank's. OpenClank doesn't copy that selection: copy it with the terminal's own key, Ctrl+Shift+C in most Linux terminals. On Linux, Shift while dragging works in the terminals built on VTE, GNOME Terminal and Ptyxis among them, and in kitty, WezTerm, xterm and VS Code's terminal.

Right-click reads the clipboard through the same programs: `pbpaste`, `wl-paste`, `xclip` or `xsel`, or PowerShell. With none installed it says `Couldn't paste: install wl-clipboard, or paste with Ctrl+Shift+V`, or `xclip or xsel` on X11, and your terminal's own paste works meanwhile. Over SSH it says `Couldn't read the clipboard over SSH: use your terminal's own paste`. `openclank doctor` shows which programs a copy and a paste would run, on its [`clipboard` line](../troubleshooting/#openclank-doctor).

A paste waits up to 3 seconds for the clipboard, or 10 on Windows, and then says `Couldn't paste: the clipboard didn't answer; copy the text again`. [Troubleshooting](../troubleshooting/#the-screen) says what holds a clipboard up. On Linux and macOS, what you copied stays on the clipboard while OpenClank is suspended with Ctrl+Z.

### Search

Ctrl+F, or `/find <words>`, searches what's on the screen: the conversation, or the thread or command output open in its place. It matches the words as typed, ignoring case, and searches again with each letter. The bottom of the screen shows where you are and the keys, as in `Find: retry · 3 of 7 · ↑↓ match · Enter keep · Esc back`. [In search](../keys/#in-search), on the Keyboard shortcuts page, lists those keys.

The current match is shown reversed and the others underlined. While search is open, long output shows whole, so a match inside it can be seen, and a reply that's still arriving is searched as it comes. Search works only in the full-screen view: in [scrollback](#the-scrollback-screen), `/find` says "In scrollback, find with your terminal's own search."

## Keys

Enter sends the input, and Alt+Enter or Ctrl+J starts a new line in it. Esc, when the view is at the bottom, or Ctrl+C stops the turn that's running; with text selected, or right after a drag's copy, Ctrl+C [copies instead](#copy-and-paste). On an empty input, Ctrl+D quits, and so does Ctrl+C pressed twice while nothing runs. Shift+Tab switches the mode, Ctrl+O shows long output whole or collapses it again, Ctrl+T opens `/tasks`, and `?` on an empty input lists the commands and keys. Pasted text goes into the input as it is, newlines included.

[Keyboard shortcuts](../keys/) lists every key: the rest of the session's keys, the keys for editing the input, and the keys in each list, panel and question.

## Typing during a turn

A message you send while a turn is running is recorded at once and shown as queued. It reaches the model before the model's next request in the running turn. If the turn makes no further request, it starts the next turn as soon as that one ends or you stop it. Up on the input's first line takes a queued message back into the input, before the model gets it.

## Completing an @path

`@path` in a message attaches the file. With the cursor at the end of the input, Tab completes the `@path` that ends it, as a shell completes a file name:

- Tab first completes as far as the matching names agree. A folder's name gets a `/` after it.
- When they agree on nothing more, Tab lists the matching names in a note, up to 40 of them, then a line such as `… and 5 more`.
- A name that's already complete, with no other match, stays as it is.

What Tab offers:

- Names that start with a dot only once you've typed the dot, as in `@.g`.
- Files that Git ignores, as any other file.
- Never a name with a space in it, since a space ends an `@path`.
- Never a secret file or anything a project's [`exclude`](../permissions/#what-a-repository-can-set) names. A pattern such as `vault/**` hides what is inside the folder and still offers `vault/` itself; `vault/` hides the folder too.
- Nothing outside the workspace. A path you type in full there still attaches.

At most 2,000 matching names are looked up in one folder. Tab completes nothing while Ctrl+R's search is open. On a `/model` line, Tab completes the model's name instead.

## In the background

The model can delegate tasks to [agents](../agents/) and start long-running commands, such as a dev server, that run while the session goes on. A line above the input counts what needs you, what is left on the todo list and what is running, as in `● todo 2/5 · 2 agents`. It shows only while there is something to count: a turn, a `!command` or `/compact` with none of these adds no line, and the [status line](#the-screen) is what says `working`. `/tasks`, or Ctrl+T, lists them: Enter opens an agent's thread or a command's output, and `x` stops one. With another list open, such as `/model`'s, Ctrl+T or `/tasks` closes it and opens the task list in its place; with nothing to list, it says `Nothing has run in the background in this session.` and the open list stays.

When an agent or a background command ends, one line in the conversation says how it ended and what it was: an agent's task by its first line, or the command.

```text
● explorer-1 finished: find the retry code · 2 steps · 2s · $0.02
● command-9 finished: npm run build · 5s
● command-28 failed (exit 1): npm test · 1s
```

The mark is green for `finished`, the mark and the words are red for `failed`, with the numbers dim as elsewhere, and the mark is dim for `stopped`. A command that ended with a status other than 0 reads `failed (exit N)`, and one a signal ended `failed (signal N)`. The time is how long the agent or the command itself ran. The line takes one row: what it was is cut with `…` to fit, and left out where fewer than 8 columns remain for it and it doesn't fit whole. `/tasks` shows the same words, `finished`, `failed (exit N)` or `stopped`, with the steps, the time and the cost. In a narrow window that word always stays whole; the steps go first, then the cost, then the time.

If the terminal isn't in focus when something starts to need you or a turn ends, the session rings the terminal's bell once. The tab's title shows the session's state and the folder. An approval [held while you type](#approvals) needs you from when it opens: `needs you`, the title and the bell come then.

## Approvals

When the model asks to do something that needs your answer, the question opens above the input with what would happen: the command, or the change as a diff. Answer `y` for yes or `n` for no, or move to a choice and press Enter. Esc answers no too.

An approval waits while you type, so a key meant for your draft never answers it. The question, the session's or an agent's, opens once the input box or a list's filter has taken no key and no paste for a second. One that arrives right after your own Enter therefore shows about a second later. Tab to complete, the `/` menu, the history search and Up to take back a queued message count as typing; the mouse, a resize and a change of focus don't. Confirmations and pairing a phone don't wait.

Where a lasting answer fits, a third choice, `a`, offers it:

| The question is about | The choice reads | What it does |
| --- | --- | --- |
| A command or a page | "Yes, and don't ask again", followed by "for …" and the rule it saves when that isn't the command shown; on a question to [leave the sandbox](../sandbox/#the-question-to-leave) it ends "outside the sandbox too" | Saves the rule, and the session says which; `/permissions` then lists it |
| An MCP tool | "Yes, and don't ask again for this server's tools", with the rule in parentheses | Saves one rule for the whole server |
| An edit | "Yes, and allow edits for the rest of this session" | Switches the session to `allow`, as the status line then shows. From `auto (no sandbox)` that turns the sandbox back on; the same answer to an agent's question changes that agent's mode alone. On Linux and macOS, that mode also runs some file commands, such as `mkdir`, `cp` and `mv`, without asking |
| A read outside the workspace | "Yes, and allow reads in this directory for the rest of this session" | Lets the model read in the file's folder, and in the folders below it, without asking again; it saves no rule, and a session you continue later asks again, though a fork keeps it |

"Don't ask again" leaves one line that names what it saved: `Added allow rule: touch note.txt`, `Added allow rules: touch a.txt, mkdir -p` where it saved more than one, or `Added allowed site: example.com` for a page. An MCP tool's line names the server's rule, as in `Added allow rule: mcp__github`. On a question to leave the sandbox the line ends `, outside the sandbox too`. The line appears when the allowed call starts, for the session's question and an agent's, and after the turn it sits under the turn's closing line. If the rule couldn't be saved, the session shows the error and no such line. [`/permissions remove`](../permissions/#adding-and-removing-a-rule-in-a-session) takes a saved rule out again.

Answering "don't ask again" also answers the same request where other agents are already waiting on it. Keys typed just before the question appeared don't answer it.

## Output

The Output setting, `output` in your configuration or Output in `/config`, sets how much a session shows:

| Output | Shows |
| --- | --- |
| `minimal` | Approvals and errors, one line per edit, write, command and delegation, and each reply once the work has come to rest after it |
| `normal`, the default | Everything in `minimal`, with each edit's and write's diff and each command's output in place of their lines; an edit's own result, such as "Wrote …", only when it says the file had other changes since it was read |
| `verbose` | Everything in `normal`, plus a line for each file lookup, what a delegation returned, the model's reasoning summaries, and each request's tokens and cost, as in `request · 1.2k input · 300 output · cache 0 read, 0 written · $0.30` |

A command the model runs is shown as a line that starts with a bold `$`, such as `$ cargo test`. A call's result appears under the call, its first line starting with a dim `└`; on a screen under 50 columns wide, as on a phone, it isn't indented. In `minimal` and `normal`, a long result shows its first three lines and a count of the rest, and a diff its first 20 rows; Ctrl+O shows them whole. Replies render Markdown, tables included.

In `minimal`:

- **A reply shows only when the work has come to rest after it.** A reply written while agents still work is folded: it isn't drawn, and the next closing line counts it, as in `● done · 4s · $0.01 · +2 replies (ctrl+o to expand)`. What the model wrote before the call that started the agent still shows. Ctrl+O shows the folded replies in their places. That is the reply of a turn whose last call started an agent, and of a turn that only took in an agent's report while another agent still works. A turn that did other work after delegating shows its reply. In read mode no reply folds, so a plan stays in view.
- **A reply that may fold isn't drawn while it's written.** It appears whole once the turn ends, if it doesn't fold.
- **The todo list is folded too.** Ctrl+O shows it; the line above the input and `/tasks` still count its steps.
- **One-line rows touch.** A call's line, a closing line and the line for an agent or a command that ended follow each other with no blank row between.
- **A command shows as one line with how it ended,** as in `$ echo hi (exit 0)`. A command started in the background is one line too, `$ sleep 2; echo fin (background)`; where you were asked about it first, the command is already shown, and `└ background` comes under it.
- **The count is left off a closing line it doesn't fit on.**

`normal` and `verbose` fold nothing.

A call you stop ends with a dim line that reads `cancelled`, as in `● $ sleep 30 cancelled`. So does a call your Esc cut short while it was still arriving, and one the cancel stopped before it ran: each shows `The call was cancelled.` and then, for a command, `● shell cancelled`. A call that failed or was refused ends with a red `failed` or `refused`. A turn that failed shows as one block, with no blank row inside it: the `error:` line, any line under it, such as `/model switches to another model.`, then `● failed`.

Amounts of money show whole, as in `$0` and `$12`, or to two decimal places, as in `$0.30`, or to as many as four when the amount needs them, as in `$0.025` and `$0.0412`.

Output changes only what you see: the model gets the same prompt and results in every setting. A change in `/config` applies at once.

## Themes

`/theme` picks the colors, and saves your choice for later sessions:

| Theme | Colors |
| --- | --- |
| `auto`, the default | Dark or light, to match the terminal's background; the terminal's own colors when the terminal doesn't report its background |
| `dark` | OpenClank's colors for a dark background |
| `light` | OpenClank's colors for a light background |
| `terminal` | Your terminal's own palette |

In `dark` and `light`, each message you send, `!commands` included, sits on a band a shade lighter than a dark background, or a shade darker than a light one, across the whole row, so you can find your turns at a glance. These two themes and `auto` ask the terminal for its background as the session starts; Windows consoles aren't asked. Nothing else sets the background, and `terminal`, `auto` without an answer and `NO_COLOR` paint no band. `NO_COLOR` turns color off whatever the theme. [Configuration](../configuration/#colors) shows how to recolor parts on top of a theme.

## Effort

For a model that reasons, `/effort` picks how hard it thinks in this session: the model's own default, `low`, `medium`, `high` or `max`. The status line shows it beside the model. To set the default, see [Effort](../models/#effort).

## Goals

`/goal <condition>` keeps the session working until the condition is met:

```text
/goal all tests pass and cargo clippy is clean
```

The condition starts the first turn. After each turn a judge, which is the session's model or the model of the [`judge` role](../models/#roles), decides whether the session has met the condition; if not, the judge's reason starts the next turn. The goal ends when the judge says it's met or impossible.

After a turn that ended on your [fallback model](../models/#a-fallback-model), the judge runs on the fallback too, unless the `judge` role names a model.

The goal pauses, until your next message, when:

- you stop a turn;
- a request fails;
- eight turns in a row call no tool;
- the session is opened again;
- the judge's answer is unclear;
- a `Stop` [hook](../hooks/) ends the turn;
- the session is too big for the judge's model.

The last of these comes mostly when the [`judge` role](../models/#roles) names a model with a smaller window than the one the turn ended on. Run `/compact` and then reply. Or unset `roles.judge`, which applies when the session is opened again.

A failure only you can fix doesn't pause the goal: it ends it. That is a request the endpoint refuses with status 401, 402, 403 or 404, as most do for a wrong key, a model they don't serve or an account out of credit, or a conversation that compaction can't fit in the model's window. The line then reads `goal ended: <the failure>; fix it, then run /goal again`.

Approvals and the mode stay as they are, so a goal in `ask` still stops at each approval.

`/goal` alone shows the goal and how many turns it has taken; `/goal clear` ends it. Beside those, `/goal` alone says whether the goal is `running` or `paused` and for how long, and gives the judge's last reason as `last verdict: …`; with no goal it says `No goal is set: /goal <condition> sets one.`

A condition holds at most 4,000 characters; a longer one is refused with "A goal is a condition of at most 4000 characters."

## Reviewing changes: /diff

`/diff` opens a list of the files changed since the last commit, untracked files included, under a heading such as "Changes since the last commit · 5 files · +214 -37". Each file shows its lines added and removed, or that it's `new`, `deleted`, `binary`, a `link`, a `submodule` or a `repository` inside yours.

Up and Down move, Enter opens the file, and Esc closes the list; typing closes it too, and what you typed goes into the input. An open file shows its diff, or a new file's lines, up to 8 MB; Left and Right go to the file before or after it, and Esc goes back to the list. In the full-screen view the file takes the conversation's place and scrolls as the conversation does; in scrollback, Up, Down, PgUp and PgDn scroll it.

`/diff` opens during a turn too, with "Reading changes…" while the changes are read; Esc stops the reading. An approval that arrives meanwhile comes first. Nothing `/diff` shows goes into the session, and the model never sees it. With nothing changed it says "No changes since the last commit.", and outside a Git repository "This folder isn't in a Git repository, so /diff has nothing to compare with."

## Undoing a turn: /undo

`/undo` puts back the files the last turn changed with its own edits and writes, as they were before the turn, and deletes the files the turn created. `/undo` again does the same for the turn before. It reads what the session kept, so it works in a session you continue and after a compaction too.

- **What stays.** A command's or an agent's changes stay, except to a file the turn's own edits changed. When the turn ran commands or delegated, the line after the undo says so, as in "It also ran 2 commands. Changes they made to other files may remain; see /diff." Git restores those; [Agents](../agents/#in-your-folder) says what that means for an agent's work.
- **When it asks.** If a file has changed since the turn ended, `/undo` first names each such file under "These files changed after it; those changes will be lost:" and asks "Undo it?", with "Yes, undo" and "No, cancel". Otherwise it acts at once and says what it did, as in `Undid turn 3 ("rename the flag"): restored 2 files, deleted 1.`
- **When it can't.** While a turn runs it says "Stop the turn first (Ctrl+C), then /undo.", and with no turn left to undo, "Nothing to undo." A file that is now a link, or no longer a file, is left as it is and listed.

The model is told of the undo with your next message. In a [fork](#forking-a-session-fork), `/undo` reaches only the fork's own turns.

## Starting a new session: /clear

`/clear` starts a new session in the same folder, on the model and at the effort this session is running at, whatever the command that started `openclank` named. The session you leave is kept, and `/resume` opens it again. After `/clear` or `/resume`, the next session opens in the mode this one is in, not the mode you started with. That holds for [auto without the sandbox](../permissions/#auto-without-the-sandbox) too: the next session opens in `auto (no sandbox)` and says the sandbox is off. `/setup`, `/mcp add`, `/mcp remove` and `/mcp context7` open the same session again, not a new one, so they keep the mode, and the sandbox as it stood. They keep the model and the effort in force too; after `/setup` saves, the session runs on the model you set up, at the same effort.

In the full-screen view, `/clear`, `/resume`, `/fork`, `/mcp add` and `/mcp remove` keep the view up while the next session starts: the screen doesn't go back to your shell in between, and the status line's place reads `Starting…` until the next session draws. The screen that asks whether you [trust a folder](../permissions/#trusting-a-folder) stays up the same way after a yes, with `Starting…` on its last row, until the session draws. What that start leaves out appears as a line in the new session, such as ``the skill in <path> is left out: SKILL.md starts with no frontmatter``. When you start `openclank` from the shell, the same line is printed to the terminal before the session opens, as `openclank: the skill in <path> is left out: …`. If the next session can't start, the view closes and the terminal says why. `/setup` asks its questions in the terminal, so it leaves the view until it ends.

## The scrollback screen

To draw the session below what your shell printed, instead of over the whole screen, set `tui = "scrollback"` in your configuration, or Screen in `/config`. Finished lines then go into the terminal's own scrollback, so the terminal's scrolling, selection and search work on the whole conversation, and the keys for scrolling, selecting and pasting above are the terminal's own. Search is the terminal's own too, and an agent's thread is shown below the conversation instead of in its place.

After you change the window's width in scrollback, OpenClank writes the conversation again at the new width once you stop dragging: wrapped at words, its newest 10,000 rows, and a line saying so when older ones were left out. The rewrite clears the terminal's screen and scrollback, including what your shell printed before `openclank` started. A change of height alone clears nothing.

## Continuing a session

Each session is kept in a file of its own. To continue one, use one of these:

| Command | Continues |
| --- | --- |
| `openclank --continue` | This folder's most recently used session, skipping sessions you sent nothing in |
| `openclank --resume <id>` | The session with that id in this folder |
| `/resume` | Lists the folder's other sessions and opens the one you pick |

`--continue` and `--resume` can't be given together.

A session that `--continue` or `--resume` opens starts in the mode `--mode` names, or else the `mode` in your configuration, `auto-no-sandbox` included, or else `ask`. It doesn't start in the mode it was left in.

`/resume` lists this folder's sessions you sent something in, last used first, each with its number, how long ago it was used and your first message. Typing narrows the list to the sessions whose first or last message contains what you type, ignoring case; the selected one shows the last thing you typed in it. Enter opens it. Esc clears what you typed, and closes the list when nothing is typed. A session keeps its number while you type, and `/resume 6` opens the sixth without the list.

A continued session shows the conversation so far, and no line of its own marks where it was continued. Its calls show as they were shown: each command, as in `$ echo hi` with its output under it, or `$ echo hi (exit 0)` in `minimal`; the todo list; what you approved, a fetch included; and each edit and write under its heading, `● edit a.rs` or `● write b.rs`. An edit or a write that was allowed without asking shows that heading alone, without its counts or its diff. Anything that was interrupted when it ended, a command or an edit, is shown as interrupted and never runs again by itself: check it, then ask again if you need it. A turn that was cut off ends with the line `interrupted`, and one you stopped with `cancelled`. A background command with no recorded end reads `command-3 interrupted · may still be running`, one that was stopped `● command-3 stopped`, followed by the command and how long it ran, and an agent that was cut off `<agent> interrupted`, followed by its steps and cost.

A continued session runs on the model it last ran on, at the effort it last ran at, whatever `OPENCLANK_MODEL` and your configuration name now. That holds for `--continue`, `--resume`, `/resume` and [`/fork`](#forking-a-session-fork), and for [`openclank exec --continue`](../headless/). There are two exceptions:

- **`--model` on the command line wins, for the session that command opens.** `openclank --continue --model <endpoint/model>` and `openclank --resume <id> --model <endpoint/model>` run the session on the model named, at the effort your configuration sets. A session that `/resume` or `/fork` opens later in the same run of `openclank` isn't touched by it: that one runs on the model and at the effort it last ran at.
- **A model whose endpoint is no longer in your configuration** gives way to the configured model, at the configured effort. If the endpoint is still there but its key can't be read, opening the session fails, and the message names the key.

### A session open in another terminal

Only one OpenClank process writes a session at a time. Continuing a session that's still open in another terminal takes it over: `openclank --continue` and `--resume <id>` do so at once, and `/resume` asks first, "That session is open in another terminal. Take it over?", with "Yes, take it over" and "No, stay here". The other terminal ends the session as if you had quit, so its running turn, agents and background commands stop, and it says:

```text
This session moved to another terminal.
```

If the other one doesn't let go within three seconds, because it's suspended or busy, it's left alone, and this terminal opens a copy instead, as [`/fork`](#forking-a-session-fork) makes one, and says so:

```text
That session is open in another OpenClank process (pid 48213) that didn't let go, so this is a copy of it. The original keeps its cost, /undo, agents and background commands; if you suspended it, `fg` in its terminal brings it back.
```

[`openclank exec --continue`](../headless/) never takes a session over: it works in a copy and says so on standard error.

### When the terminal closes

Closing the terminal's window, a dropped SSH connection, or a signal sent from outside (SIGINT, SIGTERM or SIGHUP) ends the session as if you had quit: the running turn, its commands, the agents and the background commands are stopped and recorded, and nothing is left running behind it. `openclank --continue` continues the session. On Windows, Ctrl+Break ends the session the same way. So does a closed window, in the few seconds Windows allows a program before it ends it, and a logoff where Windows tells the program of it.

## Forking a session: /fork

`/fork` continues in a copy of the session and leaves the original as it is. It lists "From here", for the whole session, then each of your messages that began a turn, newest first. Typing narrows the list to the rows that hold what you type, ignoring case; Esc clears what you typed, and closes the list when nothing is typed. Picking a message copies the session up to just before it, and puts that message in the new session's input, unsent, for you to send as it is or change.

The fork opens as a continued session does, in the mode the original ended in, auto without the sandbox included, with a line between the copied conversation and its own: "Forked here: the conversation before this is a copy. No file was changed, and the original session keeps its cost, /undo, agents and background commands." So the fork's cost starts at $0, `/undo` reaches only the fork's own turns, and the original's agents and background commands don't come with it. The whole output saved from a long result before the fork stays with the original session too. When the model asks to read it in the fork, it's told so and to run the command or call the tool again: `Call <n> ran before this session was forked, and its saved output stays with the original session: run or call it again if you need its output.` Reads you allowed for the session outside the folder stay allowed in the fork; continuing the fork later asks again, as continuing any session does.

While a turn, an agent or a background command runs, or a message waits to be sent, `/fork` says "Wait until no turn, agent or background command runs and no message waits to be sent, or stop them, then /fork again."

In `/resume`, a fork is listed as `fork ·` followed by your first message since the fork, once you've sent one.

## Cost and context

The status line shows what the session has cost, at the catalog's prices, and how full the model's context is. `/cost` shows what the session has spent, by model when it used several, with its tokens and requests. As the context fills, the session is compacted automatically into a summary sized to the model's window; `/compact` does it now. Text after `/compact` says what that summary keeps, as in `/compact keep the API decisions`; it applies to that one summary, and automatic compaction doesn't use it. A compaction keeps the last two turns as they are. When nothing comes before them but the last compaction's summary, `/compact` sends nothing to the model and says `Nothing to compact yet: the last turns are kept as they are.`

[Costs](../costs/) says how the figure is counted and how to keep it down.

Long output from a command or an MCP tool is cut to a [size limit](../tools/#running-commands) in the conversation, with a note, and kept, up to 8 MiB, for the model to read further with `read_output`.
