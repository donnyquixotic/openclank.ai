---
title: "Full-auto"
description: "Hand over a whole task: what full-auto does without asking, what still asks, and how the sandbox keeps commands in bounds."
---

Full-auto is the mode for handing over a whole task. The model edits files and runs commands without stopping to ask, and every command runs inside the operating system's [sandbox](../sandbox/).

<figure class="recording" data-pending>
  <figcaption>Full-auto on a real task, in the parallel agents view.</figcaption>
</figure>

## Start it

| Where | How |
| --- | --- |
| In a session | `/permissions full-auto` |
| For one headless run | `oclank exec --mode full-auto "..."` |
| As your default | `mode = "full-auto"` in [`config.toml`](../configuration/) |

Switching to full-auto first runs one command in the sandbox. If that fails, the session stays in its mode and says why. Full-auto also doesn't start in your home directory or in `/`, where the sandbox would protect nothing.

## What it does without asking

- **Edits and writes** inside the workspace.
- **Commands,** inside the sandbox: they can write only the workspace and the session's temporary directory, and reach no network unless [you turn it on](../sandbox/#the-network).

## What still asks

Full-auto is not "anything goes". These ask in every mode, [full-auto included](../permissions/#what-always-asks):

- an edit, a read or a write outside the workspace;
- a write to `.git`, a `.oclank/config.toml` or oclank's own directories;
- a command that names a secret file;
- `git push`;
- a command that needs more than the sandbox gives, such as `git commit`, which writes `.git`;
- a call to an MCP server's tool, unless an allow rule names it.

A short [built-in deny list](../permissions/#what-never-runs) never runs at all, whatever the mode or the rules.

:::caution
`--no-sandbox` runs full-auto's commands as you, without the sandbox and without asking. Use it only where you would let the model run anything.
:::

## Agents at work

The model can hand part of a task to an [agent](../agents/), which works in a session of its own and reports back. An agent runs under the session's mode and rules, so in full-auto its commands are sandboxed as the model's are.

:::note[To be written]
The parallel agents view: what it shows, how to open it, and its keys. This section follows the feature's own documentation.
:::

## Before you leave it running

- Start in a project's folder, on a branch, with the work committed.
- Leave the sandbox's network off unless the task needs it.
- Add [allow rules](../permissions/#rules) for the commands that would otherwise ask, such as your test command.
- Watch the cost in the status line, or use [`oclank exec`](../headless/) and read the session's record afterwards.
