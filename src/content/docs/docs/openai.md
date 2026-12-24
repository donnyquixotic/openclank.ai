---
title: "OpenAI"
description: "Use OpenAI's API with OpenClank: the endpoint, the key and how models are named."
---

This page shows how to set up OpenAI's API as an endpoint and how to name its models. OpenClank talks to OpenAI over its Responses API, which OpenAI's current models need to call tools.

## Set it up

When `openclank` first starts, or later with `openclank setup`, choose OpenAI, and paste your key, or type `$OPENAI_API_KEY` to use that environment variable. Or add the endpoint yourself:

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

Today OpenClank reaches OpenAI with an API key. Signing in with a ChatGPT plan is planned and isn't available yet.

OpenClank asks for reasoning summaries by default, and shows them when [Output](../sessions/#output) is set to `verbose`. If OpenAI hasn't verified your organization for them, add `reasoning_summaries = false` to the endpoint to stop asking.

An `openai` endpoint with `protocol = "openai_compatible"` uses chat completions, where OpenAI's current models don't call tools. To use the Responses API, change that line to `protocol = "openai_responses"`, or run setup again and choose OpenAI.

## Name a model

Name a model with your endpoint's name, then the model's name at OpenAI: `openai/<model>`. In a session, `/model` lists the models you can switch to, each with its prices and context, and the [model catalog](../model-catalog/#openai) lists the models OpenClank ships prices and limits for.

See [Models](../models/) for choosing a model per run, effort and roles.
