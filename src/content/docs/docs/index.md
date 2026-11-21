---
title: Overview
description: What OpenClank is, what a session does, and where to start.
---

OpenClank is a coding harness for your terminal. You start `oclank` in a project's folder and ask for what you want; the model reads the code, edits files and runs commands there, as your permissions allow.

It works with the model you choose: any endpoint that speaks the OpenAI chat-completions protocol, such as OpenRouter, OpenAI, Ollama or a local server, and Anthropic's Messages API.

OpenClank is pre-release. The first release, v0.1.0, targets Linux and macOS.

## What a session does

- **Reads and searches** the project without asking.
- **Edits files and runs commands** as the session's [mode](./permissions/) and your rules allow, and asks for the rest.
- **Runs commands in a sandbox** in full-auto, so that the [operating system](./sandbox/), not a prompt, keeps a command in bounds.
- **Plans, reviews, tests, commits and opens pull requests** with [commands](./commands/) such as `/plan`, `/review` and `/pr`.
- **Keeps a record** of everything it did, which you can [continue](./sessions/#continuing-a-session) later.

## Start here

1. [Install](./install/) `oclank`.
2. [Set up a model and start a session](./getting-started/).
3. Follow [a task from plan to pull request](./plan-to-pull-request/).
4. Read [Permissions](./permissions/) and the [security model](./security/) before you let it work unattended.

## Find your way

| You want to | Read |
| --- | --- |
| Learn the keys, views and how to resume | [Sessions](./sessions/) |
| See every slash command | [Commands](./commands/) |
| Add an endpoint, a local model or a role | [Models](./models/) |
| Run it from a script or in CI | [Running without the interface](./exec/) |
| Teach it your project's conventions | [Instructions and skills](./instructions-and-skills/) |
| Give it more tools | [MCP servers](./mcp/) |
| Look up a setting or an option | [Configuration](./configuration/) and the [CLI](./cli/) |
| See what the model can do | [Tools](./tools/) |
| Check a model's price and limits | [Model catalog](./model-catalog/) |
| Read a session from a program | [Session records](./session-records/) |
| Fix something that isn't working | [Troubleshooting](./troubleshooting/) |
| Understand how it's built | [Architecture](./architecture/) |
