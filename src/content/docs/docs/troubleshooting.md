---
title: "Troubleshooting"
description: "What openclank doctor checks, and what to do about common failures."
---

Start with `openclank doctor`, then find what you see on this page. Under the headings from Starting to Hooks, each entry gives what you see, in bold, then why it happens and what to do.

## openclank doctor

`openclank doctor` checks what a session needs, without calling a model, and says what works on this computer:

```text
ok    configuration        /home/you/.config/openclank/config.toml
ok    model                openrouter/anthropic/claude-sonnet-5.6, $2 in and $10 out per million tokens
ok    endpoint openrouter  https://openrouter.ai/api/v1, key in $OPENROUTER_API_KEY, reachable
ok    keychain             available
ok    data                 /home/you/.local/share/openclank
ok    commands             available; Ctrl+C and a timeout stop the command's process group
ok    sandbox              works: bubblewrap 0.9.0 at /usr/bin/bwrap
ok    file tools           available
ok    clipboard            copies with xclip, pastes with xclip
ok    mcp github           4 tools: mcp__github__search_issues, mcp__github__get_issue, mcp__github__list_pull_requests, mcp__github__get_file_contents
ok    hook PostToolUse     `cargo fmt` for Edit|Write
Nothing failed.
```

Each line is `ok` for what is there and works, `note` for something to know, such as a sandbox or a clipboard program that is missing, or `fail` with what's wrong. The last line is `Nothing failed.`, or counts and names the checks that failed, as in `2 failed: model, endpoint openrouter`. The sandbox line is about the folder you run it in: where the sandbox works but auto is refused in that folder, as in your home folder, it is a `note` that reads `works: <sandbox>, but not here: <reason>`. Run it first when something doesn't work. It exits 1 when any line says `fail` and 0 otherwise, so a script can test it.

In a session, `/doctor` runs the same checks and shows the report in the conversation, with each line's first word colored by what it says, while the session goes on. Until the report arrives, a line below the conversation reads `Checking... esc to stop`, its dots moving. It works while a turn runs. A second `/doctor` before the report arrives starts nothing and says nothing. Esc drops the report that is on its way, before it stops a turn. A report that hasn't arrived after 20 seconds is given up on, and the session says `Doctor didn't finish in 20 s.` If the checks stop without a report, the session says `Doctor stopped before it finished.` Type `/doctor` to run them again. It starts no MCP server a second time: each server's line says what the session's start found, such as `started, 4 tools`.

Each `endpoint` line shows the endpoint's address without any user name, password or query in it, since those can hold a key, and says where its key is. Doctor then asks the endpoint for its list of models, to see that something answers there. The request carries none of the endpoint's key, user name or password, and nothing from a session; a query you wrote into `base_url` goes with it. The request asks no model for a reply, so it costs nothing. The endpoint has three seconds to answer. Any answer counts, a refusal for want of a key included, so `reachable` says nothing about whether the key is right: doctor checks that each endpoint can be reached, and never tests a key. An endpoint whose key can't be read isn't asked.

| The `endpoint` line says | Means |
| --- | --- |
| `ok`, ending `reachable` | Something answered at the address |
| `fail`, `nothing is listening at 127.0.0.1:11434; start the server there` | The address is on this computer and no server runs at that port |
| `fail`, `no answer from <host:port> in 3 s` | Nothing answered in time |
| `fail`, `couldn't connect to <host:port>: <cause>` | Another computer refused the connection, or the name doesn't resolve |
| `fail`, `no answer from <host:port>: <cause>` | The connection opened, then broke off before an answer |

When the endpoint that can't be reached is your model's, the `model` line is a `fail` too, and reads `<model>: its endpoint can't be reached`. The last line then names both: `2 failed: model, endpoint <name>`.

The `clipboard` line reports what is installed: `ok` with the programs a copy and a paste run, and a `note` otherwise. It doesn't test where a copy arrives:

| It says | Means |
| --- | --- |
| `copies with <program>, pastes with <program>` | A copy and a paste run these programs |
| `no clipboard program: install <package>; until then copies are sent to the terminal as OSC 52` | No clipboard program is installed on this Linux desktop; the package is `wl-clipboard` on Wayland, `xclip or xsel` on X11 |
| `no clipboard program here; copies are sent to the terminal as OSC 52` | No clipboard program is installed, and there's none to name for this system |
| `over SSH: copies are sent to your terminal as OSC 52` | The session runs over SSH, where a program would set the remote computer's clipboard, not yours |

## Starting

**`no configuration at <path>`**

Nothing is set up yet, and the command isn't one that starts setup. Run `openclank` at a terminal, which starts setup the first time, or run `openclank setup`.

**``no model chosen: set `model` in <path>, or pass --model``**

The file has no `model`. Run `openclank setup`, or add `model = "endpoint/model"`.

**A problem naming `config.toml` and one of its keys**

The file has an unknown key or a wrong value. Fix what the message names.

**`<folder> is not trusted; nothing was started`**

You answered no to the trust question. Start `openclank` there again and choose "Trust and continue".

**`no earlier session in <folder>`**

`--continue` found no session in this folder that you sent something in. Start a new one with `openclank`.

**`session <id> belongs to <folder>`**

`--resume` named another folder's session. Run `openclank --resume <id>` from that folder.

## Keys and endpoints

**`no keychain can be reached`**

No system keychain, as on a server or in a container. Keep the API key in a variable (`key = { env = "NAME" }`), or let setup keep it in a file only you can read.

**The model doesn't answer, or a 401**

A wrong or expired API key. Run `openclank setup` again for that endpoint.

**A dim line: `Retrying on <endpoint>/<model>, your fallback model, for this turn.`**

The endpoint was still busy or failing at the third try, with the status in the error above the line, and the rest of the turn carried on once on the [fallback model](../models/#a-fallback-model) you set. The next turn starts on your own model again. If it keeps happening, switch with `/model`.

**A dim line: `Switched to <endpoint>/<model>, your fallback model; /model switches back.`**

The endpoint refused the request above the line, couldn't be reached, asked for a longer wait than 30 seconds, or answered with `x-should-retry: false`, so the next turn would have failed too. The session now runs on the [fallback model](../models/#a-fallback-model) you set, and stays on it when you `/clear` or resume, and in a fork taken after the switch; a new session starts on your default model. Fix what the error names, then switch back with `/model`. To make a refused or limited turn carry on this way, set `fallback_model`.

**`fallback_model names <endpoint>/<model>, which can't be used (…); there is no fallback.`**

The fallback can't be used, and the words in brackets say why. Most often its endpoint isn't in your configuration. The session runs without a fallback. Add the endpoint with `openclank setup`, fix what the brackets name, or pick another model on the Fallback model line of `/config`. When the line follows a pick in `/config` during a session, it ends `; this session keeps what it had.`, and the session goes on with the fallback it had, or with none.

**A request fails behind a company proxy**

Requests don't reach the endpoint. Set `HTTPS_PROXY`, and `NO_PROXY` for local servers.

**`couldn't connect to 127.0.0.1:11434: nothing is listening there; start the server, or pick another model`**

Nothing answers at the endpoint's address: a local server such as Ollama or LM Studio isn't running, or `base_url` is wrong. For an address on another computer the cause reads "connection refused"; it may also read "it timed out", or say the name doesn't resolve. Start the server, or correct the endpoint's `base_url`. [`openclank doctor`](#openclank-doctor), or `/doctor` in the session, checks each endpoint's address.

**`the connection failed after sending: no response in time`, or `the connection failed after sending: the response went silent`**

The endpoint sent nothing for 300 seconds: before its reply began, or in the middle of it. A reply that keeps arriving is never cut, however long it takes. Check that the endpoint, or the local server, is still working, then ask again.

**Setup says `It answered but didn't call the tool it was offered; OpenClank needs a model that supports tool calls.`**

The model, or its server, doesn't support tool calls. A model that does can also miss the call once. Pick a model that supports tool calls. If yours should, run `openclank setup` again.

**A local model never calls tools, or forgets**

The model lacks tool support, or its context is small. Pick a model with tool support; raise its server's context, such as `OLLAMA_CONTEXT_LENGTH` for Ollama.

A request that fails before any of its reply arrived is sent again without your asking, up to three tries in all, when the endpoint couldn't be reached, the connection broke, or it answered 408, 429, 500, 502, 503, 504 or 529. It waits about a second before the second try and about two before the third, or as long as the endpoint asks, up to 30 seconds; an endpoint that asks for longer isn't tried again.

An endpoint asks for a wait in a header of its answer. OpenClank reads `retry-after-ms`, in milliseconds, first; then `Retry-After`, as a number of seconds, which may have a fraction, or as a date. A wait of up to 30 seconds is kept as asked. After a longer one, or an answer that carries `x-should-retry: false`, the request isn't sent again, and the session moves to your [fallback model](../models/#a-fallback-model) if you set one. `Retry-After: 0`, or a date already past, asks for no wait, so the usual one applies.

While a request waits to be sent again, the status line says why, how long is left and which try comes next:

```text
busy (429) · trying again in 2s · attempt 2 of 3
```

During the wait, the line starts with the turn's time alone, without the word `working`.

| It starts | After |
| --- | --- |
| `busy (429)`, or `busy (529)` | The endpoint answered 429 or 529 |
| `timed out (408)` | The endpoint answered 408 |
| `error (503)`, with the status it gave | The endpoint answered 500, 502, 503 or 504 |
| `couldn't connect · check your network` | The connection never opened |
| `no response in time`, or other words for how the connection failed | The connection opened, and the request failed before any reply arrived |

A narrow terminal drops the parts that don't fit, and keeps the cause before the others. On a fallback model the count starts again. A request that isn't sent again shows no waiting line. [`openclank exec`](../headless/#what-it-prints) prints the line on standard error.

In a session, a dim line under the error points to another model when the endpoint refused the request, or was still limiting or failing at the last try:

```text
error: the endpoint answered 402: <the endpoint's own words>
/model switches to another model.
● failed · 0s · $0
```

The three lines are one block: the turn's closing line, `● failed`, follows with no blank row between.

A refusal is an answer of 401, 402, 403 or 404: the key isn't accepted, the account is out of credit, the request is forbidden, or the endpoint doesn't serve the model. A refused request isn't tried again. The line also follows a 408, 429, 500, 502, 503, 504 or 529 at the third try, and a wait the endpoint asked for that is longer than 30 seconds. It doesn't follow a connection that failed, and `openclank exec` doesn't print it. With a [fallback model](../models/#a-fallback-model) set, the line that says what moved takes its place.

## Commands and the sandbox

**Auto mode won't start: `sandbox unavailable: bubblewrap isn't installed`**

OpenClank found no `bwrap`, auto's sandbox on Linux, on your `PATH`. Install your distribution's `bubblewrap` package, then switch to auto again. [If the sandbox is unavailable](../sandbox/#if-the-sandbox-is-unavailable) has the command for each distribution, and the fix when bubblewrap can't create a user namespace.

**Auto mode won't start: `this Windows has no MXC sandbox`**

The sandbox needs a recent build of Windows 11; [Platform support](../platforms/#windows) says which. Update Windows, or use another mode.

**Auto mode won't start: `Auto's sandbox can't protect your home folder or a root`**

In your home folder, or at a root such as `/` or `C:\`, the workspace would be everything you own, your shell's start files included. Start auto in a project folder. Ask and allow work there as usual, and so does [`auto (no sandbox)`](../permissions/#in-your-home-folder-or-at-a-root), which says what it reaches.

**A command's result starts `Not run:`**

In auto, a command the sandbox can't take is refused; it is never run outside the sandbox unasked. The line says why and what to change, such as a link to replace or a missing file to make. [What a sandboxed command can do](../sandbox/#what-a-sandboxed-command-can-do) has an example, and [Files your configuration links to](../security/#files-your-configuration-links-to) the case of a linked file.

**An empty `.git` folder appeared**

Auto mode keeps one where the folder you start in has no repository of its own, so that a sandboxed command can't make a `.git` there. It goes when the last such session on the folder ends, and one a killed session left is harmless: delete it once no session is running there. [Auto mode where the folder has no repository](../security/#auto-mode-where-the-folder-has-no-repository) has the rest.

**`npm install` or `cargo build` fails in auto mode**

The sandbox keeps your home read-only, where their caches live. Let the model run it outside the sandbox, which asks.

**`openclank: <file>, line N: <why>; nothing was started. Fix the file and run again.`**

A rules file can't be read or isn't valid: your `rules.toml`, a project's saved rules, or a project's `.openclank/config.toml`, which takes only `ask`, `deny` and `exclude`. OpenClank and `openclank exec` don't start until it's fixed, and exit with status 1. A file that breaks during a session keeps the rules last read from it, and a note says so once; your next message after a fix reads it again. See [A rules file that can't be read](../permissions/#a-rules-file-that-cant-be-read).

## The screen

**`Sent to the terminal, not confirmed; install wl-clipboard, or select with Shift`, and the selection isn't on the clipboard**

No clipboard program is installed, so the copy was sent to the terminal as OSC 52, which some terminals ignore, GNOME's Terminal and Ptyxis among them. Install `wl-clipboard` on Wayland, or `xclip` or `xsel` on X11, as the line says. Meanwhile, hold Shift while you drag to use the terminal's own selection, and copy it with the terminal's own key, Ctrl+Shift+C in most Linux terminals.

**`Sent to the terminal (OSC 52), not confirmed`, over SSH, and the selection isn't on the clipboard**

Over SSH every copy goes through the terminal, and this one doesn't accept it. Allow clipboard access in the terminal's settings, or hold Shift while you drag and copy with the terminal's own key, Ctrl+Shift+C in most Linux terminals.

**`Couldn't paste: install wl-clipboard, or paste with Ctrl+Shift+V`**

Right-click reads the clipboard through a clipboard program, and none is installed. Install the package the line names; meanwhile paste with the terminal's own paste.

**`Couldn't read the clipboard over SSH: use your terminal's own paste`**

Over SSH, right-click can't read your clipboard. Paste with the terminal's own paste, such as Ctrl+Shift+V.

**`Couldn't paste: the clipboard didn't answer; copy the text again`**

A right-click paste waits up to 3 seconds for the clipboard, or 10 on Windows, then gives up with this line. The usual cause is that the program you copied from still holds the clipboard and is suspended or hung. Copy the text again, or bring that program back with `fg` in its terminal. Suspending OpenClank itself with Ctrl+Z, on Linux and macOS, doesn't hold up what you copied from it.

**The terminal's search finds nothing**

The session is drawn on its own screen, not in the terminal's scrollback. Switch Screen to `scrollback` in `/config`.

**Your shell's earlier output is gone after a resize, in scrollback**

The session is written again at the new width, which clears the screen. This is expected in scrollback; the default full-screen view keeps your shell's output.

**Colors run together**

The terminal's palette maps several colors alike. Pick `dark` or `light` with `/theme`, or set [`[colors]`](../configuration/#colors).

**Stray characters when the mouse moves, after `openclank` was killed**

Nothing restored the terminal. Run `reset`.

## The context

**`The context is still full after two compactions: the latest results are too large for this model's window. Ask for less at once, or switch to a model with a larger window.`**

Two compactions in a row left the next request too large for the model's context, so the turn stopped. Ask for less at once, or switch to a model with a larger context with `/model`.

**`Nothing was compacted: the latest step alone is too large for this model's window. Send your next message to compact the conversation before it, or switch to a model with a larger window.`**

What a compaction has to keep doesn't fit the model's context by itself, so the turn stopped. Send your next message, or switch to a model with a larger context with `/model`.

## MCP servers

**``MCP server `<name>` didn't start: <why>``, or `<name>  didn't start: <why>` in `/mcp`**

The command isn't on `PATH`, or it exited. Run the command by hand to see its error, then start a new session. A session doesn't announce a server that didn't start: `/mcp` and `/doctor` show it, `/mcp add` says it once for the server just added, and `openclank exec` prints the first line on standard error.

**`Wait until no turn, agent or background command runs and no message waits to be sent, or stop them, then /mcp again.`, or the same line ending `then /setup again.`**

`/mcp add`, `/mcp remove`, `/mcp context7` and `/setup` open the session again, which would end what's running. Wait for it or stop it, then type the command again.

**`not started here: its folders leave this one out` in `/mcp`, or `not started here: outside its folders` in `openclank doctor`**

The server's `folders` don't include this one. Add the folder, or remove `folders`.

**`` MCP tools left out: more than one is named `<tool>` ``**

Two of a server's tools have the same name once converted. Use `enabled_tools` to keep one.

**`couldn't connect to <host:port>: <cause>`, in `/mcp` or `openclank doctor`**

The server's address can't be reached. Check the server's `url` and your network.

**`the server refused the token (HTTP 401)`**

The token is wrong or expired, its variable isn't set, or the server takes only a browser sign-in. Check the variable the server names; for a browser sign-in, see [`mcp-remote`](../mcp/#add-a-server-that-only-takes-a-browser-sign-in).

`/mcp` in a session lists each server and whether it started.

## Hooks

**A call refused with "One of the user's hooks refused this call."**

A `PreToolUse` hook exited 2 or answered `deny`. The reason follows the message. If the hook shouldn't have refused the call, change the hook or its `matcher`.

**`hook <event> isn't run by this build` in `openclank doctor`**

The hook's `type` isn't `command`. Only command hooks run; see [Hooks](../hooks/).

**A hook seems never to run**

Its `matcher` doesn't match the tool's hook name. Match `Bash`, `PowerShell`, `Edit`, `Write` or an `mcp__` name.

## Reporting a problem

Each session is kept in the data folder, as `sessions/<session id>/session.jsonl`. Attaching that file, and `openclank doctor`'s output, to an issue shows what happened; API keys are never written to it.

The file holds what the session did: your messages, the contents of files the model read, and the output of commands. Read it before you attach it.

Once the repository is public, at the first release, report a bug in its issues on GitHub, which have a form for a bug report, and include the output of `openclank --version` and of `openclank doctor`. Until then, or if you have no GitHub account, send the same to [support@openclank.ai](mailto:support@openclank.ai).

A security problem never goes in a public issue. Report it privately, as the [security model](../security/#reporting-a-vulnerability) says.
