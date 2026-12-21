---
title: "OpenAI"
description: "Use OpenAI's API with OpenClank: the endpoint, the key and how models are named."
---

OpenClank talks to OpenAI over its Responses API, which OpenAI's current models need in order to call tools.

## Set it up

Run `openclank setup`, choose OpenAI, and paste your key or give `$OPENAI_API_KEY`. Or add the endpoint yourself:

```toml
# ~/.config/openclank/config.toml
[endpoints.openai]
protocol = "openai_responses"
base_url = "https://api.openai.com/v1"
key = { env = "OPENAI_API_KEY" }
```

| Setting | Value |
| --- | --- |
| Protocol | `openai_responses` |
| Address | `https://api.openai.com/v1` |
| Key | Required; `OPENAI_API_KEY` is the usual variable |

Reasoning summaries are asked for by default, and shown with Output set to `verbose`. If OpenAI hasn't verified your organization for them, add `reasoning_summaries = false` to the endpoint to stop asking.

An `openai` endpoint written earlier with `protocol = "openai_compatible"` keeps using chat completions, where OpenAI's current models don't call tools, until you change that line or run setup again and choose OpenAI.

## Naming a model

Your endpoint's name, then the model's name at OpenAI: `openai/<model>`. `/model` in a session lists the ones you can switch to, each with its prices and context, and the [model catalog](../model-catalog/#openai) lists the ones OpenClank ships prices and limits for.

See [Models](../models/) for choosing a model per run, effort and roles.
