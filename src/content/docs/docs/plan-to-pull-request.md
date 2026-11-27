---
title: "A task from plan to pull request"
description: "One task end to end: plan it read-only, let OpenClank implement it, review and fix the result, then commit and open a pull request."
---

This walkthrough takes one task through the whole loop. Each step is a command you can also use by itself; see [Commands](../commands/) for all of them.

It assumes you have [set up a model](../quickstart/) and that the project is a Git repository. The last step uses GitHub's `gh` program.

<figure class="recording" data-pending>
  <figcaption>One task, from /plan to /pr.</figcaption>
</figure>

## 1. Plan

Start a session in the project, and describe the task after `/plan`:

```text
/plan Round prices to the nearest cent in the cart total, with a test
```

The session switches to read-only: the model reads, searches and runs commands that only look, and asks you about anything it can't settle from the code. If you set a `planner` [role](../models/#roles), that model does the planning.

It then replies with the plan alone: the steps in order, the files each one changes, and how the result will be checked. You choose:

| Choice | Does |
| --- | --- |
| Yes, implement it | Returns to your mode and starts the work |
| Yes, clear the context and implement it | The same, starting from the plan alone |
| No, keep planning | Stays read-only; say what to change |

## 2. Implement

The model now edits files and runs commands as your [mode](../permissions/) allows. In `ask`, the default, each edit and each command that changes something asks first, and shows the change as a diff or the command as it would run.

While it works, or after:

- `/diff` shows what has changed in the working tree.
- `/undo` puts back the files the last turn changed.
- A message you send during a turn is queued, and reaches the model at the next turn boundary.

## 3. Test

```text
/test
```

The model finds how the project's tests run, from `AGENTS.md` first, then the README, the CI configuration and the build files, and runs them. If something fails it explains each failure's cause, and changes nothing unless you ask.

## 4. Review

```text
/review
```

The reviewer [agent](../agents/#built-in-agents) reviews the working tree's changes in a session of its own. It sees none of your conversation, has no edit or write tool, and reports its findings most severe first, each with its file and line. If you set a `reviewer` role, that model reviews, so a different model can check the first one's work.

## 5. Fix

```text
/fix
```

With nothing after it, `/fix` fixes the last review's findings. It makes the smallest change that fixes each one, adds or updates a test where the project has tests, and runs them. Name something after `/fix` to fix that instead.

Review and fix again until the review comes back clean.

## 6. Commit

```text
/commit
```

The model reads the recent commits and any conventions in `AGENTS.md`, writes the message in the repository's own style, stages only the files that belong to the change, by name, and commits in one command, so you're asked once. It doesn't push.

## 7. Open a pull request

```text
/pr
```

If you're on the default branch, the model first creates a branch named `openclank/<slug>`. It pushes the branch, reads the commits it adds and the repository's pull request template if there is one, and opens the pull request with `gh`, then gives you its link.

`git push` asks in every mode unless the [push switch](../permissions/#autonomy-switches) or a rule of yours allows it.

## The same loop, unattended

[`openclank exec`](../headless/) runs one step without the interface, for scripts and CI. Nobody can answer a question there, so choose the mode explicitly.
