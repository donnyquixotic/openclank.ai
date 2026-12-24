---
title: Model catalog
description: The endpoints setup offers and the models OpenClank ships prices and limits for.
---

This page is written from the catalog the program ships, at revision `964269a` of the source. A model that isn't listed still works; see [Models](../models/#the-catalog) for how to give one a price and limits.

## Endpoints

The endpoints `openclank setup` offers:

| Endpoint | Protocol | Address | Key | Key variable |
| --- | --- | --- | --- | --- |
| OpenRouter | OpenAI-compatible | `https://openrouter.ai/api/v1` | Required | `OPENROUTER_API_KEY` |
| Anthropic | Anthropic Messages | `https://api.anthropic.com` | Required | `ANTHROPIC_API_KEY` |
| DeepSeek | OpenAI-compatible | `https://api.deepseek.com` | Required | `DEEPSEEK_API_KEY` |
| Google Gemini | OpenAI-compatible | `https://generativelanguage.googleapis.com/v1beta/openai` | Required | `GEMINI_API_KEY` |
| OpenAI | OpenAI Responses | `https://api.openai.com/v1` | Required | `OPENAI_API_KEY` |
| xAI | OpenAI Responses | `https://api.grok.com/v1` | Required | `XAI_API_KEY` |
| Fireworks AI | OpenAI-compatible | `https://api.fireworks.ai/inference/v1` | Required | `FIREWORKS_API_KEY` |
| Groq | OpenAI-compatible | `https://api.groq.com/openai/v1` | Required | `GROQ_API_KEY` |
| Hugging Face | OpenAI-compatible | `https://router.huggingface.co/v1` | Required | `HF_TOKEN` |
| Together AI | OpenAI-compatible | `https://api.together.ai/v1` | Required | `TOGETHER_API_KEY` |
| LM Studio | OpenAI-compatible | `http://127.0.0.1:1234/v1` | Optional | – |
| Ollama | OpenAI-compatible | `http://127.0.0.1:11434/v1` | Optional | – |
| A local server | OpenAI-compatible | `http://127.0.0.1:8080/v1` | Optional | – |
| Another OpenAI-compatible endpoint | OpenAI-compatible | You provide it | Required | – |
| Another Anthropic-compatible endpoint | Anthropic Messages | You provide it | Required | – |

## Models

Prices are US dollars per million tokens. Where a model has no cache price, cached tokens are charged at its input price. Where Notes give a higher price over a number of input tokens, a request whose input, cached tokens included, is over it is charged at the higher prices for the whole request. Context and max output are in tokens.

### OpenRouter

| Model | Name | Context | Max output | Input price | Output price | Cache read | Cache write | Images | Effort | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `anthropic/claude-sonnet-5.6` | Claude Sonnet 5.6 | 1,000,000 | 128,000 | $2 | $10 | $0.1 | $2.5 | Yes | Yes | Recommended |
| `anthropic/claude-sonnet-5.5` | Claude Sonnet 5.5 | 1,000,000 | 128,000 | $2 | $10 | $0.1 | $2.5 | Yes | Yes |  |
| `anthropic/claude-opus-5.6` | Claude Opus 5.6 | 1,000,000 | 128,000 | $4 | $20 | $0.2 | $5 | Yes | Yes |  |
| `anthropic/claude-opus-5.5` | Claude Opus 5.5 | 1,000,000 | 128,000 | $4 | $20 | $0.2 | $5 | Yes | Yes |  |
| `anthropic/claude-haiku-5.5` | Claude Haiku 5.5 | 1,000,000 | 128,000 | $0.1 | $0.5 | $0.01 | $0.125 | Yes | Yes | Over 100,000 input tokens: $0.5 in, $2.5 out |
| `openai/gpt-6.2-sol` | GPT-6.2 Sol | 1,050,000 | 128,000 | $2 | $10 | $0.1 | $2.5 | Yes | Yes | Over 272,000 input tokens: $4 in, $15 out |
| `openai/gpt-6.1-sol` | GPT-6.1 Sol | 1,050,000 | 128,000 | $2 | $10 | $0.1 | $2.5 | Yes | Yes | Over 272,000 input tokens: $4 in, $15 out |
| `openai/gpt-6.3-astra` | GPT-6.3 Astra | 1,050,000 | 128,000 | $8 | $40 | $0.4 | $10 | Yes | Yes | Over 272,000 input tokens: $16 in, $60 out |
| `openai/gpt-6.1-terra` | GPT-6.1 Terra | 1,050,000 | 128,000 | $1 | $5 | $0.05 | $1.25 | Yes | Yes | Over 272,000 input tokens: $2 in, $7.5 out |
| `google/gemini-4-carbon` | Gemini 4 Carbon | 1,048,576 | 65,536 | $4 | $20 | $0.2 | – | Yes | Yes |  |
| `deepseek/deepseek-v4.1-flash` | DeepSeek V4.1 Flash | 1,048,576 | 384,000 | $0.13 | $0.59 | $0.002 | – | Yes | Yes | Open weights |
| `z-ai/glm-5.3` | GLM 5.3 | 1,048,576 | 131,072 | $0.0774 | $1.554 | $0.0765 | – | No | Yes | Open weights |

### OpenAI

| Model | Name | Context | Max output | Input price | Output price | Cache read | Cache write | Images | Effort | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `gpt-6.2-sol` | GPT-6.2 Sol | 1,050,000 | 128,000 | $2 | $10 | $0.1 | $2.5 | Yes | Yes | Recommended; Over 272,000 input tokens: $4 in, $15 out |
| `gpt-6.1-sol` | GPT-6.1 Sol | 1,050,000 | 128,000 | $2 | $10 | $0.1 | $2.5 | Yes | Yes | Over 272,000 input tokens: $4 in, $15 out |
| `gpt-6.3-astra` | GPT-6.3 Astra | 1,050,000 | 128,000 | $8 | $40 | $0.4 | $10 | Yes | Yes | Over 272,000 input tokens: $16 in, $60 out |
| `gpt-6.1-terra` | GPT-6.1 Terra | 1,050,000 | 128,000 | $1 | $5 | $0.05 | $1.25 | Yes | Yes | Over 272,000 input tokens: $2 in, $7.5 out |
| `gpt-6-luna` | GPT-6 Luna | 1,050,000 | 128,000 | $0.1 | $0.5 | $0.01 | $0.125 | Yes | Yes | Over 272,000 input tokens: $0.2 in, $0.75 out |

### Anthropic

| Model | Name | Context | Max output | Input price | Output price | Cache read | Cache write | Images | Effort | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `claude-sonnet-5-6` | Claude Sonnet 5.6 | 1,000,000 | 128,000 | $2 | $10 | $0.1 | $2.5 | Yes | Yes | Recommended |
| `claude-sonnet-5-5` | Claude Sonnet 5.5 | 1,000,000 | 128,000 | $2 | $10 | $0.1 | $2.5 | Yes | Yes |  |
| `claude-opus-5-6` | Claude Opus 5.6 | 1,000,000 | 128,000 | $4 | $20 | $0.2 | $5 | Yes | Yes |  |
| `claude-opus-5-5` | Claude Opus 5.5 | 1,000,000 | 128,000 | $4 | $20 | $0.2 | $5 | Yes | Yes |  |
| `claude-haiku-5-5` | Claude Haiku 5.5 | 1,000,000 | 128,000 | $0.1 | $0.5 | $0.01 | $0.125 | Yes | Yes | Over 100,000 input tokens: $0.5 in, $2.5 out |

### Google Gemini

| Model | Name | Context | Max output | Input price | Output price | Cache read | Cache write | Images | Effort | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `gemini-4-carbon` | Gemini 4 Carbon | 1,048,576 | 65,536 | $4 | $20 | $0.2 | – | Yes | Yes | Recommended |
| `gemini-4-hydrogen` | Gemini 4 Hydrogen | 1,048,576 | 65,536 | $1.5 | $7.5 | $0.075 | – | Yes | Yes |  |
| `gemini-3.8-flash` | Gemini 3.8 Flash | 1,048,576 | 65,536 | $1.5 | $7.5 | $0.15 | – | Yes | Yes |  |

### DeepSeek

| Model | Name | Context | Max output | Input price | Output price | Cache read | Cache write | Images | Effort | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `deepseek-v4-pro` | DeepSeek V4 Pro | 1,048,576 | 393,216 | $0.66 | $1.98 | $0.022 | – | No | Yes | Open weights |
| `deepseek-flash` | DeepSeek V4.1 Flash 1214 | 1,048,576 | 393,216 | $0.15 | $0.6 | $0.003 | – | Yes | Yes | Recommended; Open weights |
