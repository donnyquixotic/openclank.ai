---
title: "Hooks"
description: "Commands of your own that run before and after tool calls and when a turn ends: format after an edit, refuse a command, or send the model back to work."
---

A hook is a command of yours that OpenClank runs at one of three points in a session. It can format a file after each edit, refuse a command before it runs, or check the work when a turn ends and send the model back if it isn't done. The events, their input and their answers follow Claude Code's and Codex's, so a hook written for either usually works here.

| Event | Runs | A hook can |
| --- | --- | --- |
| `PreToolUse` | Before a command, an edit, a write or an MCP tool call | Refuse the call |
| `PostToolUse` | After one of those calls, with its result | Add to the result the model sees |
| `Stop` | When the session's turn ends | Send the model back to work, or end the turn |

A hook can refuse a call but never allow one: what runs is still decided by your [permissions](../permissions/). A hook that fails, times out or exits with a code other than 0 or 2 changes nothing, and the session goes on.

## Add a hook

Hooks live in your own `config.toml`, never a repository's:

```toml
# ~/.config/openclank/config.toml
[[hooks.PostToolUse]]
matcher = "Edit|Write"

[[hooks.PostToolUse.hooks]]
type = "command"
command = "cargo fmt"
timeout = 30
```

| Key | What it does |
| --- | --- |
| `matcher` | A regular expression for the tools it runs for; every tool when absent. Not used on `Stop` |
| `type` | `command`; a hook of another type is listed by `openclank doctor` and skipped |
| `command` | The command to run, in the shell the model's commands use and in the session's folder |
| `timeout` | Seconds it may run; 600 when absent |

A matcher and a hook's input name the tools as hooks know them: `Bash` for a command, or `PowerShell` on Windows, `Edit`, `Write`, and an MCP tool by its full name, such as `mcp__github__create_issue`. Several hooks for one event run one after another, in the file's order.

## What a hook receives

A hook receives a JSON object on its standard input, with these fields:

| Field | Holds |
| --- | --- |
| `session_id`, `transcript_path`, `cwd`, `hook_event_name` | The session, its [file](../session-records/), its folder and the event |
| `agent_type` | The agent's name, when an [agent](../agents/) made the call |
| `tool_name`, `tool_use_id`, `tool_input` | On `PreToolUse` and `PostToolUse`: the call. An edit's or a write's path is `file_path` |
| `tool_response` | On `PostToolUse`: the result the model got |
| `stop_hook_active`, `last_assistant_message` | On `Stop`: whether a `Stop` hook started this turn, and the model's last reply |

## How a hook answers

- **Exit 2** with a reason on standard error: on `PreToolUse` the call is refused and the model told why; on `PostToolUse` the reason joins the result; on `Stop` the model goes back to work with the reason as its next message.
- **Exit 0** with JSON on standard output: `{"decision": "block", "reason": "..."}` does the same as exit 2. On `PreToolUse`, `hookSpecificOutput.permissionDecision` of `"deny"`, with `permissionDecisionReason`, refuses too. On `PostToolUse`, `hookSpecificOutput.additionalContext` joins the result. On `Stop`, `{"continue": false}` ends the turn, and a [goal](../sessions/#goals) with it.
- **Exit 0** with anything else, or nothing, changes nothing.

Once the model has gone eight turns in a row without calling a tool, a `Stop` hook no longer sends it back.

## Check your hooks

`openclank doctor` lists each hook with its event and matcher. Each run is kept in the session's file as a `hook_ran` record with what it did, and a hook's own lines show in the session as the [output](../sessions/#output) setting allows. A hook that fails shows in every setting, on a line that names the hook first, as in ``hook `cargo fmt` failed: exited 3``, and so does one that refuses a call, as ``hook `<command>` refused it: <reason>``. Your keys are redacted from what a hook says, as from everything else.

## Hooks run as you

A hook runs as your own user, outside the [sandbox](../sandbox/), in every mode, with the call's arguments as input. Write hooks you'd be content to run yourself. A hook gets the arguments of the calls the model makes, which can carry text from the project.
