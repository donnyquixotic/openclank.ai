---
title: "OpenRouter"
description: "Use OpenRouter with OpenClank: the endpoint, the key and how models are named."
---

[OpenRouter](https://openrouter.ai) reaches many providers' models through one key. It's the first endpoint `openclank setup` offers.

## Set it up

When `openclank` first starts, or later with `openclank setup`, choose OpenRouter, and paste your key, or type `$OPENROUTER_API_KEY` to use that environment variable. Or add the endpoint yourself:

```toml
# ~/.config/openclank/config.toml
model = "openrouter/anthropic/claude-sonnet-5.6"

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

## Name a model

Name a model with your endpoint's name, then OpenRouter's own name for the model, which already has a slash in it: `openrouter/anthropic/claude-sonnet-5.6`.

## Prices and limits

The [model catalog](../model-catalog/#openrouter) lists the OpenRouter models OpenClank ships prices and limits for. `openclank models refresh` updates the list from OpenRouter. A model that isn't listed still works, with its cost shown as "price unknown".

## What OpenRouter receives

OpenClank sends OpenRouter the model requests of your sessions, with your key and the header `User-Agent: openclank/<version>`, and nothing else: no app name or site header, and no identifier for you or your computer. `openclank models refresh` asks for the public model list without your key.

OpenRouter passes each request on to the provider that runs the model. What each keeps is set by OpenRouter's terms and the privacy settings of your OpenRouter account, not by OpenClank. [Privacy and data](../privacy/) lists every connection OpenClank makes.

See [Models](../models/) for choosing a model per run, effort and roles.
