---
title: "Ollama, LM Studio and local servers"
description: "Run OpenClank against Ollama, LM Studio, llama.cpp, vLLM or any other server on your own machine."
---

A local server needs no key and costs nothing per token. Ollama, LM Studio, llama.cpp and vLLM all speak the OpenAI chat-completions protocol, which is all OpenClank needs.

## Set it up

Run `openclank setup` and choose "Ollama", "LM Studio" or "A local server". Or add the endpoint yourself, with its address and no key:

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

## Choosing a model that works

- **Tool calls.** The model has to support them; a session can't read, edit or run anything without.
- **Context.** Ollama's default context is small. Set `OLLAMA_CONTEXT_LENGTH` for its server.

## Giving it limits and a price

A local model isn't in the catalog, so its cost shows as "price unknown" and OpenClank doesn't know its context. Add an entry:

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

## Using it for the side work

A local model suits the [`agents` role](../models/#roles), which keeps exploring and other delegated work off your paid endpoint:

```toml
[roles]
agents = "local/qwen3-coder"
```

## Trying OpenClank with no server at all

`echo/echo` is built in: it repeats what you send, needs no endpoint and costs nothing.

```sh
openclank exec --model echo/echo "Hello."
```
