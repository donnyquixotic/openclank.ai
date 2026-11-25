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

## What OpenRouter receives

oclank sends OpenRouter the model requests of your sessions, with your key and the header `User-Agent: oclank/<version>`, and nothing else: no app name or site header, and no identifier for you or your machine. `oclank models refresh` asks for the public model list without your key.

OpenRouter passes each request on to the provider that runs the model. What each keeps is set by OpenRouter's terms and the privacy settings of your OpenRouter account, not by oclank. [Privacy and data](../privacy/) lists every connection oclank makes.

See [Models](../models/) for choosing a model per run, effort and roles.
