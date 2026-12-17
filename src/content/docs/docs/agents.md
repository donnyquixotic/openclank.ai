---
title: "Agents"
description: "Delegating tasks to agents that run in parallel, each in a session of its own, and bringing their work back."
---

The model can hand a task to an agent with its `delegate` tool. An agent runs in a session of its own, with its own prompt, tools and model, and sees nothing of your conversation: the task it's given is all it knows. Its final message is the result the model gets back.

Agents run in the background, six at once by default, so the model can start several on independent tasks and go on working while they run.

<figure class="recording" data-pending>
  <figcaption>Three agents on one task, followed in <code>/tasks</code>.</figcaption>
</figure>

## Built-in agents

| Agent | Does | Tools |
| --- | --- | --- |
| `explorer` | Finds what a task asks for: searches and reads the repository, and runs commands that only look | No edit or write tool |
| `reviewer` | Reviews the changes a task names, or the working tree's changes: reads the diff and what it touches, runs the checks, and reports findings most severe first | No edit or write tool |
| `worker` | Implements a task: changes the files, builds and tests, and reports what it changed, file by file | Every tool but `delegate` |

`/review` asks the reviewer to review the current changes.

## In the background

An agent that can't change files, such as `explorer` or `reviewer`, always runs in the background. In a Git repository with at least one commit, every other agent does too. The `delegate` call returns at once, the model goes on with its own work, and the agent's report arrives later as a message. A report that arrives between turns starts a turn, so the model picks it up without you asking.

Six background agents run at once by default. `max_agents` in your [configuration](../configuration/), or Agents at once in `/config`, sets the number, from 1 to 20. A delegation past it doesn't start, and the model is told to start it once one of the others reports.

A background agent starts with the mode and the rules in force at that moment. Switching the mode afterwards doesn't reach it. A lasting answer, such as "don't ask again", holds for the session and for every agent from its next step.

Outside a Git repository, or in one with no commit yet, an agent that changes files works in your folder, one at a time, and the session waits for it.

## A checkout of its own

In a Git repository with a commit, an agent that changes files works in a checkout of its own: a Git worktree in `.openclank/worktrees/<name>`, on a branch named `openclank/<name>`, made from the last commit. Two things follow:

- **Your uncommitted changes aren't there.** The agent starts from the commit, so commit what it should build on before you delegate.
- **Nothing it changes reaches your folder** until you apply it. Several agents can change the same repository at once without touching each other's files, or yours.

A file named `.worktreeinclude` at the repository's top lists ignored files that a new checkout should get a copy of, such as a local configuration file the build needs.

In [full-auto](../full-auto/), an agent's commands run in a [sandbox](../sandbox/) of their own, around its checkout.

## Following the work: /tasks

A line above the input counts what needs you, what is running in the background and what is left to do. `/tasks`, or Ctrl+T, opens the list: what needs you first, then what is running, then what has ended, each with its state and time, followed by the todo list. Background commands, such as a dev server the model started, are listed beside the agents.

| Key | In `/tasks` |
| --- | --- |
| Up and Down | Move the selection |
| Enter | Opens the selected agent's thread, or the selected command's output |
| `x` | Stops the selected task |
| `X` | Stops every agent |
| `a` | Applies the selected agent's work |
| `d` | Discards the selected agent's work, after asking |
| Esc | Closes the list |

An agent's thread shows its text and its calls as they happen. Esc returns to the session, and Ctrl-C stops the agent.

## Bringing the work back

When an agent that worked in a checkout ends, its report names the checkout and the branch. Then, in `/tasks`:

- **Apply** (`a`) brings everything the agent changed, its commits and its uncommitted edits alike, into your folder as uncommitted changes. It is all or nothing: if one of those files no longer matches that commit in your folder, nothing is applied and the work stays in its checkout. An apply is a turn of its own, so `/undo` takes it back. Once everything has landed, the checkout and its branch are removed.
- **Discard** (`d`) removes the checkout and its branch.

To read an agent's work before you apply it, stage everything in its checkout and compare it with the commit it started from. Run this in your folder; a plain `git diff` in the checkout leaves out the agent's commits and its new files:

```sh
git -C .openclank/worktrees/<name> add -A
git -C .openclank/worktrees/<name> diff --cached $(git merge-base HEAD openclank/<name>)
```

When an apply is refused, the message says where the work still is. You can commit there and merge the branch, or copy from its folder.

## Your own agents

An agent is a Markdown file in `~/.config/openclank/agents/` or the repository's `.openclank/agents/`:

```markdown
---
name: migrations
description: Writes and checks database migrations.
tools: [read, list, grep, edit, write, shell]
model: local/qwen3-coder
---

You write database migrations for this project. Each one is reversible...
```

- The frontmatter gives the agent's name, description, tools and model; the text is its system prompt. Any other field is ignored, so a file can't set a mode.
- Without `tools`, the agent gets every tool but `delegate`, the session's [MCP](../mcp/) tools included. `tools` can name MCP tools too, such as `mcp__github__search_issues`.
- An agent whose `tools` leave out both `edit` and `write` can't change files, so it runs in the background everywhere and needs no checkout.
- Without `model`, the agent uses the `reviewer` or `agents` [role](../models/#roles), then the session's model. `model: inherit` uses the session's model whatever the roles say.
- A name in both folders is the project's: its `.openclank/agents/` wins over yours. A file named `explorer`, `reviewer` or `worker` in either replaces the built-in one.
- Skills collide the other way round: a [skill](../instructions-and-skills/#which-skill-wins) of yours wins over the project's.

## What an agent may do

An agent's calls are decided as yours are. A background agent keeps the mode and the rules it started with; an agent the session waits for shares the session's mode. Its questions come to you one at a time, in the order asked, each naming the agent. What it spends is added to the session's cost.

An agent can't delegate, so agents don't start agents.

Agents are guidance and grant no permissions.
