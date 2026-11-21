---
title: "Agents"
description: "Delegating a task to a built-in agent or one of your own."
---

The model can hand a task to an agent with its `delegate` tool. An agent runs in a session of its own, with its own prompt, tools and model, and sees nothing of your conversation: the task it's given is all it knows. Its final message is the result the model gets back.

## Built-in agents

| Agent | Does | Tools |
| --- | --- | --- |
| `explorer` | Finds what a task asks for: searches and reads the repository, and runs commands that only look | No edit or write tool |
| `reviewer` | Reviews the changes a task names, or the working tree's changes: reads the diff and what it touches, runs the checks, and reports findings most severe first | No edit or write tool |

`/review` asks the reviewer to review the current changes.

## Your own agents

An agent is a Markdown file in `~/.config/oclank/agents/` or the repository's `.oclank/agents/`:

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
- Without `model`, the agent uses the `reviewer` or `agents` [role](../models/#roles), then the session's model.
- A name in both folders is yours. A file named `explorer` or `reviewer` replaces the built-in one.

## What an agent may do

An agent runs under the session's mode and rules, so its calls are decided as yours are, and its questions come to you. One agent runs at a time. What it spends is added to the session's cost.

Agents are guidance and grant no permissions.
