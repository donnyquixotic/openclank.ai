---
title: "OpenAI"
description: "Use OpenAI's API with OpenClank: the endpoint, the key and how models are named."
---

OpenClank talks to OpenAI's API over the chat-completions protocol.

## Set it up

Run `openclank setup`, choose OpenAI, and paste your key or give `$OPENAI_API_KEY`. Or add the endpoint yourself:

```toml
# ~/.config/openclank/config.toml
[endpoints.openai]
protocol = "openai_compatible"
base_url = "https://api.openai.com/v1"
key = { env = "OPENAI_API_KEY" }
```

| Setting | Value |
| --- | --- |
| Protocol | `openai_compatible` |
| Address | `https://api.openai.com/v1` |
| Key | Required; `OPENAI_API_KEY` is the usual variable |

## Naming a model

Your endpoint's name, then the model's name at OpenAI: `openai/<model>`. `/models` in a session lists the ones you can switch to, and the [model catalog](../model-catalog/#openai) lists the ones OpenClank ships prices and limits for.

See [Models](../models/) for choosing a model per run, effort and roles.
