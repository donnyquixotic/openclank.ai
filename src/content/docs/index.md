---
title: OpenClank
description: A clean, practical, model-agnostic terminal coding harness, written in Rust.
template: splash
hero:
  tagline: A clean, practical, model-agnostic terminal coding harness, written in Rust.
  actions:
    - text: Get started
      link: /docs/getting-started/
      icon: right-arrow
    - text: Read the docs
      link: /docs/
      variant: minimal
---

OpenClank runs an agentic coding session in your terminal: plan, implement, review, fix and open a pull request, with the model you choose.

```sh
curl -fsSL https://oclank.ai/install.sh | sh
```

OpenClank is pre-release. The first release, v0.1.0, targets Linux and macOS.

## Any model

Use any endpoint that speaks the OpenAI chat-completions protocol, such as OpenRouter, OpenAI, Ollama or a local server, or Anthropic's Messages API. See [Models](/docs/models/).

## Safe by default

Four permission modes and your own rules decide what the model may do without asking, and nothing in a repository can widen them. In full-auto, commands run inside the operating system's sandbox. See [Permissions](/docs/permissions/) and [The sandbox](/docs/sandbox/).

## Every session is a record

Each session is one file of JSON lines. Continue it later, undo a turn's file changes, or read it from a script. See [Sessions](/docs/sessions/) and [Running without the interface](/docs/exec/).

## Open formats

Standing instructions are `AGENTS.md` files, skills are `SKILL.md` files, and tools come from Model Context Protocol servers. See [Instructions and skills](/docs/instructions-and-skills/), [Agents](/docs/agents/) and [MCP servers](/docs/mcp/).
