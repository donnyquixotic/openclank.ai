---
title: "Headless mode"
description: "Run one task with openclank exec, for scripts and CI: input, options, output and exit codes."
---

`openclank exec` runs one task without the interface, for scripts and CI. Other tools call this headless or non-interactive mode.

```sh
openclank exec "Run the tests and fix the first failure."
```

It starts a new session in the current folder, or continues the one of this folder used last with `--continue`, and ends when the turn does, or, for a [goal](#input), when the goal ends. If that session is [open in a terminal](../sessions/#a-session-open-in-another-terminal), the run never takes it over: it works in a copy, and standard error says so.

## Input

The prompt is the argument. Piped input is read to its end and attached to it, or is the prompt when there's no argument:

```sh
git diff | openclank exec "Review this change."
cat task.md | openclank exec
```

A prompt that starts with `/goal ` runs a [goal](../sessions/#goals): turn after turn until the judge says its condition is met.

```sh
openclank exec --mode auto "/goal all tests pass"
```

It exits 0 when the goal is met. Otherwise it exits 1, and standard error says why, as in "openclank: the goal wasn't met: no tool was called in 8 turns; say what to do next", or, at a [spending limit](#a-spending-limit), with the line that stops it there. Nobody can approve a call here, so a goal judged not met after a turn in which a call needed an approval ends at once, with "a call needed an approval, which exec can't ask for; fix it, then run /goal again"; choose a mode that lets the work run.

## Options

| Option | What it does |
| --- | --- |
| `--continue` | Continues the session of this folder used last |
| `--model <endpoint/model>` | The model, over `OPENCLANK_MODEL` and the configured model |
| `--mode <mode>` | The [mode](../permissions/), over the configured `mode` |
| `--json` | Prints every record as a JSON line, exactly as the session file holds it |
| `--stream` | With `--json`, also prints text, reasoning and spending as they stream |
| `--no-sandbox` | Runs auto's commands as you, without the [sandbox](../sandbox/) |
| `--max-budget-usd <USD>` | Sends no further request once the run has spent this many dollars; see [A spending limit](#a-spending-limit) |

Nobody can answer a question here, so anything that would ask is refused instead, and the run goes on with the model told so. In `ask`, the default, read-only commands and the commands your allow rules cover run, and edits and every other command are refused; use `allow` to allow edits, and `auto` to run commands in the sandbox.

[Agents](../agents/) the model starts work as they do in the terminal: in the background, in this folder, beside each other. The run waits for them before it ends, so their work is in the folder when it does.

## What it prints

Without `--json`, the answer streams to standard output as text. Standard error shows errors and what your [output](../sessions/#output) setting shows of the rest, such as each command and edit. On a terminal, control characters in the output are shown as placeholders.

With `--json`, each line is one record of the session, beginning with its header, so a script can follow every call and its outcome.

## A spending limit

```sh
openclank exec --mode auto --max-budget-usd 5.00 "/goal all tests pass"
```

The limit counts everything the run spends: its agents, the goal's judge, compaction and retries included. Each run starts from zero, `--continue` too. Once it's reached, no further request is sent, agents still running are stopped, and files already changed stay. Standard error then says:

```text
openclank: stopped at the $5.00 limit; to go on: openclank exec --continue --max-budget-usd 5.00 "<what to do next>"
```

Replies already on their way can take the run past the limit, by up to one reply each from the main model and every running agent, so it's an estimate, not a billing guarantee. A model with no price isn't counted, and standard error says so the first time a run uses one, as in "openclank: acme/model has no price, so the $5.00 limit can't count it; add one under [[models]]"; [give it a price](../models/#the-catalog) for the limit to hold it. A local model costs nothing. With `--json`, the stop is an `error` record of class `budget`, while the no-price line still goes to standard error.

## Exit codes

| Code | Means |
| --- | --- |
| 0 | The turn completed, or the goal was met, even if that last reply passed the [spending limit](#a-spending-limit) |
| 1 | A failure, a turn that ended in an error or was interrupted, a run stopped at its spending limit, or a goal that ended any other way than met |
| 130 | The turn was cancelled, as by Ctrl+C |
| 143 | SIGTERM stopped the run, as a timer's timeout sends (Linux and macOS) |

A stop also reaches MCP servers that are still starting. SIGHUP is left alone, so a run started under `nohup` goes on after its terminal closes.

## In CI

Give the job a key through the variable your endpoint reads, and choose the mode explicitly. A run that completes exits 0 even if a call was refused along the way, so to fail the job then, print the records with `--json` and look for a refused call. Run the project's own tests as a step of their own, rather than take the run's word for them. In GitHub Actions:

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

A session file is written for each run in OpenClank's data directory, which a CI job can keep as an artifact. Your [hooks](../hooks/) run here as in a session.

## On a schedule

[Scheduled runs](../scheduled-runs/) has recipes for cron, a systemd timer and Task Scheduler, and what a job needs for its key.
