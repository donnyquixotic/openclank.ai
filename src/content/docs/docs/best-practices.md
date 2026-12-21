---
title: "Best practices"
description: "Habits that make sessions cheaper, safer and more likely to produce the change you want."
---

None of this is required. These are the habits that pay off most.

## Say what done looks like

Name the outcome and how to check it: "Round prices to the nearest cent in the cart total, with a test" works better than "fix the cart". The model can then run the check itself.

## Plan before a large change

[`/plan <task>`](../commands/#session) explores in `read` mode and proposes the steps, the files each one changes, and how the result will be checked. Reading a plan costs far less than undoing a wrong change.

## Give the project an AGENTS.md

Build and test commands, layout and conventions belong in [`AGENTS.md`](../instructions-and-skills/#agentsmd), so that you don't repeat them in every session. `/init` drafts one for you to review.

## Start in ask, then loosen

`ask`, the default, shows every edit as a diff, and every command before it runs, except built-in read-only commands and those your rules allow. When a command keeps coming up, "don't ask again" saves an allow [rule](../permissions/#rules) for that project. Move to `allow` or [auto mode](../auto/) once the rules fit how you work.

## Keep tasks small

One change per session keeps the context short, the cost down and the diff reviewable. Start a new session for the next task; `openclank --continue` continues this one.

## Review in a fresh session

[`/review`](../commands/#built-in-skills) runs the `reviewer` agent, which sees the changes and none of the session that produced them. Review and fix until it comes back clean, then commit.

## Commit before you delegate

[Agents](../agents/) that change files work in your folder, beside each other. Give the agents tasks that don't touch the same files, and commit first: `/undo` takes back an agent's changes only to files the turn itself changed, and Git restores the rest.

## Watch the cost

The status line shows what the session has spent and how full the context is. [`/compact`](../commands/#session) frees context when a session has run long, and [roles](../models/#roles) send side work to cheaper models. [Costs](../costs/) has the detail.

## Treat auto mode as unattended

Auto mode edits files and runs commands without stopping to ask, so set it up as work that nobody is watching. [Before you leave it running](../auto/#before-you-leave-it-running) on the Auto mode page is the checklist: a project's folder on a branch with the work committed, the sandbox on and its network off, allow rules for the commands that would ask, a way to watch the cost, and a goal if it should work until a check passes.

## Check what was interrupted

A continued session shows anything that was interrupted when it ended, and never runs it again by itself. Check it, then ask again if you still need it.
