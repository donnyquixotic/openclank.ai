---
title: "Models"
description: "Endpoints and keys, the model catalog and its prices, effort, roles and local models."
---

OpenClank works with any endpoint that speaks the OpenAI chat-completions protocol, such as OpenRouter, OpenAI, Ollama or a local server, and with Anthropic's Messages API. A model is named `endpoint/model`: your name for the endpoint, then the model's name there.

## Endpoints

`openclank setup` adds one for you. In `config.toml` an endpoint looks like this:

```toml
model = "openrouter/anthropic/claude-sonnet-5.5"

[endpoints.openrouter]
protocol = "openai_compatible"
base_url = "https://openrouter.ai/api/v1"
key = "keychain"

[endpoints.local]
protocol = "openai_compatible"
base_url = "http://127.0.0.1:8080/v1"
```

| Key | What it does |
| --- | --- |
| `protocol` | `openai_compatible` or `anthropic_messages` |
| `base_url` | Where requests go |
| `key` | `"keychain"` for the system keychain, `"file"` for a file only you can read beside the configuration, or `{ env = "NAME" }` for an environment variable; leave it out for a server that takes no key |

A key is never written into `config.toml`, never shown on screen, and never sent to a command: the variables that hold keys are left out of every command's environment.

`echo/echo` is built in: it repeats what you send, needs no endpoint, and costs nothing.

## Choosing a model

| Where | Chooses |
| --- | --- |
| `model` in `config.toml` | The default |
| `OPENCLANK_MODEL` | Over the default, for a shell or a script |
| `--model` on `openclank exec` | Over both, for one run |
| `/model` in a session | From the next turn on |

`/models` lists the models you can switch to, each with its price per million tokens and its context. `/model` opens the same list to pick from; `/model <name>` switches at once, and Tab completes the name.

## The catalog

OpenClank ships with a catalog of models: their prices, context, output limit, and whether they take images, tools and an effort level. It's what shows cost and sizes compaction. `openclank models refresh` updates OpenRouter's list from OpenRouter.

A model that isn't in the catalog still works; its cost shows as "price unknown". To give it a price and limits, add an entry:

```toml
[[models]]
endpoint = "local"
model = "qwen3-coder"
name = "Qwen3 Coder"
context = 131072
max_output = 32768
prices = { input = "0", output = "0" }
tools = true
```

## Effort

For a model that reasons, `effort` sets how hard: `low`, `medium`, `high` or `max`. Leave it out for the model's own default. Set it in `config.toml` or in `/config`, where it applies from the next turn.

## Roles

Some work can use a different model from the session's:

```toml
[roles]
planner = "openrouter/anthropic/claude-opus-5.5"
reviewer = "openrouter/openai/gpt-6.1-sol"
agents = "local/qwen3-coder"
```

| Role | Used for |
| --- | --- |
| `planner` | `/plan`, until the plan is accepted or the mode changes |
| `reviewer` | The reviewer agent, unless it names a model of its own |
| `agents` | Every other agent without a model of its own |

A role left out falls back: the reviewer to the agents model, then to the session's model; the planner and agents to the session's model. `/config` shows what each falls back to.

## Local models

Ollama and servers such as llama.cpp or vLLM speak the OpenAI protocol. Choose "Ollama" or "A local server" in `openclank setup`, or add an endpoint with its `base_url` and no key. Pick a model that supports tool calls, and give it enough context: Ollama's default context is small, so set `OLLAMA_CONTEXT_LENGTH` for its server.
