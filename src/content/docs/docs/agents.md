---
title: "Agents"
description: "Delegating tasks to agents that run in parallel, each in a session of its own, and work in your folder."
---

The model can hand a task to an agent with its `delegate` tool. An agent runs in a session of its own, with its own prompt, tools and model, and sees nothing of your session: the task it's given is all it knows. Its final message is the report the model gets back.

Agents run in the background, six at once by default, so the model can start several on independent tasks and go on working while they run. A task that splits into independent parts can finish sooner with agents, and usually costs more than one session doing it all.

<figure class="recording">
  <img class="dark-only" src="/recordings/agents-tasks.png" width="1920" height="1080" loading="lazy" alt="OpenClank's list of background work under the session's conversation: worker-1 and worker-2, each with its task, its latest step, its steps, its time and its tokens.">
  <img class="light-only" src="/recordings/agents-tasks-light.png" width="1920" height="1080" loading="lazy" alt="OpenClank's list of background work under the session's conversation: worker-1 and worker-2, each with its task, its latest step, its steps, its time and its tokens.">
  <figcaption>Two agents at work on one task in a sample project, with a stand-in model, listed in <code>/tasks</code> under the README edit the session made meanwhile.</figcaption>
</figure>

## Built-in agents

| Agent | Does | Tools |
| --- | --- | --- |
| `explorer` | Finds what a task asks for: searches and reads the project, and runs commands that only look | Every tool but `edit`, `write` and `delegate`, the session's [MCP](../mcp/) tools included |
| `reviewer` | Reviews the changes a task names, or the working tree's changes: reads the diff and what it touches, runs the checks, and reports findings most severe first | Every tool but `edit`, `write` and `delegate`, the session's [MCP](../mcp/) tools included |
| `worker` | Implements a task: changes the files, builds and tests, and reports what it changed | Every tool but `delegate` |

The `explorer` and the `reviewer` get every MCP tool the session has, whatever the tool does. A call to one [asks](../mcp/#calls-ask) unless an allow rule covers it, as the model's does.

`/review` asks the reviewer to review the current changes.

## In the background

Every agent runs in the background, whether or not your folder is in a Git repository. The `delegate` call returns at once, the model goes on with its own work, and the agent's report arrives later as a message. A report that arrives between turns starts a turn, so the model picks it up without you asking.

Six background agents run at once by default. `max_agents` in your [configuration](../configuration/), or Agents at once in `/config`, sets the number, from 1 to 20. A delegation over that number doesn't start, and the model is told to start it once one of the running agents reports.

An agent starts with the mode and the rules in force at that moment, and keeps them. Switching the mode afterwards doesn't reach it; only the [sandbox](#what-an-agent-may-do) follows the session. An answer that lasts, such as "don't ask again", holds for the session, and for every agent from that agent's next step.

Stopping a turn, with Esc or Ctrl+C, leaves the agents running. Stop one from its thread with Ctrl+C, or from `/tasks` with `x`; `X` stops them all. Quitting the session stops them too.

## In your folder

An agent that changes files works in your folder, beside the others and beside the model. It sees what you haven't committed, and what it changes is in your folder as it goes: there's nothing to apply or discard. `/diff` shows the folder's changes, whoever made them.

Sharing one folder has consequences:

- **Each agent gets its own files.** The model is told to give each agent that changes files its own files, and the built-in `worker` to change only the files its task is about. Work that can't be split by file is better done by one agent at a time; ask the model for that.
- **One agent's build or tests can fail on another's unfinished file.** The `worker` is told that a failure in a file that isn't its own may be another agent's unfinished work.
- **Two saves of one file at the same moment can lose one,** with no message. Edits one after the other go by the file tools' usual rules: an edit whose text has gone is refused, and the agent reads the file again. Splitting the work by file prevents this; if a change does go missing, the tests or `/diff` show it.
- **`/undo` takes back only part of an agent's work.** It puts back the files the turn itself changed, an agent's later changes to them included, and names the agents whose changes to other files stay, as in "It also delegated to worker-1. Changes they made to other files may remain; see /diff." Git restores those, so commit before a large delegation.

In [auto mode](../auto/), an agent's commands run in the session's [sandbox](../sandbox/), as the model's do. While the session is in [`auto (no sandbox)`](../permissions/#auto-without-the-sandbox), they run as you, as the model's do.

## Following the work: /tasks

A line above the input counts what needs you, what is left on the todo list and what is running in the background, as in `● todo 2/5 · 2 agents`. It shows only while there is something to count, so a turn with none of these adds no line; that a turn is running is on the [status line](../sessions/#the-screen), as in `● working 12s · esc to stop`. An approval [held while you type](../sessions/#approvals) is counted once it opens. `/tasks`, or Ctrl+T, opens the list; while an approval or another question is open, Ctrl+T does nothing until you answer it. The list shows what needs you first, then what is running, then what has ended, each with its state and time, and then the todo list. Background commands, such as a dev server the model started, are listed beside the agents.

When an agent ends, a line in the conversation says how and names its task by its first line, as in `● explorer-1 finished: find the retry code · 2 steps · 48s · $0.02`. It reads `finished`, `failed` or `stopped`, and its time is how long the agent itself ran, not when its report reached the model. `/tasks` shows the same word in the agent's row. [In the background](../sessions/#in-the-background) has the lines for commands, and what a narrow window leaves out.

| Key | What it does |
| --- | --- |
| Up and Down | Move the selection |
| Home and End | Jump to the first and the last task |
| Enter | Opens the selected agent's thread, or the selected command's output |
| `x` | Stops the selected task |
| `X` | Stops every agent |
| Esc | Closes the list |

An agent's thread shows its text and its calls as they happen. In the full-screen view it takes the session's place and scrolls as the session does. Esc returns to the session, and Ctrl+C stops the agent. In a thread or a command's output, Ctrl+O shows long output whole, or collapses it again.

## Your own agents

An agent is a Markdown file in `~/.config/openclank/agents/` or the project's `.openclank/agents/`:

```markdown
---
name: migrations
description: Writes and checks database migrations.
tools: [read, list, grep, edit, write, shell, read_output]
model: local/qwen3-coder
---

You write database migrations for this project. Each one is reversible...
```

- The frontmatter gives the agent's name, description, tools and model; the text below it is the agent's system prompt. Any other field is ignored, so a file can't set a mode.
- Without `tools`, the agent gets every tool but `delegate`, the session's [MCP](../mcp/) tools included.
- With `tools`, the agent gets only what the list names. It names built-in tools, and beside them [MCP tools](../mcp/#the-tools): `mcp__<server>__<tool>` for one tool, and `mcp__<server>` or `mcp__<server>__*` for every tool of a server, as in `tools: [read, grep, mcp__github__search_issues, mcp__docs]`.
- The list only narrows what the agent is offered and allows nothing. A call to a listed tool is decided by your rules and your answers as any call is, so an MCP tool's call [asks](../mcp/#calls-ask) unless a rule decides it.
- An MCP entry is matched each time the agent is started, against the MCP tools the session has then. An entry that matches none, such as one for a server that isn't configured, is skipped, and no line says so.
- A name that is neither a built-in tool nor written as an MCP entry is dropped, with a line that says so when the session starts, or at the start of the turn that finds the file, as in ``the agent checker in <path> names no tool bogus this build has, so it goes without it``.
- An agent whose list names no built-in tool, and no MCP tool the session has, can't be used. The model's call to it fails and names the MCP entries: ``The agent finder can't be used: none of the tools its file names exist in this session: mcp__github, mcp__docs__find.`` A list with no MCP entry in it ends the line at "session." The agent works again once the session has a tool the list names.
- An agent whose `tools` leave out both `edit` and `write` can't change files.
- An agent with `shell` or MCP tools needs `read_output` in its list too. Without it, the agent gets only the start and the end of a [long result that was cut](../tools/#running-commands), and can't read the rest.
- `tools` is a list, or one string with commas between the names. A built-in tool's name matches whatever its case; an MCP entry matches as written.
- An agent's `name` is 1 to 64 lowercase letters, digits and hyphens, and its file holds at most 100 KiB. A file that breaks either rule, or has no `name` or no `description`, is left out, with a line saying so when the session starts, or at the start of the turn that finds the file. The model is shown the first 1,024 characters of a description.
- Without `model`, the `reviewer` agent uses the `reviewer` [role](../models/#roles); without that role, and for every other agent, it's the `agents` role, then the session's model. `model: inherit` uses the session's model whatever the roles say.
- If you set a [fallback model](../models/#a-fallback-model), an agent moves to it as the session does: for the rest of a turn when the agent's own model is kept limited, and for the rest of the agent's work when it is refused or can't be reached. The line that says so names the agent, and your session's model stays as it is.
- A name in both folders is the project's: its `.openclank/agents/` wins over yours. An agent whose `name` is `explorer`, `reviewer` or `worker`, in either folder, replaces the built-in one.
- Skills collide the other way round: a [skill](../instructions-and-skills/#which-skill-wins) of yours wins over the project's.

[`/create agent`](../instructions-and-skills/#writing-one-with-create) and what the agent should do has the model write the file for you, into the project's `.openclank/agents/`.

An agent file you add, change or delete during a session is found at the start of the next turn, with no restart. The session notes what it found, as in `agent migrations added (model: local/qwen3-coder)`; [Changes during a session](../instructions-and-skills/#changes-during-a-session) has the rest. An agent that is already running keeps the file it started with, and the skills the session had then.

## What an agent may do

An agent's calls are decided as the model's are, under the mode and the rules it started with. Its questions come to you one at a time, in the order asked, each naming the agent. What it spends is added to the session's cost.

The sandbox is the session's, not the agent's. An agent in auto runs each next command where the session's sandbox stands: when you switch the session into or out of [`auto (no sandbox)`](../permissions/#auto-without-the-sandbox), the agent follows from its next command, and a command already running finishes as it started.

The agent's mode stays its own. An agent started in `auto (no sandbox)` is still in auto after you switch the session to another mode: its file edits in the workspace go on without asking, and its commands run in the sandbox. In your home folder or at a root, where auto's sandbox is refused, those next commands are refused and the edits go on. Stop the agent if you don't want that.

An agent can't delegate, so agents don't start agents.

An agent's file grants no permissions.
