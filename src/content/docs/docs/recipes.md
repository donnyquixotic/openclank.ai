---
title: "Recipes"
description: "Short tasks that work, each with the request or the command to copy."
---

Each recipe is a request or a command you can copy. Replace the task with your own.

## Understand a project

Ask in plain words. Reading and searching never ask:

```text
What does this project do, and where does a request enter it?
```

To give every later session the same footing, have the model draft the project's instructions for you to review:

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

The reviewer [agent](../agents/) sees none of your conversation, only the changes. `/fix` with nothing after it fixes the last review's findings.

## Open a pull request

```text
/pr
```

It pushes the branch and opens the pull request. On the default branch it first creates a branch named `openclank/<slug>`. [A task from plan to pull request](../plan-to-pull-request/) walks through the whole loop.

## Hand over a whole task

```sh
openclank exec --mode full-auto "Run the tests and fix the first failure."
```

Commands run inside the [sandbox](../sandbox/). See [Full-auto](../full-auto/) for what still asks, which a headless run refuses instead.

## Split a task among agents

Commit first, since each agent starts from the last commit. Then say how to split the work:

```text
/permissions full-auto
Add rate limiting to the three API services. Give each service to a worker agent, then review what they did.
```

The agents run at the same time, each in a checkout of its own. Ctrl+T opens `/tasks`, where Enter opens an agent's thread, `a` applies its work to your folder and `d` discards it. [Agents](../agents/) has the rest.

## Compare two models on one task

:::note[To be confirmed before release]
This recipe has been run with one local model under two endpoint names, not yet with two different models.
:::

Make an agent for each model, in `.openclank/agents/`. With no `tools` line, each gets every tool but `delegate`, so both can edit:

```markdown
---
name: try-a
description: Does the task it is given.
model: anthropic/claude-sonnet-5-5
---

Do the task you are given, and report what you changed.
```

`try-b.md` is the same, with `name: try-b` and another `model`, such as `openai/gpt-6.1-sol`. Commit, then ask:

```text
Give try-a and try-b the same task, word for word: add input validation to the signup form.
```

In a Git repository with a commit, each works in a checkout of its own. [Read each one's work](../agents/#bringing-the-work-back) with Git, then in `/tasks` apply the one you prefer with `a` and discard the other with `d`; `/undo` takes an applied one back. You pay for both models' work, and a model outside the catalog shows "price unknown" instead of a cost.

## Keep going until the tests pass

```text
/permissions auto-edit
/goal cargo test passes with no failures
```

After each turn a judge checks the condition, and the session carries on until it's met. Commands still ask in `auto-edit`; add an allow rule for the test command, or use full-auto, so the goal doesn't wait on you. [Goals](../sessions/#goals) says when one pauses.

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

`/diff` shows the working tree's changes. `/undo` puts back the files the last turn changed; again for the turn before.

## Pick up where you left off

```sh
openclank --continue
```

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
