---
title: "Anthropic"
description: "Use Anthropic's API with OpenClank: the endpoint, the key and how models are named."
---

OpenClank talks to Anthropic's API over its own Messages protocol, not the OpenAI one.

## Set it up

Run `openclank setup`, choose Anthropic, and paste your key or give `$ANTHROPIC_API_KEY`. Or add the endpoint yourself:

```toml
# ~/.config/openclank/config.toml
[endpoints.anthropic]
protocol = "anthropic_messages"
base_url = "https://api.anthropic.com"
key = "keychain"
```

| Setting | Value |
| --- | --- |
| Protocol | `anthropic_messages` |
| Address | `https://api.anthropic.com` |
| Key | Required; `ANTHROPIC_API_KEY` is the usual variable |

## Naming a model

Your endpoint's name, then the model's name at Anthropic: `anthropic/<model>`. `/models` in a session lists the ones you can switch to, and the [model catalog](../model-catalog/#anthropic) lists the ones OpenClank ships prices and limits for.

See [Models](../models/) for choosing a model per run, effort and roles.
