---
title: "FAQ"
description: "Short answers to the questions people ask first."
---

This page gives short answers to the questions people ask first. Most answers link to the page that has the detail.

## What is OpenClank?

A coding harness for your terminal. You start `openclank` in a project's folder and ask for what you want; the model reads the code, edits files and runs commands there, as your permissions allow.

## Which models does it work with?

Any endpoint that speaks the OpenAI chat-completions protocol, such as [OpenRouter](../openrouter/), Google Gemini, DeepSeek, Fireworks AI, Groq, Hugging Face, Together AI, [Ollama, LM Studio or a local server](../local-models/); OpenAI's Responses API, as [OpenAI](../openai/) and xAI offer it; and any endpoint that speaks [Anthropic's](../anthropic/) Messages protocol. Setup, which the first `openclank` starts and `openclank setup` runs again, offers each of these by name; see [Models](../models/#what-setup-offers).

## Does it need an account or a subscription?

Not for OpenClank itself. You bring an API key for the endpoint you choose, or run a local model with none. The built-in `echo/echo` model needs neither.

## What does it cost?

OpenClank is free and open source, under the Apache 2.0 license, and so is this documentation. A session costs what your endpoint charges for its tokens; see [Costs](../costs/).

## Where does it run?

Linux, macOS and Windows, with sandboxed auto on all three. See [Platform support](../platforms/).

## Does it collect telemetry?

No. OpenClank sends nothing to its authors: no analytics, no crash reports, no update check, no account. It connects to the model endpoint you chose, to pages the model fetches, to any remote MCP server you configured, to OpenRouter's public model list when you ask for a refresh, and, while you have the phone remote on, to the relay you run for it. Your endpoint's provider sees what a session sends it, under its own terms. [Privacy and data](../privacy/) lists every connection.

## Can it run several agents at once?

Yes. The model can hand tasks to [agents](../agents/) in the background, six at once by default. They work in your folder, beside each other, and `/tasks` follows them.

## Is it safe to let it run unattended?

[Auto mode](../auto/) runs commands inside the operating system's sandbox, and a short list of actions asks in every mode. What you approve, and what your own rules let leave the sandbox, such as the Git commands an [autonomy switch](../permissions/#autonomy-switches) allows, runs outside it, as you. Read the [security model](../security/) for what that covers and where it stops.

## Can a project change what the model is allowed to do?

Only to make it stricter. Your modes, rules and endpoints live outside the project, and nothing in a project, a skill or an instructions file can widen them. See [Permissions](../permissions/#what-a-repository-can-set).

## Can I use it from my phone?

Yes. `/remote` shows a running session in your phone's browser, paired once with a QR code and encrypted end to end through a relay you run, on your own server or behind a tunnel. It's off until you turn it on. See [From your phone](../remote/). Over your home network, an SSH app reaches a session with no relay at all: [Over SSH at home](../remote-ssh/).

## Where are my sessions kept?

On your computer, one file each. [Where they live](../session-records/#where-they-live) has the path on each system, and [Privacy and data](../privacy/) says what they hold.

## How do I undo what it did?

`/undo` puts back the files the last turn changed, and `/diff` shows the working tree's changes.

## Something doesn't work. Where do I start?

Run `openclank doctor`, then see [Troubleshooting](../troubleshooting/). If that doesn't settle it, write to [support@openclank.ai](mailto:support@openclank.ai).

## Where do I report a bug?

Once the repository is public, at the first release, report a bug in its issues on GitHub, which have a form for a bug report, and include the output of `openclank --version` and of `openclank doctor`. Until then, or if you have no GitHub account, send the same to [support@openclank.ai](mailto:support@openclank.ai). [Reporting a problem](../troubleshooting/#reporting-a-problem) says what else helps, and what a session's file holds. A security problem never goes in a public issue: report it [privately](../security/#reporting-a-vulnerability).

## When is the first release?

v1.0.0 is coming in December 2026. The source repository becomes public then, and [@OpenClank on X](https://x.com/OpenClank) will announce it.

## How do I report a security problem?

Privately; the [security model](../security/#reporting-a-vulnerability) says how.
