---
title: "Commands"
description: "Every slash command, and the !command and @path syntax."
---

Type a command at the start of the input. `/help` lists them all in the session.

## Session

| Command | What it does |
| --- | --- |
| `/help` | Lists the commands and keys |
| `/model [name]` | Opens a list of the models you can switch to, or switches to the one named; Tab completes the name |
| `/models` | Lists the models you can switch to, with their prices and context |
| `/permissions [mode]` | Shows the mode and every rule in force, or switches the mode |
| `/config` | Opens your settings, which change and save as you pick them; also lists the files they come from |
| `/resume [number]` | Lists this folder's other sessions and opens the one you pick |
| `/cost` | What this session has spent |
| `/compact` | Summarizes the earlier turns to free context |
| `/tasks` | Lists what needs you, the [agents](../agents/#following-the-work-tasks) and commands in the background, and the todo list; Ctrl+T opens it too |

## Changes

| Command | What it does |
| --- | --- |
| `/diff` | Shows the working tree's changes, untracked files included |
| `/undo` | Puts back the files the last turn changed; again for the turn before. A command's or an agent's changes stay, except to a file the turn's own edits changed. If a file has changed since the turn, it asks first. Applying an agent's work is a turn of its own, which `/undo` takes back |

## Work

| Command | What it does |
| --- | --- |
| `/plan <task>` | Explores read-only and proposes a plan; accepting it returns to your mode and starts the work |
| `/init [text]` | Has the model draft an `AGENTS.md` for the project |
| `/commit [text]` | Commits the changes in the repository's own style |
| `/pr [text]` | Pushes the branch and opens a pull request; on the default branch it first creates a branch named `openclank/<slug>` |
| `/review [text]` | Has the reviewer agent review the current changes |
| `/test [text]` | Runs the tests and explains any failure |
| `/fix [text]` | Fixes what you name, or the last review's findings |
| `/<skill> [text]` | Runs one of your [skills](../instructions-and-skills/) with your text |

`/commit`, `/pr`, `/review`, `/test` and `/fix` are built-in skills. A skill of yours or the project's with the same name replaces one.

## In a message

| Syntax | What it does |
| --- | --- |
| `!command` | Runs the command yourself, between turns, without asking, since you typed it. Its result is shown, and reaches the model with your next message |
| `@path` | Attaches the file to your message |
| An image's path | Attaches the image, for models that accept one |
