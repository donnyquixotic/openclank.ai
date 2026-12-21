---
title: "Ollama, LM Studio and local servers"
description: "Run OpenClank against Ollama, LM Studio, llama.cpp, vLLM or any other server on your own machine."
---

A local server costs nothing per token, and most need no key; setup asks, and an empty answer means none. Ollama, LM Studio, llama.cpp and vLLM all speak the OpenAI chat-completions protocol. Pick a model that supports tool calls: without them a session can't read, edit or run anything.

## Set it up

Run `openclank setup` and choose "Ollama", "LM Studio" or "A local server". Setup asks the server which models it serves, and lists them to pick by number; you can also type a name it didn't list. A server that can't say, or lists none, leaves you to type the name. Or add the endpoint yourself, with its address and no key:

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

## Choosing a model that works

- **Context.** Ollama's default context is small. Set `OLLAMA_CONTEXT_LENGTH` for its server.

## Giving it limits and a price

Setup writes a catalog entry for the model you name. A local model added by hand isn't in the catalog, so it [starts with assumed limits](../models/#the-catalog), a context of 32,768 tokens among them, which may not be what your server gives it. Its turns cost nothing: the status line shows its tokens. To give it its real limits, add an entry:

```toml
[[models]]
endpoint = "local"
model = "qwen3-coder"
name = "Qwen3 Coder"
context = 131072
max_output = 32768
prices = { input = "0", output = "0" }
images = false
tools = true
reasoning = "none"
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
