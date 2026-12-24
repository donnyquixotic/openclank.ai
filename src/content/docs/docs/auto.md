---
title: "Auto mode"
description: "Hand over a whole task: what auto mode does without asking, what still asks, and how the sandbox keeps commands in bounds."
---

Use auto mode to hand over a whole task. The model edits files and runs commands in the operating system's [sandbox](../sandbox/) without stopping to ask, and can split the work among [agents](../agents/) that run in parallel. The few commands that [need more than the sandbox gives](../sandbox/#commands-that-need-more) ask first, unless your own rules allow them.

<figure class="recording">
  <video class="dark-only" controls preload="none" width="1920" height="1080" poster="/recordings/tour.png">
    <source src="/recordings/tour.webm" type="video/webm">
    <source src="/recordings/tour.mp4" type="video/mp4">
  </video>
  <video class="light-only" controls preload="none" width="1920" height="1080" poster="/recordings/tour-light.png">
    <source src="/recordings/tour-light.webm" type="video/webm">
    <source src="/recordings/tour-light.mp4" type="video/mp4">
  </video>
  <figcaption>A tour in a sample project, with a stand-in model whose replies are written in advance: auto mode picked in <code>/permissions</code>, one task split between two agents while the session writes the README, the list in <code>/tasks</code>, one agent's thread, the whole suite passing and the changed files in <code>/diff</code>; then auto without the sandbox, to start the server and check <code>/health</code> against it, and Shift+Tab back to the sandbox.</figcaption>
</figure>

## Turn on auto mode

| Where | How |
| --- | --- |
| In a session | `/permissions auto`, or pick it in the [`/permissions` panel](../permissions/#the-permissions-panel) |
| For one headless run | `openclank exec --mode auto "<prompt>"` |
| As your default | `mode = "auto"` in [`config.toml`](../configuration/) |

Shift+Tab reaches `auto` too, after `read`; in a session that already chose [auto without the sandbox](../permissions/#auto-without-the-sandbox), `auto (no sandbox)` comes between them, and the press from it to `auto` leaves `● sandbox ready`.

Switching to auto mode first checks that the sandbox works here. If it doesn't, the session stays in its mode and shows why, and how to fix it or run auto mode without the sandbox; the [Sandbox](../sandbox/#when-auto-checks-the-sandbox) page says what you see either way.

Auto mode also doesn't start in [your home folder or at a root](../sandbox/#your-home-folder-or-a-root), such as `/` or `C:\`: the workspace would be everything you own, your shell's start files included.

The sandbox is bubblewrap on Linux, Seatbelt on macOS and Microsoft Execution Containers on Windows; [Platform support](../platforms/) says what each needs.

## What runs without asking

- **Edits and writes** inside the workspace: the folder you started in, and what's beneath it.
- **Commands,** inside the sandbox: they can write only to the workspace and the session's temporary folder, and reach no network unless you turn on [the sandbox's network](../sandbox/#the-network).

## What still asks

Auto mode is not "anything goes". Everything under [What always asks](../permissions/#what-always-asks) on the Permissions page asks in auto mode too. Among them: an edit, a read or a write outside the workspace, a write to `.git` or to OpenClank's own folders, a command that names a secret file, `git push` unless the push switch or a rule of yours allows it (`git push --mirror` asks whatever your rules allow), and a call to an MCP server's tool that no allow rule names.

In auto, one more thing asks: a command that needs more than the sandbox gives, such as `git commit`, which writes `.git`, unless your allow rules cover it.

A short [built-in deny list](../permissions/#what-never-runs) never runs at all, whatever the mode or the rules.

To leave auto running with nobody to answer, the [autonomy switches](../permissions/#autonomy-switches) in `/permissions` let Git's everyday commands, a push to `origin` and fetching any site run without asking. They're off by default, and the Permissions page says what each risks.

:::caution
Auto can also run commands as you, with no sandbox and without asking, but only when you turn the sandbox off yourself. [Auto without the sandbox](../permissions/#auto-without-the-sandbox) on the Permissions page says how to turn the sandbox off, how to turn it back on, how to save it as your default, and what the session shows. Use it only where you would let the model run anything.
:::

## Agents at work

Auto mode is the mode to delegate in. The model can split a task and hand the parts to [agents](../agents/), which run in the background, six at once by default, while it goes on with its own part.

They work in your folder, beside each other, and their commands run in the sandbox, as the model's do. [In your folder](../agents/#in-your-folder) on the Agents page says what sharing the folder means, and [`/tasks`](../agents/#following-the-work-tasks), or Ctrl+T, lists them and lets you open or stop each one.

An agent starts with the mode in force when it was delegated to, so start auto first, then hand over the task.

## Before you leave it running

- Start in a project's folder, on a branch, with the work committed, so Git can restore what `/undo` doesn't.
- Leave the sandbox's network off unless the task needs it.
- Keep the sandbox on: don't [turn it off](../permissions/#auto-without-the-sandbox), with `--no-sandbox`, `/permissions auto --no-sandbox` or a saved `mode = "auto-no-sandbox"`, on a project you don't trust.
- Add [allow rules](../permissions/#rules) for the commands that would otherwise ask, such as your test command.
- Watch the cost in the status line, or use [`openclank exec`](../headless/) and read the session's record afterwards.
- To keep it working until a check passes, give it a [goal](../sessions/#goals).
