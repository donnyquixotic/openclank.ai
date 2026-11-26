---
title: Model catalog
description: The endpoints setup offers and the models OpenClank ships prices and limits for.
---

This page is written from the catalog the program ships, at revision `2372401` of the source. A model that isn't listed still works; see [Models](../models/#the-catalog) for how to give one a price and limits.

## Endpoints

The endpoints `openclank setup` offers:

| Endpoint | Protocol | Address | Key | Key variable |
| --- | --- | --- | --- | --- |
| OpenRouter | OpenAI-compatible | `https://openrouter.ai/api/v1` | Required | `OPENROUTER_API_KEY` |
| OpenAI | OpenAI-compatible | `https://api.openai.com/v1` | Required | `OPENAI_API_KEY` |
| Anthropic | Anthropic Messages | `https://api.anthropic.com` | Required | `ANTHROPIC_API_KEY` |
| A local server | OpenAI-compatible | `http://127.0.0.1:8080/v1` | Optional | – |
| Ollama | OpenAI-compatible | `http://127.0.0.1:11434/v1` | Optional | – |
| Another OpenAI-compatible endpoint | OpenAI-compatible | You give it | Required | – |

## Models

Prices are US dollars per million tokens. Where a model has no cache price, cached tokens are charged at its input price. Context and max output are in tokens.

### OpenRouter

| Model | Name | Context | Max output | Input price | Output price | Cache read | Cache write | Images | Effort | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic/claude-sonnet-5.5` | Claude Sonnet 5.5 | 1,000,000 | 128,000 | $2 | $10 | $0.1 | $2.5 | Yes | Yes | Recommended |
| `anthropic/claude-opus-5.5` | Claude Opus 5.5 | 1,000,000 | 128,000 | $4 | $20 | $0.2 | $5 | Yes | Yes |  |
| `anthropic/claude-haiku-5.5` | Claude Haiku 5.5 | 1,000,000 | 128,000 | $0.1 | $0.5 | $0.01 | $0.125 | Yes | Yes |  |
| `openai/gpt-6.1-sol` | GPT-6.1 Sol | 1,050,000 | 128,000 | $2 | $10 | $0.1 | $2.5 | Yes | Yes |  |
| `openai/gpt-6.1-terra` | GPT-6.1 Terra | 1,050,000 | 128,000 | $1 | $5 | $0.05 | $1.25 | Yes | Yes |  |
| `google/gemini-4-argon` | Gemini 4 Argon | 1,048,576 | 943,718 | $2 | $10 | $0.1 | $0.1875 | Yes | Yes |  |
| `deepseek/deepseek-v4.1-flash` | DeepSeek V4.1 Flash | 1,048,576 | 943,718 | $0.045 | $0.5 | $0.012 | – | Yes | Yes | Open weights |
| `z-ai/glm-5.3` | GLM 5.3 | 1,048,576 | 943,718 | $0.08 | $3.6 | $0.076 | – | No | Yes | Open weights |

### OpenAI

| Model | Name | Context | Max output | Input price | Output price | Cache read | Cache write | Images | Effort | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `gpt-6.1-sol` | GPT-6.1 Sol | 1,050,000 | 128,000 | $2 | $10 | $0.1 | $2.5 | Yes | Yes | Recommended |
| `gpt-6.1-terra` | GPT-6.1 Terra | 1,050,000 | 128,000 | $1 | $5 | $0.05 | $1.25 | Yes | Yes |  |
| `gpt-6-luna` | GPT-6 Luna | 1,050,000 | 128,000 | $0.1 | $0.5 | $0.01 | $0.125 | Yes | Yes |  |

### Anthropic

| Model | Name | Context | Max output | Input price | Output price | Cache read | Cache write | Images | Effort | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `claude-sonnet-5-5` | Claude Sonnet 5.5 | 1,000,000 | 128,000 | $2 | $10 | $0.1 | $2.5 | Yes | Yes | Recommended |
| `claude-opus-5-5` | Claude Opus 5.5 | 1,000,000 | 128,000 | $4 | $20 | $0.2 | $5 | Yes | Yes |  |
| `claude-haiku-5-5` | Claude Haiku 5.5 | 1,000,000 | 128,000 | $0.1 | $0.5 | $0.01 | $0.125 | Yes | Yes |  |
