---
title: "Headless mode"
description: "Run one task with openclank exec, for scripts and CI: input, options, output and exit codes."
---

`openclank exec` runs one task without the interface, for scripts and CI. Other tools call this headless or non-interactive mode.

```sh
openclank exec "Run the tests and fix the first failure."
```

It starts a new session in the current folder or, with `--continue`, continues this folder's most recently used session, on the model and at the effort that session [last ran at](../sessions/#continuing-a-session) unless `--model` names another. It ends when the turn does, or, for a [goal](#input), when the goal ends. If that session is [open in a terminal](../sessions/#a-session-open-in-another-terminal), the run never takes it over: it works in a copy, and standard error says so.

## Input

The prompt is the argument. Piped input is read to its end and attached to the prompt; with no argument, the piped input is the prompt:

```sh
git diff | openclank exec "Review this change."
cat task.md | openclank exec
```

Standard input that isn't a terminal is read to its end even when there's an argument. Where a job runner leaves it open and sends nothing, the run waits, and after three seconds standard error says:

```text
openclank: reading the task from standard input until it ends
```

Start such a run with `< /dev/null`:

```sh
openclank exec "Run the tests and fix the first failure." < /dev/null
```

A prompt that starts with `/goal` and a space runs a [goal](../sessions/#goals): turn after turn until the judge says its condition is met.

```sh
openclank exec --mode auto "/goal all tests pass"
```

The run exits 0 when the goal is met. Otherwise it exits 1, and standard error says why, as in "openclank: the goal wasn't met: no tool was called in 8 turns; say what to do next". A run stopped at a [spending limit](#a-spending-limit) exits 1 with that limit's line instead.

Nobody can approve a call here. If the judge says the goal isn't met after a turn in which a call needed an approval, the goal ends at once, with "a call needed an approval, which exec can't ask for; fix it, then run /goal again". Choose a mode that lets the work run.

A prompt that starts with a [skill](../instructions-and-skills/#skills)'s `/name` runs that skill, as `openclank exec "/test"` does.

Nothing else in a prompt is read the way a session's input is: `@path` and an image's path attach nothing, a leading `!` runs no command, and any other command, such as `/help` or `/compact`, goes to the model as text. To give the model a file, pipe it in, or name it for the model to read.

## Options

| Option | What it does |
| --- | --- |
| `--continue` | Continues this folder's most recently used session |
| `--model <endpoint/model>` | The model; overrides `OPENCLANK_MODEL` and the configured model |
| `--mode <mode>` | The [mode](../permissions/); overrides the configured `mode` |
| `--json` | Prints every record as a JSON line, exactly as the session file holds it |
| `--stream` | With `--json`, also prints text, reasoning and spending as they stream |
| `--no-sandbox` | In auto mode, runs commands as you, without the [sandbox](../sandbox/); in another mode, changes nothing |
| `--max-budget-usd <USD>` | Sends no further request once the run has spent this many dollars; see [A spending limit](#a-spending-limit) |

Nobody can answer a question here, so anything that would ask is refused instead; the model is told, and the run goes on. In `ask`, the default, read-only commands and the commands your allow rules cover run, and edits and every other command are refused; use `allow` to allow edits, and `auto` to run commands in the sandbox.

Without `--mode`, a run starts in the `mode` your configuration saves, as a session does. That holds for `mode = "auto-no-sandbox"` too, with no exception for headless runs: the run is then in [auto without the sandbox](../permissions/#auto-without-the-sandbox), and its commands run as you, without asking. Such a run, like one started with `--mode auto --no-sandbox`, writes one line to standard error once the session has started, with `--json` too:

```text
The sandbox is off: commands run as you, without asking.
```

The JSON lines are the same either way. In a script that must not depend on the configuration of whoever runs it, pass `--mode`: it wins over the saved mode, and `--mode auto` always means the sandbox.

[Agents](../agents/) the model starts work as they do in an interactive session: in the background, in this folder, beside each other. The run waits for them before it ends, so their work is in the folder when it does.

## What it prints

Without `--json`, the answer streams to standard output as text. Standard error shows errors and, depending on your [output](../sessions/#output) setting, the rest, such as each command and edit. In `minimal`, a command started in the background is one line there, as in `$ sleep 2; echo fin (background)`. In `verbose`, each request's line gives exact counts, as in `request: 1200 input, 300 output, 0 read from cache, 0 written to cache tokens, $0.30`; the session's interface rounds them. On a terminal, control characters in the output are shown as placeholders.

A request the endpoint refused, or was still limiting at the last try, prints its error alone: the `/model switches to another model.` line a session shows under it isn't printed here. [Troubleshooting](../troubleshooting/#keys-and-endpoints) has the tries and the waits.

While a failed request waits to be sent again, standard error says why, for how long and which try comes next, under the error:

```text
openclank: the endpoint answered 429: <what the endpoint said>
openclank: busy (429) · trying again in 1s · attempt 2 of 3
openclank: busy (429) · trying again in 2s · attempt 3 of 3
```

The line starts with the cause, as the session's [waiting line](../troubleshooting/#keys-and-endpoints) does: `busy (429)`, `timed out (408)`, `error (503)`, `couldn't connect`, or how the connection failed, such as `no response in time`. Here it doesn't add `check your network`. A request that isn't sent again prints no such line. With `--json` nothing is printed for the wait, and `--stream` has its `retrying` line.

With `--json`, each line is one record of the session, beginning with its header, so a script can follow every call and its outcome.

When a turn moves to your [fallback model](../models/#a-fallback-model), standard error says so under the error, and the answer on standard output is the fallback's. After a busy endpoint's third try, the rest of the turn moves:

```text
openclank: the endpoint answered 429: <what the endpoint said>
openclank: busy (429) · trying again in 1s · attempt 2 of 3
openclank: busy (429) · trying again in 2s · attempt 3 of 3
openclank: Retrying on <endpoint>/<model>, your fallback model, for this turn.
```

After a refusal, an endpoint that can't be reached, a wait of more than 30 seconds asked, or an answer with `x-should-retry: false`, the session moves, and a later run with `--continue` starts on the fallback:

```text
openclank: the endpoint answered 402: <what the endpoint said>
openclank: Switched to <endpoint>/<model>, your fallback model.
```

The run exits 0 if the fallback completes the turn, and 1 if it fails too, with its error under the line. With `--json` nothing is printed on standard error for it: the line is an `error` record of class `fallback`, after the `request_outcome` that failed and before the `request_started` that names the fallback. When the session moved, a `model` record that names the fallback follows the `error` record; a turn that moved alone has none. `--stream` adds no line of its own for it. An agent's move is in its records, and isn't printed without `--json`.

With `--stream`, lines that aren't records come between them. Each has a `type` and its `session`, and no `seq` or `at`, which tells it from a record:

| `type` | Fields | What it is |
| --- | --- | --- |
| `text_delta` | `op`, `attempt`, `text` | A piece of the reply's text as it arrives; `op` and `attempt` are those of its `request_started` record |
| `reasoning_delta` | `op`, `attempt`, `text` | A piece of the reasoning summary as it arrives |
| `meter` | `cost_usd`: `usd` and `unpriced`, as in a [`turn_finished` record](../session-records/#turns-and-requests) | The session's spending so far |
| `context` | `tokens`, `window` | How full the model's context window is: the tokens the last completed request held, and the window's size |
| `change` | `op`, `display` | What an edit or a command that runs without asking is about to do; `op` is the call's |
| `command_output` | `op`, `text` | What a background command has printed since the last such line; `op` is the call's |
| `retrying` | `delay_ms` | A failed request is tried again after this many milliseconds |
| `found` | `notes`, a list of lines | What the start of a turn found of the [skills and agents](../instructions-and-skills/#changes-during-a-session): each one added, changed or dropped, each file newly left out, and each tool name newly dropped from an agent |

For example:

```json
{"type":"text_delta","session":"01a29700-bb73-7559-8a24-80b9fb5d04da","op":5,"attempt":1,"text":"hello there"}
{"type":"meter","session":"01a29700-bb73-7559-8a24-80b9fb5d04da","cost_usd":{"usd":"0","unpriced":false}}
{"type":"context","session":"01a29700-bb73-7559-8a24-80b9fb5d04da","tokens":664,"window":1000000}
```

## A spending limit

```sh
openclank exec --mode auto --max-budget-usd 5.00 "/goal all tests pass"
```

The limit counts everything the run spends: its agents, the goal's judge, compaction and retries included. Each run starts from zero, including a run with `--continue`. Once it's reached, no further request is sent, agents still running are stopped, and files already changed stay. Standard error then says:

```text
openclank: stopped at the $5.00 limit; to go on: openclank exec --continue --max-budget-usd 5.00 "<what to do next>"
```

Replies already on their way can take the run past the limit, by up to one reply each from the main model and every running agent, so it's an estimate, not a billing guarantee.

A model with no price isn't counted, and standard error says so the first time a run uses one, as in "openclank: acme/model has no price, so the $5.00 limit can't count it; add one under [[models]]"; [give it a price](../models/#the-catalog) so that the limit counts it. A local model costs nothing.

With `--json`, the stop is an `error` record of class `budget`, while the no-price line still goes to standard error.

A turn that moves to your [fallback model](../models/#a-fallback-model) is under the same limit: what the fallback spends is counted, and nothing moves once the limit is reached.

## Exit codes

| Code | Means |
| --- | --- |
| 0 | The turn completed, or the goal was met, even if a call was refused along the way, or the last reply took the run past the [spending limit](#a-spending-limit) |
| 1 | The run failed, as with no prompt, no model or a provider error; a turn ended in an error or was interrupted; the run stopped at its spending limit; or a goal ended any other way than met |
| 2 | The command line couldn't be read, such as an unknown option, `--stream` without `--json`, or a limit that isn't above zero; standard error says which, and nothing runs |
| 130 | The turn was cancelled, as by Ctrl+C, or Ctrl+Break on Windows |
| 143 | SIGTERM stopped the run, as a timer's timeout sends (Linux and macOS) |

A stop also reaches MCP servers that are still starting. SIGHUP is left alone, so a run started under `nohup` goes on after its terminal closes.

## In CI

Give the job an API key through the variable your endpoint reads, and choose the mode explicitly. A run that completes exits 0 even if a call was refused along the way. To fail the job in that case, print the records with `--json` and look for a refused call: a `tool_outcome` record whose `status` is `denied`. Run the project's own tests as a step of their own, instead of taking the run's word for them. In GitHub Actions:

```yaml
- name: Update the changelog
  run: |
    openclank exec --mode allow --json "Update the changelog for this release." > run.jsonl
    if jq -se 'any(.[]; .type == "tool_outcome" and .status == "denied")' run.jsonl > /dev/null; then
      echo "A call was refused." >&2
      exit 1
    fi
- name: Test
  run: cargo test
```

The output has the records of any agents the run starts too, so a refused call of theirs also fails the job.

A session file is written for each run in OpenClank's data folder, which a CI job can keep as an artifact. Your [hooks](../hooks/) run here as in an interactive session.

## On a schedule

[Scheduled runs](../scheduled-runs/) has recipes for cron, a systemd timer and Task Scheduler, and what a job needs for its API key.
