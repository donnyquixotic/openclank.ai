---
title: "Auto mode"
description: "Hand over a whole task: what auto mode does without asking, what still asks, and how the sandbox keeps commands in bounds."
---

Use auto mode to hand over a whole task. The model edits files and runs commands in the operating system's [sandbox](../sandbox/) without stopping to ask, and can split the work among [agents](../agents/) that run in parallel. The few commands that [need more than the sandbox gives](../sandbox/#commands-that-need-more) ask first, unless your own rules allow them.

<figure class="recording" data-pending>
  <figcaption>Auto mode on a real task, with parallel agents followed in <code>/tasks</code>.</figcaption>
</figure>

## Turn on auto mode

| Where | How |
| --- | --- |
| In a session | `/permissions auto`, or pick it in the [`/permissions` panel](../permissions/#the-permissions-panel) |
| For one headless run | `openclank exec --mode auto "<prompt>"` |
| As your default | `mode = "auto"` in [`config.toml`](../configuration/) |

Shift+Tab reaches `auto` too, after `read`.

Switching to auto mode first runs one command in the sandbox. If that works, the switch leaves `Mode: auto`, then `● sandbox  ready`, in the conversation. If it fails, the session stays in its mode and shows why, and how to fix it or run auto mode without the sandbox.

Auto mode also doesn't start in your home folder or at a root, such as `/` or `C:\`, where the sandbox would protect nothing.

The sandbox is bubblewrap on Linux, Seatbelt on macOS and Microsoft Execution Containers on Windows; [Platform support](../platforms/) says what each needs.

## What runs without asking

- **Edits and writes** inside the workspace: the folder you started in, and what's beneath it.
- **Commands,** inside the sandbox: they can write only to the workspace and the session's temporary folder, and reach no network unless you turn on [the sandbox's network](../sandbox/#the-network).

## What still asks

Auto mode is not "anything goes". These are among the things that ask in every mode, auto included; [What always asks](../permissions/#what-always-asks) has the whole list:

- an edit, a read or a write outside the workspace;
- a write to `.git`, a `.openclank/config.toml` or OpenClank's own directories;
- a command that names a secret file;
- `git push`, force pushes included, unless the push switch or a rule of yours allows it;
- `git push --mirror`, whatever your rules allow;
- a call to an MCP server's tool, unless an allow rule names it.

In auto, one more thing asks: a command that needs more than the sandbox gives, such as `git commit`, which writes `.git`, unless your allow rules cover it.

A short [built-in deny list](../permissions/#what-never-runs) never runs at all, whatever the mode or the rules.

To leave auto running with nobody to answer, the [autonomy switches](../permissions/#autonomy-switches) in `/permissions` let Git's everyday commands, a push to `origin` and fetching any site run without asking. They're off by default, and the Permissions page says what each risks.

:::caution
Auto can run commands as you, without the sandbox and without asking: start with `--no-sandbox`, or, during a session, type `/permissions auto --no-sandbox` or pick `auto (no sandbox)` in `/permissions`. A switch in a session lasts for the rest of that session and is never saved; Shift+Tab never makes it. The session then says "The sandbox is off: commands run as you, without asking.", and the status line shows `auto (no sandbox)`. [Permissions](../permissions/#auto-without-the-sandbox) has the details. Use it only where you would let the model run anything.
:::

## Agents at work

Auto mode is the mode to delegate in. The model can split a task and hand the parts to [agents](../agents/), which run in the background, six at once by default, while it goes on with its own part.

- **They work in your folder,** beside each other, so the model gives each one its own files. Work that can't be split by file goes better with one agent at a time.
- **Their commands run in the sandbox,** as the model's do.
- **Their changes land in your folder as they make them.** There's nothing to apply; `/diff` shows the changes, and `/undo` takes back only those to files the turn itself changed. [Agents](../agents/#in-your-folder) says what sharing the folder means.

`/tasks`, or Ctrl+T, lists what needs you, what is running and what has ended. From there, Enter opens an agent's thread and `x` stops it. [Agents](../agents/#following-the-work-tasks) has every key.

An agent starts with the mode in force when it was delegated to, so start auto first, then hand over the task.

## Before you leave it running

- Start in a project's folder, on a branch, with the work committed, so Git can restore what `/undo` doesn't.
- Leave the sandbox's network off unless the task needs it.
- Add [allow rules](../permissions/#rules) for the commands that would otherwise ask, such as your test command.
- Watch the cost in the status line, or use [`openclank exec`](../headless/) and read the session's record afterwards.
- To keep it working until a check passes, give it a [goal](../sessions/#goals).
