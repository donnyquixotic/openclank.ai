---
title: "Models"
description: "Endpoints and keys, the providers setup offers, other gateways and coding plans, the model catalog, effort and roles."
---

OpenClank works with three kinds of endpoint:

- Any endpoint that speaks the OpenAI chat-completions protocol, such as OpenRouter, Groq, Ollama or a local server.
- OpenAI's Responses API, as OpenAI and xAI offer it.
- Any endpoint that speaks Anthropic's Messages protocol, Anthropic's own included.

You name a model as `endpoint/model`: your name for the endpoint, then the model's name there.

## Endpoints

`openclank setup` adds an endpoint for you. In `config.toml`, an endpoint looks like this:

```toml
model = "openrouter/anthropic/claude-sonnet-5.5"

[endpoints.openrouter]
protocol = "openai_compatible"
base_url = "https://openrouter.ai/api/v1"
key = "keychain"

[endpoints.local]
protocol = "openai_compatible"
base_url = "http://127.0.0.1:8080/v1"
```

| Key | What it does |
| --- | --- |
| `protocol` | `openai_compatible` for chat completions, `openai_responses` for OpenAI's Responses API, or `anthropic_messages` |
| `base_url` | Where requests go |
| `key` | `"keychain"` for the system keychain; `"file"` for a file only you can read, in the configuration's `keys` folder; or `{ env = "NAME" }` for an environment variable. Leave it out for a server that takes no key |
| `dialect` | Setup writes it for some providers. It says how their protocol differs, such as how effort is requested. Leave it as setup wrote it |
| `reasoning_summaries` | For `openai_responses`: `false` stops asking for summaries of the model's reasoning, for an organization OpenAI hasn't verified. When the key is absent, OpenClank asks for summaries |

OpenClank never writes a key into `config.toml`, never shows it on screen, and never sends it to a command: it leaves the variables that hold keys out of every command's environment.

`echo/echo` is built in: it repeats what you send, needs no endpoint, and costs nothing.

## What setup offers

`openclank setup` lists these choices, numbered in this order, each with its address filled in. The first, OpenRouter, is the default:

| Choice | Protocol | Address | Key |
| --- | --- | --- | --- |
| 1. [OpenRouter](../openrouter/) | OpenAI-compatible | `https://openrouter.ai/api/v1` | `OPENROUTER_API_KEY` |
| 2. [Anthropic](../anthropic/) | Anthropic Messages | `https://api.anthropic.com` | `ANTHROPIC_API_KEY` |
| 3. DeepSeek | OpenAI-compatible | `https://api.deepseek.com` | `DEEPSEEK_API_KEY` |
| 4. Google Gemini | OpenAI-compatible | `https://generativelanguage.googleapis.com/v1beta/openai` | `GEMINI_API_KEY` |
| 5. [OpenAI](../openai/) | OpenAI Responses | `https://api.openai.com/v1` | `OPENAI_API_KEY` |
| 6. xAI | OpenAI Responses | `https://api.grok.com/v1` | `XAI_API_KEY` |
| 7. Fireworks AI | OpenAI-compatible | `https://api.fireworks.ai/inference/v1` | `FIREWORKS_API_KEY` |
| 8. Groq | OpenAI-compatible | `https://api.groq.com/openai/v1` | `GROQ_API_KEY` |
| 9. Hugging Face | OpenAI-compatible | `https://router.huggingface.co/v1` | `HF_TOKEN` |
| 10. Together AI | OpenAI-compatible | `https://api.together.ai/v1` | `TOGETHER_API_KEY` |
| 11. [LM Studio](../local-models/) | OpenAI-compatible | `http://127.0.0.1:1234/v1` | Optional |
| 12. [Ollama](../local-models/) | OpenAI-compatible | `http://127.0.0.1:11434/v1` | Optional |
| 13. [A local server](../local-models/) | OpenAI-compatible | `http://127.0.0.1:8080/v1` | Optional |
| 14. Another OpenAI-compatible endpoint | OpenAI-compatible | You enter it | Required |
| 15. Another Anthropic-compatible endpoint | Anthropic Messages | You enter it | Required |

Each choice uses the API its provider recommends: the Responses API for OpenAI and xAI, and the Messages API for Anthropic. The providers that host open-weight models and the servers on your computer use chat completions, their main API, as Google Gemini and DeepSeek do at their OpenAI-compatible addresses; so does an endpoint whose address you enter.

OpenClank's catalog lists no models for xAI or for the four providers that host open-weight models, so setup asks for the model's name, as its provider spells it. The model's price shows as unknown until you [give it one](#the-catalog).

The variable in the Key column is the one setup suggests if you don't want to paste the key.

## Choose a model

| Where | What it sets |
| --- | --- |
| `model` in `config.toml` | The default model |
| `OPENCLANK_MODEL` | A model that overrides the default, for a shell or a script |
| `--model`, on `openclank` or `openclank exec` | A model that overrides both, for one session or one run |
| `/model` in a session | The session's model, from the next turn on |

`/model` opens a list of the models you can switch to, with the one in use marked. Beside each name it shows the prices per million tokens, input then output; the context, such as `200k` or `1M`; and `recommended` for the model the catalog recommends for its endpoint. A model without a known price shows no price, and a narrow terminal drops columns from the right. `/model <name>` switches at once, and Tab completes the name.

### Setup in a session

`/setup` adds an endpoint and a model, or changes a key, without leaving the session. [Setup's questions](../quickstart/#2-set-up-a-model) replace the session's screen: the ones `openclank setup` asks at the terminal, without the Context7 question. Once setup has saved, the same session opens again on the model you just set up, with everything in it as it was, and says so:

```text
Set up openrouter/<model>; this session now runs on it. /model switches back.
```

Ctrl+C, Ctrl+D or Esc at a question ends setup and saves nothing. The session comes back unchanged, under a line that says why, such as "setup: the input ended; nothing was saved".

`/setup` asks for a key, so it runs only at the computer: from a [paired phone](../remote/) it says "/setup asks for a key at the computer's terminal; run it there." While a turn, an agent or a background command runs, or a message waits to be sent, it says "Wait until no turn, agent or background command runs and no message waits to be sent, or stop them, then /setup again."

## The catalog

OpenClank ships with a catalog of models: their prices, context, output limit, and whether they take images, tool calls and an effort level. OpenClank uses it to show cost and to size compaction. `openclank models refresh` updates the catalog's OpenRouter models from OpenRouter.

A model that isn't in the catalog still works. It starts with what OpenClank assumes of a model it doesn't know: a context of 32,768 tokens, an output limit of 8,192 tokens, tool calls, no images, no effort level and no price, so its cost shows as "price unknown". One line says so in the session's first lines, in `openclank doctor`, and on `openclank exec`'s standard error, where it follows `openclank:` and the name is in backticks:

```text
far/stub isn't in the catalog, so it runs with 32768 tokens of context and 8192 of output, no images or reasoning, and price unknown; a [[models]] entry in config.toml describes it
```

To give it a price and its real limits, add an entry:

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

| Key | What it says |
| --- | --- |
| `endpoint`, `model` | The model the entry describes, as your endpoint's name and the model's name there. Only these two are required |
| `name` | The name shown for it; the model's own name when left out |
| `context`, `max_output` | Its context and the most it writes in one reply, in tokens |
| `prices` | Dollars per million tokens, as strings: `input` and `output`, and `cache_read` and `cache_write` where the endpoint charges for them. Left out, the price is unknown |
| `images` | Whether it takes images |
| `tools` | Whether it takes tool calls |
| `reasoning` | How it's told how hard to reason: `"none"`, `"effort"` for an effort level, or `"budget"` for a token budget |

A key left out of an entry gets the assumed value listed earlier in this section.

A request asks for at most 128,000 tokens of output: less where the model's `max_output` is lower, and never more than a quarter of its context.

## Effort

For a model that reasons, `effort` sets how hard it reasons: `low`, `medium`, `high` or `max`. Leave it out for the model's own default. Set the default in `config.toml` or in `/config`; `/effort` changes it for the running session. Either change applies from the next turn, and the status line shows the level beside the model.

## Roles

Some work can use a different model from the session's:

```toml
[roles]
planner = "openrouter/anthropic/claude-opus-5.5"
reviewer = "openrouter/openai/gpt-6.1-sol"
agents = "local/qwen3-coder"
judge = "openrouter/anthropic/claude-haiku-5.5"
```

| Role | Used for |
| --- | --- |
| `planner` | `/plan`, until the plan is accepted or the mode changes |
| `reviewer` | The reviewer agent, unless it names a model of its own |
| `agents` | Every other agent without a model of its own |
| `judge` | Checking a [goal](../sessions/#goals)'s condition after each turn |

A role left out falls back: the reviewer to the agents model, then to the session's model; the planner, agents and judge to the session's model. `/config` shows what the planner, reviewer and agents fall back to.

## Local models

Ollama, LM Studio and servers such as llama.cpp or vLLM speak the OpenAI protocol. Choose "Ollama", "LM Studio" or "A local server" in `openclank setup`, or add an endpoint with its `base_url` and no key. Pick a model that supports tool calls, and give it enough context: Ollama's default context is small, so set `OLLAMA_CONTEXT_LENGTH` for its server.

More in [Ollama, LM Studio and local servers](../local-models/).

## Open-weight models and their makers' gateways

OpenRouter already carries most open-weight models, among them Qwen, Mistral, GLM, DeepSeek, Kimi and MiniMax, so one OpenRouter key reaches them. Use a maker's own gateway when its price is lower, when you have a subscription with that maker, or to keep your traffic with one provider. Add one in setup as "Another OpenAI-compatible endpoint" or "Another Anthropic-compatible endpoint".

:::note[To be confirmed before release]
None of these gateways has been tried with OpenClank yet. The addresses are as each provider documented them in November 2026, and in December 2026 each of the five written out here answered a request without a key by asking for one. Check the provider's own page before relying on one.
:::

| Gateway | Address | Protocol | Notes |
| --- | --- | --- | --- |
| Moonshot (Kimi) | `https://api.moonshot.ai/v1` | OpenAI-compatible; an Anthropic-compatible address too | [Kimi's API key documentation](https://platform.kimi.ai/docs/get-your-api-key) |
| MiniMax | `https://api.minimax.io/anthropic` | Anthropic-compatible | [MiniMax's Anthropic-compatible API documentation](https://platform.minimax.io/docs/api-reference/text-anthropic-api) |
| Z.ai (GLM) | `https://api.z.ai/api/paas/v4` | OpenAI-compatible | |
| Mistral | `https://api.mistral.ai/v1` | OpenAI-compatible | |
| Alibaba Model Studio (Qwen) | An address of your own workspace, ending `/compatible-mode/v1` | OpenAI-compatible | The address contains your workspace's ID, so setup can't offer it; see [Model Studio's OpenAI compatibility documentation](https://www.alibabacloud.com/help/en/model-studio/compatibility-of-openai-with-dashscope) |
| Ollama Cloud | `https://ollama.com/v1` | OpenAI-compatible | Needs an Ollama account; see the [Ollama Cloud documentation](https://docs.ollama.com/cloud) |

Setup offers, by name, four providers that host many open-weight models: Fireworks AI, Groq, Hugging Face and Together AI. Other providers have an OpenAI-compatible address as well: [Novita](https://docs.novita.ai/guides/llm-api), [DeepInfra](https://docs.deepinfra.com/chat/overview), [Nebius](https://docs.tokenfactory.nebius.com/quickstart), [Nvidia](https://docs.api.nvidia.com/nim/reference/llm-apis), Cerebras, Chutes and Baseten.

## Subscription coding plans

Some makers sell a monthly plan for coding tools instead of charging per token. Whether such a plan may be used with OpenClank is the maker's decision, not OpenClank's. As each plan's own page put it in November 2026:

| Plan | May other tools use it? | Source |
| --- | --- | --- |
| MiniMax M Plan | Yes: it gives an API key for the tools you already use | [MiniMax M Plan introduction](https://platform.minimax.io/docs/m-plan/intro) |
| Kimi Code, a Kimi membership benefit | Yes: subscribers can get an API key for third-party tools | [Kimi Code overview](https://www.kimi.com/code/docs/en/) |
| Alibaba Coding Plan | Yes, for interactive use only: not for scripts, backends or anything unattended | [Alibaba Coding Plan page](https://www.alibabacloud.com/help/en/model-studio/coding-plan) |
| Z.ai GLM Coding Plan | No: only within the tools Z.ai supports officially | [Z.ai usage policy](https://docs.z.ai/devpack/usage-policy) |

Two cautions. First, Alibaba's wording would cover an interactive OpenClank session and exclude [`openclank exec` on a schedule](../scheduled-runs/). Second, this table reflects each plan's overview page, not its full terms of service; read those before you pay.

Anthropic's plans work differently: see [The monthly API credit in Max, Ultra and Team plans](../anthropic/#the-monthly-api-credit-in-max-ultra-and-team-plans).
