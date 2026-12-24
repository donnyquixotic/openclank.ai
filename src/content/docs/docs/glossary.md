---
title: "Glossary"
description: "What the words on these pages mean."
---

This page defines the words these pages use. Many entries link to the page that covers the term.

| Term | Means |
| --- | --- |
| Agent | A helper the model hands a task to. It runs in a session of its own, in the background, and reports back. See [Agents](../agents/) |
| `AGENTS.md` | A file of standing instructions, yours or a project's. See [Instructions and skills](../instructions-and-skills/) |
| Approval | A question the session asks before an action that needs your answer |
| Auto mode | The mode that edits and runs commands without asking, with commands inside the sandbox. See [Auto mode](../auto/) |
| Auto without the sandbox | The mode shown as `auto (no sandbox)`: auto mode with commands run as you, without asking. Only you can choose it, and any other mode turns the sandbox back on. See [Auto without the sandbox](../permissions/#auto-without-the-sandbox) |
| Autonomy switch | One of three settings in `/permissions`, all off by default, that add rules of yours so that Git commands, pushes to `origin` or, in auto mode, fetches of any site don't ask. See [Autonomy switches](../permissions/#autonomy-switches) |
| Background | Running while the session goes on: an agent, or a command such as a dev server. `/tasks` lists both |
| Catalog | The list of models OpenClank ships prices and limits for. See the [Model catalog](../model-catalog/) |
| Compaction | Replacing a session's earlier turns with a summary to free context |
| Context | What the model can see at once, counted in tokens |
| Data folder | The folder where OpenClank keeps sessions and its other data. See [Files](../configuration/#files) |
| Desk | The computer a session runs on, and its terminal, as the [phone remote](../remote/)'s pages call it |
| `echo/echo` | The built-in model that repeats what you send. It needs no endpoint and costs nothing |
| Effort | How hard a model that reasons should think: `low`, `medium`, `high` or `max` |
| Endpoint | An address that serves models over one protocol, which you name in your configuration: a provider's own, a gateway's, or a server on your computer. See [Models](../models/) |
| Fallback model | The model that takes over when a request to the session's model fails: for the rest of the turn when the endpoint is busy, and as the session's model when the endpoint refuses the request or can't be reached. See [A fallback model](../models/#a-fallback-model) |
| Gateway | A service, such as OpenRouter, that passes each request on to the provider that runs the model |
| Goal | A condition set with `/goal`, which keeps the session working turn after turn until a judge says it's met. See [Goals](../sessions/#goals) |
| Harness | The program between you and a model: it gives the model tools, enforces your permissions and records what happens |
| Headless | Running one task without the interface, with `openclank exec`. See [Headless mode](../headless/) |
| Hook | A command of yours that runs before or after a tool call, or when a turn ends. See [Hooks](../hooks/) |
| Judge | The model that answers, after each turn of a goal, whether the goal's condition is met: the `judge` role's model, or else the model the turn ended on: the session's, or the fallback when the turn ended there |
| MCP | The Model Context Protocol, through which servers offer the model more tools. See [MCP servers](../mcp/) |
| Mode | How much the model may do without asking: `read`, `ask`, `allow` or `auto`. See [Permissions](../permissions/) |
| Operation | A model request or a tool call, with the records that belong to it. See [Operations](../session-records/#operations) |
| Output | How much a session shows: `minimal`, `normal` or `verbose`. See [Output](../sessions/#output) |
| Paired phone | A phone you approved once at the desk, from the QR code `/remote` shows. It reaches a session that has remote on, until you forget it |
| Phone remote | Using a running session from your phone's browser, turned on with `/remote`. See [From your phone](../remote/) |
| Protocol | The form requests to an endpoint take: OpenAI's chat completions, OpenAI's Responses API or Anthropic's Messages |
| Provider | Whoever serves a model |
| Queued message | A message you send while a turn is running. It reaches the model before the model's next request |
| Record | One line of a session's file: a message, a call, or its result. See [Session records](../session-records/) |
| Relay | The server a session and a paired phone connect through. It is part of `openclank`, you run it, and it forwards bytes it can't read |
| Role | A kind of work that can use a model of its own: `planner`, `reviewer`, `agents` or `judge` |
| Rule | A command prefix you allow, deny or make ask. See [Permissions](../permissions/#rules) |
| Sandbox | The operating system's own confinement for commands in auto mode: bubblewrap, Seatbelt or Microsoft Execution Containers. See [The sandbox](../sandbox/) |
| Session | Your work with the model in one folder: your messages, its replies and its tool calls, kept in a file of its own. See [Sessions](../sessions/) |
| Skill | A set of instructions for one kind of task, in a `SKILL.md` file, run as `/<skill>` |
| Status line | The line below the input, which shows the model, its effort level, the mode and what the session has cost so far |
| Telemetry | Data a program reports to its makers. OpenClank has none. See [Privacy and data](../privacy/) |
| Theme | The colors a session draws in: `auto`, `dark`, `light` or `terminal` |
| Thread | An agent's text and calls as they happen, opened from `/tasks` |
| Tool | Something the model can call, such as reading a file or running a command. See [Tools](../tools/) |
| Trusted folder | A folder you chose "Trust and continue" for, the first time you started `openclank` there. See [Trusting a folder](../permissions/#trusting-a-folder) |
| Turn | One message, usually yours, and everything the model does in reply, until it answers without calling a tool. A goal's next step, a `Stop` hook's reason, an agent's report or a background command that exits starts one too |
| Workspace | The folder a session was started in, and what's beneath it |
