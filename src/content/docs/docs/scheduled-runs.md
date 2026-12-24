---
title: "Scheduled runs"
description: "Run OpenClank unattended with cron, a systemd timer or Task Scheduler: modes, API keys, exit codes and cost."
---

[`openclank exec`](../headless/) runs one prompt without the interface, so cron, a systemd timer or Task Scheduler can run OpenClank unattended: a nightly dependency check, a morning summary of what changed, a weekly sweep of TODO comments.

## One run

```sh
cd ~/src/myproject && openclank exec "Summarize yesterday's commits for the changelog."
```

The prompt is the argument, and piped input is attached to it:

```sh
git log --since=yesterday | openclank exec "Summarize these commits."
```

Standard input that isn't a terminal is read to its end before the run starts, so a job runner that leaves it open keeps the run waiting; add `< /dev/null` there, as [Input](../headless/#input) shows.

The answer goes to standard output, and errors go to standard error. Four options matter most to a job:

| Option | What it does |
| --- | --- |
| `--json` | Prints every record as a JSON line, for when another program reads the output |
| `--continue` | Continues this folder's most recently used session, so a daily job can keep one session going |
| `--model <endpoint/model>` | Picks the model for this run, overriding the configured one |
| `--max-budget-usd <USD>` | Stops the run once it has spent this many dollars; see [A spending limit](../headless/#a-spending-limit) |

With a [fallback model](../models/#a-fallback-model) set, a run whose model is refused, kept limited or can't be reached carries on once on the fallback. Standard error says so in one line, and `--max-budget-usd` still caps the run. After a refusal or an endpoint that can't be reached, the session stays on the fallback, so a job that keeps one session going with `--continue` runs there from then on; `--model` on the command line names your model again.

[Headless mode](../headless/) has the rest.

## Nobody is there to answer

Anything that would ask is refused; the model is told, and the run goes on. Choose how much the job may do with `--mode`. Without it, the run starts in your saved `mode`, [`auto-no-sandbox`](../permissions/#saved-as-your-default) included, so name the mode in every job:

| Mode | What runs without asking |
| --- | --- |
| `read` | Reading and searching only |
| `ask`, the default | Read-only commands and what your [rules](../permissions/#rules) allow; everything else is refused |
| `allow` | Edits in the project too |
| `auto` | Commands too, in the [sandbox](../sandbox/) |

Start with `read`, or with `ask` and an allow rule for the commands the job needs, such as `cargo test`. Give a job `auto` only in a copy of the repository that you can delete.

## Exit codes

A run exits 0 when it completes, even if a call was refused along the way; 1 when it fails or is stopped at its spending limit; 2 when the command line can't be read; 130 when it's cancelled; and 143 when SIGTERM stops it, on Linux and macOS. [Exit codes](../headless/#exit-codes) in Headless mode has the table, with each case.

To fail a job when a call was refused, look for one in its `--json` output, as [In CI](../headless/#in-ci) does. To limit a run's time on Linux, run it as `timeout 30m openclank exec "<prompt>"`; `timeout` then exits 124, or `exec`'s own 143 with `--preserve-status`.

## API keys in a job

A job runs outside your desktop session, so on Linux the keychain may not be reachable. Instead, name an environment variable for the API key on the endpoint's `key` line in your configuration, and set that variable in the job. Change only that line:

```toml
[endpoints.openrouter]
# The section's other lines stay as setup wrote them.
key = { env = "OPENROUTER_API_KEY" }
```

OpenClank leaves the variable out of the environment of every command the model runs, as it always does with keys. `key = "file"` works too, with no variable: OpenClank reads the key from a file only you can read, beside your configuration. [Endpoints](../models/#endpoints) describes all three: the keychain, a variable and the file.

## cron

```text
# Every weekday at 7:00, in the project, with the summary saved to a file.
0 7 * * 1-5  cd "$HOME/src/myproject" && "$HOME/.local/bin/openclank" exec --mode read "Summarize yesterday's commits." > "$HOME/summaries/$(date +\%F).md" 2>> "$HOME/summaries/errors.log"
```

- cron runs with a short `PATH`, so name `openclank` by its full path; `command -v openclank` prints it.
- A `%` in a crontab line must be written `\%`.
- Keep the key out of the crontab. Use `key = "file"`, or have the line read the variable from a file only you can read.

## A systemd timer

`~/.config/systemd/user/openclank-summary.service`:

```ini
[Unit]
Description=OpenClank's morning summary

[Service]
Type=oneshot
WorkingDirectory=%h/src/myproject
EnvironmentFile=%h/.config/openclank/job.env
ExecStart=%h/.local/bin/openclank exec --mode read "Summarize yesterday's commits."
StandardOutput=append:%h/summaries/summary.md
TimeoutStartSec=15min
```

`~/.config/systemd/user/openclank-summary.timer`:

```ini
[Unit]
Description=OpenClank's morning summary, on weekdays

[Timer]
OnCalendar=Mon..Fri 07:00
Persistent=true

[Install]
WantedBy=timers.target
```

Then turn it on:

```sh
systemctl --user enable --now openclank-summary.timer
```

`job.env` holds the line `OPENROUTER_API_KEY=<your key>`; make it readable only by you (`chmod 600`). `TimeoutStartSec` ends a run that hangs, and that run exits with 143. A user timer runs only while you're signed in unless you turn on lingering with `loginctl enable-linger`.

## Windows

:::note[To be confirmed before release]
The Task Scheduler recipe hasn't been run end to end yet.
:::

Task Scheduler runs `openclank.exe exec "<prompt>"` the same way. Set "Start in" to the project folder, and keep the key in the variable your configuration names or in the key file. Exit codes are the same, except that there is no 143.

## What it costs

Every run spends tokens. With `--json`, each turn's [`turn_finished` record](../session-records/#turns-and-requests) carries its tokens and its cost in dollars, where the model's price is known. OpenClank keeps the session, so `/resume` in the project shows what the job did and `/cost` what it spent. [Costs](../costs/) has ways to keep it down, and [subscription coding plans](../models/#subscription-coding-plans) says which plans allow unattended runs.
