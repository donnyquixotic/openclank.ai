---
title: "Ollama, LM Studio and local servers"
description: "Run OpenClank against Ollama, LM Studio, llama.cpp, vLLM or any other server on your own computer."
---

This page shows how to run OpenClank against a model server on your own computer. A local server costs nothing per token, and most need no key: setup asks for one, and an empty answer means none. Ollama, LM Studio, llama.cpp and vLLM all speak the OpenAI chat-completions protocol. Pick a model that supports tool calls: without them a session can't read, edit or run anything.

To try OpenClank with no server at all, use the built-in `echo/echo` model, which needs no endpoint: [Try it without an account](../recipes/#try-it-without-an-account) in Recipes has the command.

## Set it up

When `openclank` first starts, or later with `openclank setup`, choose "Ollama", "LM Studio" or "A local server". Setup asks the server which models it serves, and lists them. Pick one by number, or type a name it didn't list. If the server can't say, or lists none, type the name. Or add the endpoint yourself, with its address and no key:

```toml
# ~/.config/openclank/config.toml
[endpoints.ollama]
protocol = "openai_compatible"
base_url = "http://127.0.0.1:11434/v1"

[endpoints.local]
protocol = "openai_compatible"
base_url = "http://127.0.0.1:8080/v1"
```

| Server | The address setup offers |
| --- | --- |
| Ollama | `http://127.0.0.1:11434/v1` |
| LM Studio | `http://127.0.0.1:1234/v1` |
| A local server, such as llama.cpp or vLLM | `http://127.0.0.1:8080/v1` |

Setup shows the address in its question, as in `Base URL [http://127.0.0.1:11434/v1]:`. Press Enter to use it, or type the address your server listens at.

## Choose a model that works

**Context.** Ollama's default context is small. Set `OLLAMA_CONTEXT_LENGTH` for its server.

## Give a model its limits and a price

Setup writes a catalog entry for the model you name. A local model you add by hand isn't in the catalog, so it [starts with assumed limits](../models/#the-catalog), a context of 32,768 tokens among them, which may not be what your server gives it. Its turns cost nothing, so the status line shows its tokens. To give it its real limits, add an entry to `config.toml` that names the endpoint and the model:

```toml
[[models]]
endpoint = "local"
model = "qwen3-coder"
context = 131072
max_output = 32768
prices = { input = "0", output = "0" }
```

[The catalog](../models/#the-catalog) in Models says what each key does and lists the other keys.

## Use a local model for agents

A local model suits the [`agents` role](../models/#roles), which keeps exploring and other delegated work off your paid endpoint:

```toml
[roles]
agents = "local/qwen3-coder"
```
