---
title: "A task from plan to pull request"
description: "One task end to end: plan it in read mode, let the model implement it, review and fix the result, then commit and open a pull request."
---

This walkthrough takes one task from a plan to a pull request. Each step is a command you can also use by itself; [Commands](../commands/) lists them all.

Before you start, [set up a model](../quickstart/#2-set-up-a-model) and make sure the project is a Git repository. The last step uses GitHub's `gh` program.

## 1. Plan

Start a session in the project, and describe the task after `/plan`:

```text
/plan Round prices to the nearest cent in the cart total, with a test
```

The session switches to `read`: the model reads, searches and runs read-only commands, and asks you about anything it can't settle from the code. If you set a `planner` [role](../models/#roles), that model does the planning.

It then replies with the plan alone: the steps in order, the files each one changes, and how the result will be checked. You choose:

| Choice | What it does |
| --- | --- |
| Yes, implement it | Returns to your mode and starts the work |
| Yes, clear the context and implement it | Does the same, starting from the plan alone |
| No, keep planning | Stays in `read`; say what to change |

The offer stays on screen while you type, and the line under the choices says what the keys do. With the input empty, Up, Down, Home, End, Enter and Esc answer the offer:

```text
Accept the plan?
❯ Yes, implement it
  Yes, clear the context and implement it
  No, keep planning
↑↓ to move, Enter to pick, Esc to close
```

With text in the input, every key is the input's, and the highlight sits on `No, keep planning`. Enter sends what you typed, and the session is still planning:

```text
Accept the plan?
  Yes, implement it
  Yes, clear the context and implement it
❯ No, keep planning
Enter sends what you typed, Esc closes
────────────────────────────────────────
❯ hold on
```

- **Text in the input never accepts a plan.** To pick a row, clear the text first, with Backspace or Ctrl+C; the arrows and Enter then answer the offer again.
- **Esc closes the offer.** A draft stays in the input, and the session is still planning.
- **The offer comes back after each planning reply,** so a message you send, or closing the offer, doesn't lose it for good.
- **Where Enter wouldn't send,** the line reads `Clear the text to pick, Esc closes`: over a draft of spaces alone, or while you search the history with Ctrl+R. Esc then leaves the search, and the offer stays.
- **A draft that starts with `/`** opens the menu of commands in the offer's place. Deleting the `/` doesn't bring the offer back; the next planning reply does.

Planning is in read mode, so the sandbox is on while you plan, also when you planned from [`auto (no sandbox)`](../permissions/#auto-without-the-sandbox); accepting returns there and turns the sandbox off again, with the line that says so. If the mode to return to is auto and its sandbox can't be used, accepting is refused with the reason, and the session goes on planning. Switching to another mode ends planning; a switch to auto that is refused doesn't.

## 2. Implement

The model now edits files and runs commands as your [mode](../permissions/) allows. In `ask`, the default, each edit and each command that changes something asks first, and shows the change as a diff or the command as it would run.

While it works, or after:

- `/diff` shows what has changed in the working tree.
- `/undo` puts back the files the last turn changed.
- A message you send during a turn is queued, and reaches the model before its next request.

## 3. Test

```text
/test
```

The model finds out how the project's tests run, from `AGENTS.md` first, then the README, the CI configuration and the build files, and runs them. If something fails, it explains each failure's cause and changes nothing unless you ask.

## 4. Review

```text
/review
```

The `reviewer` [agent](../agents/#built-in-agents) reviews the working tree's changes in a session of its own. It sees none of your session, has no edit or write tool, and reports its findings in order of severity, most severe first, each with its file and line. If you set a `reviewer` role, that model reviews, so a different model can check the first one's work.

## 5. Fix

```text
/fix
```

With nothing after it, `/fix` fixes the last review's findings. It makes the smallest change that fixes each one, adds or updates a test where the project has tests, and runs them. To fix something else, name it after `/fix`.

Review and fix again until the review comes back clean.

## 6. Commit

```text
/commit
```

The model reads the recent commits and any conventions in `AGENTS.md`, and writes the message in the repository's own style. It stages only the files that belong to the change, by name, and commits in one command, so OpenClank asks you once. It doesn't push.

## 7. Open a pull request

```text
/pr
```

If you're on the default branch, the model first creates a branch named `openclank/<slug>`. It pushes the branch, reads the commits it adds and the repository's pull request template if there is one, and opens the pull request with `gh`, then gives you its link.

`git push` asks in every mode unless the [push switch](../permissions/#autonomy-switches) or a rule of yours allows it.

## The same loop, unattended

[`openclank exec`](../headless/) runs one step without the interface, for scripts and CI. Nobody can answer a question there, so choose the mode explicitly.
