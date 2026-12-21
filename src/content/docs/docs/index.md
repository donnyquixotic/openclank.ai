---
title: "Overview"
description: "What OpenClank is, what a session does, and where to start."
---

OpenClank is a coding harness for your terminal. Start `openclank` in a project's folder and describe the task. The model reads the code, edits files and runs commands there, as your permissions allow.

It works with the model you choose, through any endpoint that speaks one of three protocols:

- the OpenAI chat-completions protocol, as spoken by endpoints such as OpenRouter, Groq, Ollama or a local server;
- OpenAI's Responses API, as OpenAI and xAI offer it;
- Anthropic's Messages API.

OpenClank is pre-release. The first release, v1.0.0, is coming in December 2026 and runs on Linux, macOS and Windows, with a sandboxed auto mode on all three; see [Platform support](./platforms/). It has [no telemetry](./privacy/).

<figure class="recording" data-pending>
  <figcaption>A first session: a question, an edit with its approval, and the result.</figcaption>
</figure>

## What a session does

- **Reads and searches** the project without asking.
- **Edits files and runs commands** as the session's [mode](./permissions/) and your rules allow, and asks for the rest.
- **Runs commands in a sandbox** in auto mode, so that the [operating system](./sandbox/), not an approval, keeps a command in bounds.
- **Delegates to agents in parallel,** up to six at once by default. They [work in your folder](./agents/) in the background while you keep working.
- **Plans, reviews, tests, commits and opens pull requests** with [commands](./commands/) such as `/plan`, `/review` and `/pr`.
- **Keeps a record** of everything it did, so that you can [continue the session](./sessions/#continuing-a-session) later.

## Start here

1. Follow the [Quickstart](./quickstart/): install, set up a model, and run a first session.
2. If you've used another tool, read [Coming from another tool](./coming-from/), which gives the OpenClank name for what you already know.
3. Follow [a task from plan to pull request](./plan-to-pull-request/), or hand over a whole task in [auto mode](./auto/).
4. Read [Permissions](./permissions/) and the [security model](./security/) before you let it work unattended.

## Find your way

| You want to | Read |
| --- | --- |
| Learn the screen, the keys, goals and how to continue a session | [Sessions](./sessions/) |
| See every slash command | [Commands](./commands/) |
| Add an endpoint, a local model or a role | [Models](./models/), with a page each for [OpenRouter](./openrouter/), [OpenAI](./openai/), [Anthropic](./anthropic/) and [local models](./local-models/) |
| Know what a session will cost | [Costs](./costs/) |
| Run it from a script or in CI | [Headless mode](./headless/) |
| Run it on a timer, unattended | [Scheduled runs](./scheduled-runs/) |
| Reach a session from your phone | [From your phone](./remote/) |
| Copy a task that works | [Recipes](./recipes/) and [Best practices](./best-practices/) |
| Teach it your project's conventions | [Instructions and skills](./instructions-and-skills/) |
| Give it more tools | [MCP servers](./mcp/) |
| Run your own checks around its work | [Hooks](./hooks/) |
| Look up a setting, an option or a keyboard shortcut | [Configuration](./configuration/), the [CLI](./cli/), [Keyboard shortcuts](./keys/) and the [Cheat sheet](./cheat-sheet/) |
| See what the model can do | [Tools](./tools/) |
| Check a model's price and limits | [Model catalog](./model-catalog/) |
| Read a session from a program | [Session records](./session-records/) |
| Understand how it's built | [Architecture](./architecture/) |
| Know what leaves your computer | [Privacy and data](./privacy/) |
| Fix something that doesn't work | [Troubleshooting](./troubleshooting/) and the [FAQ](./faq/) |
