---
title: "Full-auto"
description: "Hand over a whole task: what full-auto does without asking, what still asks, and how the sandbox keeps commands in bounds."
---

Full-auto is the mode for handing over a whole task. The model edits files and runs commands in the operating system's [sandbox](../sandbox/) without stopping to ask, and can split the work among [agents](../agents/) that run in parallel. The few commands that [need more than the sandbox gives](../sandbox/#commands-that-need-more) ask first, unless your own rules allow them.

<figure class="recording">
  <video controls preload="none" width="1600" height="900" poster="/recordings/full-auto.png">
    <source src="/recordings/full-auto.webm" type="video/webm">
    <source src="/recordings/full-auto.mp4" type="video/mp4">
  </video>
  <figcaption>Full-auto on one task in a sample project, split among three agents: the list in <code>/tasks</code>, one agent's thread, the result once the tests pass, and <code>/diff</code>.</figcaption>
</figure>

## Start it

| Where | How |
| --- | --- |
| In a session | `/permissions full-auto` |
| For one headless run | `openclank exec --mode full-auto "..."` |
| As your default | `mode = "full-auto"` in [`config.toml`](../configuration/) |

Switching to full-auto, with `/permissions full-auto` or in `/config`, first runs one command in the sandbox. If that works, the switch leaves one line, `Mode: full-auto · sandbox ready`. If it fails, the session stays in its mode and shows only why. Until you switch, the start screen says `○ sandbox  checked when you switch to full-auto`. Full-auto also doesn't start in your home directory or at a root, such as `/` or `C:\`, where the sandbox would protect nothing. The sandbox is bubblewrap on Linux, Seatbelt on macOS and Microsoft Execution Containers on Windows; [Platform support](../platforms/) says what each needs.

## What it does without asking

- **Edits and writes** inside the workspace.
- **Commands,** inside the sandbox: they can write only the workspace and the session's temporary directory, and reach no network unless [you turn it on](../sandbox/#the-network).

## What still asks

Full-auto is not "anything goes". These ask in every mode, [full-auto included](../permissions/#what-always-asks):

- an edit, a read or a write outside the workspace;
- a write to `.git`, a `.openclank/config.toml` or OpenClank's own directories;
- a command that names a secret file;
- `git push`, unless the push switch or a rule of yours allows it;
- `git push --mirror`, whatever your rules allow;
- a command that needs more than the sandbox gives, such as `git commit`, which writes `.git`, unless your allow rules cover it;
- a call to an MCP server's tool, unless an allow rule names it.

A short [built-in deny list](../permissions/#what-never-runs) never runs at all, whatever the mode or the rules.

To leave full-auto running with nobody to answer, the [autonomy switches](../permissions/#autonomy-switches) in `/permissions` let Git's everyday commands, a push to `origin` and fetching any site run without asking. They're off by default, and the Permissions page says what each risks.

:::caution
`--no-sandbox` runs full-auto's commands as you, without the sandbox and without asking. A switch to full-auto then leaves `Mode: full-auto`, followed by "The sandbox is off: commands run as you, without asking." Use it only where you would let the model run anything.
:::

## Agents at work

Full-auto is the mode to delegate in. The model can split a task and hand the parts to [agents](../agents/), which run in the background, six at once by default, while it goes on with its own part.

- **They work in your folder,** beside each other, so the model gives each one its own files. Work that can't be split by file goes better with one agent at a time.
- **Their commands run in the sandbox,** as the model's do.
- **Their changes land in your folder as they make them.** There's nothing to apply; `/diff` shows the changes, and `/undo` takes back only those to files the turn itself changed. [Agents](../agents/#in-your-folder) says what sharing the folder means.

`/tasks`, or Ctrl+T, lists what needs you, what is running and what has ended. From there, Enter opens an agent's thread and `x` stops it. [Agents](../agents/#following-the-work-tasks) has every key.

An agent starts with the mode in force when it was delegated to, so start full-auto first, then hand over the task.

## Before you leave it running

- Start in a project's folder, on a branch, with the work committed, so Git can restore what `/undo` doesn't.
- Leave the sandbox's network off unless the task needs it.
- Add [allow rules](../permissions/#rules) for the commands that would otherwise ask, such as your test command.
- Watch the cost in the status line, or use [`openclank exec`](../headless/) and read the session's record afterwards.
- To keep it working until a check passes, give it a [goal](../sessions/#goals).
