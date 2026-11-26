---
title: "Troubleshooting"
description: "What openclank doctor checks, and what to do about common failures."
---

## openclank doctor

`openclank doctor` checks what a session needs, without calling a model, and says what works on this machine:

```text
ok    configuration        /home/you/.config/openclank/config.toml
ok    model                openrouter/anthropic/claude-sonnet-5.5
ok    data                 /home/you/.local/share/openclank
note  commands             available; Ctrl-C and a timeout stop the command's process group
note  sandbox              works: bubblewrap 0.9.0 at /usr/bin/bwrap
ok    file tools           available
ok    mcp github           4 tools: mcp__github__search_issues, ...
```

Each line is `ok`, `note` for something to know, or `fail` with what's wrong. Run it first when something doesn't work.

## Starting

| You see | Why | What to do |
| --- | --- | --- |
| `no configuration at ...` | Setup hasn't run | Run `openclank setup` |
| `no model chosen: set model in ..., or pass --model` | The file has no `model` | Run `openclank setup`, or add `model = "endpoint/model"` |
| A problem naming `config.toml` and a key | The file has an unknown key or a wrong value | Fix that key; the message names it |
| `... is not trusted; nothing was started` | You answered no to the trust question | Start `openclank` there again and answer `y` |
| `no earlier session in ...` | `--continue` found no session in this folder | Start a new one with `openclank` |
| `session <id> belongs to <folder>` | `--resume` named another folder's session | Run `openclank --resume <id>` from that folder |

## Keys and endpoints

| You see | Why | What to do |
| --- | --- | --- |
| `no keychain can be reached` | No system keychain, as on a server or in a container | Keep the key in a variable (`key = { env = "NAME" }`), or let setup keep it in a file only you can read |
| The model doesn't answer, or a 401 | A wrong or expired key | Run `openclank setup` again for that endpoint |
| A request fails behind a company proxy | Requests don't reach the endpoint | Set `HTTPS_PROXY`, and `NO_PROXY` for local servers |
| A local model never calls tools, or forgets | The model lacks tool support, or its context is small | Pick a model with tool support; raise its server's context, such as `OLLAMA_CONTEXT_LENGTH` for Ollama |

## Commands and the sandbox

| You see | Why | What to do |
| --- | --- | --- |
| Full-auto won't start: the sandbox failed | On Linux, bubblewrap is missing or can't create namespaces | Install bubblewrap from your distribution; `openclank doctor` shows the error |
| Full-auto won't start: `this Windows has no MXC sandbox` | The sandbox needs Windows 11 24H2 build 26100.9278, 25H2 build 26200.9278, or later | Update Windows, or use another mode |
| An agent's work wasn't applied | A file it changed no longer matches the commit the agent started from | The message names its checkout and branch: commit there and merge the branch, or copy from its folder |
| Full-auto won't start in your home or `/` | The sandbox would protect nothing there | Start in a project folder |
| `npm install` or `cargo build` fails in full-auto | The sandbox keeps your home read-only, where their caches live | Let the model run it outside the sandbox, which asks |
| Every command asks, even allowed ones | A rules file can't be read | The session names the file and the problem; fix it |

## The screen

| You see | Why | What to do |
| --- | --- | --- |
| Your shell's earlier output is gone after a resize | The conversation is written again at the new width, which clears the screen | Expected; use the [fullscreen view](../sessions/#the-fullscreen-view) to keep it |
| Dragging selects nothing | The fullscreen view captures the mouse | Hold Shift (Option in iTerm2, Fn in Terminal.app) |
| The terminal's search finds nothing | In fullscreen, the conversation isn't in the scrollback | Switch Screen to scrollback in `/config` |
| Stray characters when the mouse moves, after `openclank` was killed | Nothing restored the terminal | Run `reset` |

## MCP servers

| You see | Why | What to do |
| --- | --- | --- |
| `MCP server <name> didn't start` | The command isn't on `PATH`, or it exited | Run the command by hand to see its error, then start a new session |
| `not started here: outside its folders` | The server's `folders` don't include this one | Add the folder, or remove `folders` |
| `MCP tools left out: more than one is named ...` | Two of a server's tools have the same name once converted | Use `enabled_tools` to keep one |

## Reporting a problem

Each session is kept as a file in the data directory, under `sessions/`. Attaching that file, and `openclank doctor`'s output, to an issue shows what happened; keys are never written to it.
