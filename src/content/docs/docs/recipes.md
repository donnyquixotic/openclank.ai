---
title: "Recipes"
description: "Short tasks that work, each with the request or the command to copy."
---

Each recipe is a request or a command you can copy. Replace the task with your own.

## Understand a project

Ask in plain language. The model reads and searches without asking:

```text
What does this project do, and where does a request enter it?
```

To give every later session the same starting knowledge, have the model draft the project's instructions for you to review:

```text
/init
```

## Fix a failing test

```text
/test
/fix the rounding error in cart totals
```

`/test` finds how the project's tests run, runs them and explains each failure. `/fix` fixes what you name.

## Review before you commit

```text
/review
/fix
/commit
```

The `reviewer` [agent](../agents/) sees none of your session, only the changes. `/fix` with nothing after it fixes the last review's findings.

## Open a pull request

```text
/pr
```

It pushes the branch and opens the pull request. On the default branch it first creates a branch named `openclank/<slug>`. [A task from plan to pull request](../plan-to-pull-request/) walks through the whole loop.

## Hand over a whole task

```sh
openclank exec --mode auto "Run the tests and fix the first failure."
```

Commands run inside the [sandbox](../sandbox/). [Auto mode](../auto/) lists what still asks; a headless run refuses those calls instead.

## Split a task among agents

Commit first, so that Git can restore what `/undo` doesn't: the agents work in your folder, beside each other. Then say how to split the work:

```text
/permissions auto
Add rate limiting to the three API services. Give each service to a worker agent, then review what they did.
```

The agents run at the same time, in your folder, each on its own service's files. Ctrl+T opens `/tasks`, where Enter opens an agent's thread and `x` stops one. [Agents](../agents/) has the rest.

## Compare two models on one task

Run the same task with each model in a folder of its own, then compare the two results with Git.

From your repository, with the work committed, make two folders on branches of their own. `git worktree add` makes each from your last commit; two clones of the repository work as well:

```sh
git worktree add ../try-a
git worktree add ../try-b
```

A folder made this way has none of your ignored files, such as `.env` or installed dependencies; copy in what the build needs. Then run the task in each, word for word, with a different `--model`:

```sh
(cd ../try-a && openclank exec --mode allow --model anthropic/claude-sonnet-5-5 "Add input validation to the signup form.")
(cd ../try-b && openclank exec --mode allow --model openai/gpt-6.1-sol "Add input validation to the signup form.")
```

`allow` lets each run edit files and, on Linux and macOS, run simple file commands such as `mkdir` and `cp`. Other commands are refused unless they're read-only or your rules allow them; use `auto` for runs that should build and test. Commit each result, then compare the two branches from your repository:

```sh
git -C ../try-a add -A && git -C ../try-a commit -m "try-a"
git -C ../try-b add -A && git -C ../try-b commit -m "try-b"
git diff try-a try-b
```

Merge the one you prefer with `git merge try-a`, then remove the folders with `git worktree remove ../try-a` and `git worktree remove ../try-b`. You pay for both runs.

## Keep going until the tests pass

```text
/permissions allow
/goal cargo test passes with no failures
```

After each turn a judge checks the condition, and the session carries on until it's met. Most commands still ask in `allow`; add an allow rule for the test command, or use `auto`, so the goal doesn't wait on you. [Goals](../sessions/#goals) says when one pauses.

## Format after every edit

```toml
# ~/.config/openclank/config.toml
[[hooks.PostToolUse]]
matcher = "Edit|Write"

[[hooks.PostToolUse.hooks]]
type = "command"
command = "cargo fmt"
```

[Hooks](../hooks/) has the other events, and how a hook refuses a command.

## Review a change in CI

```sh
git diff origin/main | openclank exec "Review this change."
```

[Headless mode](../headless/) has the options, the JSON output and the exit codes.

## Take back a turn

```text
/diff
/undo
```

`/diff` shows the working tree's changes. `/undo` puts back the files the last turn changed; run it again for the turn before.

## Continue where you left off

```sh
openclank --continue
```

This continues the session you used last in the folder. [Continuing a session](../sessions/#continuing-a-session) has the other ways.

## Use a cheaper model for the side work

```toml
# ~/.config/openclank/config.toml
[roles]
agents = "local/qwen3-coder"
```

[Roles](../models/#roles) send planning, reviewing and other agents' work to models of their own.

## Try it without an account

```sh
openclank exec --model echo/echo "Hello."
```

The built-in echo model repeats what you send and costs nothing.
