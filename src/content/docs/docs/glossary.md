---
title: "Glossary"
description: "The words these pages use, each in a sentence."
---

| Term | Means |
| --- | --- |
| Agent | A helper the model hands a task to. It runs in a session of its own, usually in the background, and reports back. See [Agents](../agents/) |
| Apply | Bringing an agent's work from its checkout into your folder, as uncommitted changes |
| `AGENTS.md` | A file of standing instructions, yours or a project's. See [Instructions and skills](../instructions-and-skills/) |
| Approval | A question the session asks before an action that needs your answer |
| Background | Running while the session goes on: an agent, or a command such as a dev server. `/tasks` lists both |
| Catalog | The list of models OpenClank ships prices and limits for. See the [Model catalog](../model-catalog/) |
| Checkout | An agent's own copy of the repository: a Git worktree on its own branch, made from the last commit |
| Compaction | Replacing a session's earlier turns with a summary to free context |
| Context | What the model can see at once, counted in tokens |
| Effort | How hard a model that reasons should think: `low`, `medium`, `high` or `max` |
| Endpoint | A server that runs models, which you name in your configuration. See [Models](../models/) |
| Full-auto | The mode that edits and runs commands without asking, with commands inside the sandbox. See [Full-auto](../full-auto/) |
| Goal | A condition set with `/goal`, which keeps the session working turn after turn until a judge says it's met. See [Goals](../sessions/#goals) |
| Harness | The program between you and a model: it gives the model tools, enforces your permissions and keeps the record |
| Headless | Running one task without the interface, with `openclank exec`. See [Headless mode](../headless/) |
| Hook | A command of yours that runs before or after a tool call, or when a turn ends. See [Hooks](../hooks/) |
| MCP | The Model Context Protocol, through which servers offer the model more tools. See [MCP servers](../mcp/) |
| Mode | How much the model may do without asking: `read-only`, `ask`, `auto-edit` or `full-auto`. See [Permissions](../permissions/) |
| Output | How much a session shows: `minimal`, `normal` or `verbose`. See [Output](../sessions/#output) |
| Record | One line of a session's file: a message, a call, or its result. See [Session records](../session-records/) |
| Role | A kind of work that can use a model of its own: `planner`, `reviewer`, `agents` or `judge` |
| Rule | A command prefix you allow, deny or make ask. See [Permissions](../permissions/#rules) |
| Sandbox | The operating system's own confinement for commands in full-auto: bubblewrap, Seatbelt or Microsoft Execution Containers. See [The sandbox](../sandbox/) |
| Session | One conversation with the model in one folder, kept in a file of its own. See [Sessions](../sessions/) |
| Telemetry | Data a program reports to its makers. OpenClank has none. See [Privacy and data](../privacy/) |
| Theme | The colors a session draws in: `auto`, `dark`, `light` or `terminal` |
| Skill | A set of instructions for one kind of task, in a `SKILL.md` file, run as `/<skill>` |
| Tool | Something the model can call, such as reading a file or running a command. See [Tools](../tools/) |
| Turn | One request of yours and everything the model does in reply |
| Workspace | The folder a session was started in, and what's beneath it |
