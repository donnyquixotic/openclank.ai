---
title: "OpenRouter"
description: "Use OpenRouter with oclank: the endpoint, the key and how models are named."
---

[OpenRouter](https://openrouter.ai) reaches many providers' models through one key. It's the first endpoint `oclank setup` offers.

## Set it up

Run `oclank setup`, choose OpenRouter, and paste your key or give `$OPENROUTER_API_KEY`. Or add the endpoint yourself:

```toml
# ~/.config/oclank/config.toml
model = "openrouter/anthropic/claude-sonnet-5.5"

[endpoints.openrouter]
protocol = "openai_compatible"
base_url = "https://openrouter.ai/api/v1"
key = "keychain"
```

| Setting | Value |
| --- | --- |
| Protocol | `openai_compatible` |
| Address | `https://openrouter.ai/api/v1` |
| Key | Required; `OPENROUTER_API_KEY` is the usual variable |

## Naming a model

A model is your endpoint's name, then OpenRouter's own name for the model, which already has a slash in it: `openrouter/anthropic/claude-sonnet-5.5`.

## Prices and limits

The [model catalog](../model-catalog/#openrouter) lists the OpenRouter models oclank ships prices and limits for. `oclank models refresh` updates the list from OpenRouter. A model that isn't listed still works, with its cost shown as "price unknown".

See [Models](../models/) for choosing a model per run, effort and roles.
