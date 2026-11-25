---
title: "FAQ"
description: "Short answers to the questions people ask first."
---

## What is oclank?

A coding harness for your terminal. You start `oclank` in a project's folder and ask for what you want; the model reads the code, edits files and runs commands there, as your permissions allow. The name is OpenClank, shortened.

## Which models does it work with?

Any endpoint that speaks the OpenAI chat-completions protocol, such as [OpenRouter](../openrouter/), [OpenAI](../openai/), [Ollama or a local server](../local-models/), and [Anthropic's](../anthropic/) Messages API.

## Does it need an account or a subscription?

Not with oclank. You bring a key for the endpoint you choose, or run a local model with none. The built-in `echo/echo` model needs neither.

## What does it cost?

oclank is free and open source, under the Apache 2.0 licence. A session costs what your endpoint charges for its tokens; see [Costs](../costs/).

## Where does it run?

Linux and macOS in v0.1.0, with a Windows beta to follow. See [Platform support](../platforms/).

## Is it safe to let it run unattended?

[Full-auto](../full-auto/) runs every command inside the operating system's sandbox, and a short list of actions asks in every mode. Read the [security model](../security/) for what that covers and where it stops.

## Can a repository change what the model is allowed to do?

Only to make it stricter. Your modes, rules and endpoints live outside the repository, and nothing in a repository, a skill or an instructions file can widen them. See [Permissions](../permissions/#what-a-repository-can-set).

## Does it read my CLAUDE.md?

oclank reads `AGENTS.md`. Copy or link another tool's instructions file to that name. [Coming from another tool](../coming-from/) has the rest.

## Where are my sessions kept?

On your machine, one file each. See [Privacy and data](../privacy/).

## How do I undo what it did?

`/undo` puts back the files the last turn changed, and `/diff` shows the working tree's changes.

## Something doesn't work. Where do I start?

Run `oclank doctor`, then see [Troubleshooting](../troubleshooting/).

## How do I report a security problem?

Privately; the [security model](../security/#reporting-a-vulnerability) says how.
