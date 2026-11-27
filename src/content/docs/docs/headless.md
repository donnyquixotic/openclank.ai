---
title: "Headless mode"
description: "Run one task with openclank exec, for scripts and CI: input, options, output and exit codes."
---

`openclank exec` runs one task without the interface, for scripts and CI. Other tools call this headless or non-interactive mode.

```sh
openclank exec "Run the tests and fix the first failure."
```

It starts a new session in the current folder, or continues the newest one with `--continue`, and ends when the turn does.

## Input

The prompt is the argument. Piped input is read to its end and attached to it, or is the prompt when there's no argument:

```sh
git diff | openclank exec "Review this change."
cat task.md | openclank exec
```

## Options

| Option | What it does |
| --- | --- |
| `--continue` | Continues the newest session of this folder |
| `--model <endpoint/model>` | The model, over `OPENCLANK_MODEL` and the configured model |
| `--mode <mode>` | The [mode](../permissions/), over the configured `mode` |
| `--json` | Prints every record as a JSON line, exactly as the session file holds it |
| `--stream` | With `--json`, also prints text, reasoning and spending as they stream |
| `--no-sandbox` | Runs full-auto's commands as you, without the [sandbox](../sandbox/) |

Nobody can answer a question here, so anything that would ask is refused instead, and the run goes on with the model told so. In `ask`, the default, that means edits and commands other than read-only ones are refused; use `auto-edit` to allow edits, and `full-auto` to run commands in the sandbox.

## What it prints

Without `--json`, the answer streams to standard output as text. Standard error shows errors and what your [output](../sessions/#output) setting shows of the rest, such as each command and edit. On a terminal, control characters in the output are shown as placeholders.

With `--json`, each line is one record of the session, beginning with its header, so a script can follow every call and its outcome.

## Exit codes

| Code | Means |
| --- | --- |
| 0 | The turn completed |
| 1 | A failure, or a turn that ended in an error or was interrupted |
| 130 | The turn was cancelled, as by Ctrl-C |
| 143 | SIGTERM stopped the run, as a timer's timeout sends (Linux and macOS) |

## In CI

Give the job a key through the variable your endpoint reads, and choose the mode explicitly:

```sh
openclank exec --mode auto-edit "Update the changelog for this release."
```

A session file is written for each run in OpenClank's data directory, which a CI job can keep as an artifact. Your [hooks](../hooks/) run here as in a session.

## On a schedule

[Scheduled runs](../scheduled-runs/) has recipes for cron, a systemd timer and Task Scheduler, and what a job needs for its key.
