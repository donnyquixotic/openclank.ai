---
title: "Models"
description: "Endpoints and keys, the providers setup offers, other gateways and coding plans, the model catalog, effort, roles and a fallback model."
---

OpenClank works with three protocols:

- Any endpoint that speaks the OpenAI chat-completions protocol, such as OpenRouter, Groq, Ollama or a local server.
- OpenAI's Responses API, as OpenAI and xAI offer it.
- Any endpoint that speaks Anthropic's Messages protocol, Anthropic's own included.

You name a model as `endpoint/model`: your name for the endpoint, then the model's name there.

## Endpoints

The first time you run `openclank`, with nothing set up yet, it starts setup, which adds an endpoint for you; `openclank setup` adds another or changes one later. [What setup asks](#what-setup-asks) goes through its questions. In `config.toml`, an endpoint looks like this:

```toml
model = "openrouter/anthropic/claude-sonnet-5.6"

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
| `reasoning_summaries` | For `openai_responses`: `false` stops asking for summaries of the model's reasoning, for an organization OpenAI hasn't verified. When `reasoning_summaries` is absent, OpenClank asks for summaries |

OpenClank never writes a key into `config.toml`, never shows it on screen, and never sends it to a command: it leaves the variables that hold keys out of every command's environment.

`echo/echo` is built in: it repeats what you send, needs no endpoint, and costs nothing.

## What setup asks

Setup opens with `OpenClank setup. Pick an endpoint and a model; nothing is chosen for you, and where models are listed with prices, one is marked as recommended.` It then asks these questions, in this order, whether the first `openclank` started it or you ran `openclank setup`:

1. **The endpoint.** OpenRouter comes first; then the model makers Anthropic, DeepSeek, Google Gemini, OpenAI and xAI; the hosts of open models Fireworks AI, Groq, Hugging Face and Together AI; the servers on your computer, LM Studio, Ollama and a local server; and last, another endpoint that speaks the OpenAI or the Anthropic protocol. [What setup offers](#what-setup-offers) has the numbered list. Enter an endpoint's number; the first, OpenRouter, is the default. A named endpoint takes its own name, such as `openrouter`, and models are then named `endpoint/model`: the endpoint's name followed by the model's name there.
2. **For some endpoints, its address and a name.** For a local server, Ollama or LM Studio, setup asks for the address, with the usual one filled in. For another OpenAI- or Anthropic-compatible endpoint, it asks for a name of your own and the address.
3. **The API key.** Paste it, or enter `$NAME` for an environment variable that holds it. A local server, Ollama or LM Studio can be set up without one. Setup stores a pasted key in the system keychain; if the keychain can't store it, setup says so and keeps the key in a file only you can read.
4. **The model.** What setup shows depends on the endpoint:
   - Where OpenClank has a list for the endpoint, setup shows it with prices per million tokens and one model marked as recommended. Enter a number, or the name the endpoint uses for any other model.
   - For Ollama, LM Studio or a local server, setup lists the models the server says it serves.
   - Otherwise, as for xAI and the hosts of open models, setup asks for the name: `Model, as the endpoint names it:`.

   For a model OpenClank doesn't know, setup says so. The model's cost then shows as "price unknown", and it gets assumed limits that you can change in your configuration.

Setup then tries the model with a short request that offers it a tool. Nothing runs the tool. What setup says next tells you the result:

| Setup says | What it means |
| --- | --- |
| "It answered and called the tool." | The model works here |
| "It answered but didn't call the tool it was offered; OpenClank needs a model that supports tool calls." | The model may not work here; setup saves it anyway |
| "It answered." alone | The reply was cut short before any call |

If the model doesn't answer, setup asks before it saves the model anyway. It then writes `~/.config/openclank/config.toml`, or `%APPDATA%\openclank\config.toml` on Windows, and says where.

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
| 14. Another OpenAI-compatible endpoint | OpenAI-compatible | You provide it | Required |
| 15. Another Anthropic-compatible endpoint | Anthropic Messages | You provide it | Required |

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

A session you continue runs on the model it last ran on, unless `--model` on the same command line names another. A session that `/resume` or `/fork` opens later runs on the model it last ran on, whatever `--model` named. [Continuing a session](../sessions/#continuing-a-session) has the rule.

`/model` opens a list of the models you can switch to, with the one in use marked. Beside each name it shows the prices per million tokens, input then output; the context, such as `200k` or `1M`; `recommended` for the model the catalog recommends for its endpoint; and `default` for the model your configuration names, which new sessions start on. A model without a known price shows no price, and a narrow terminal drops columns from the right. Typing narrows the list to the models whose names hold what you type. Enter switches this session to the selected model. Tab switches too, and also saves the model as `model` in your `config.toml`; the session then says `Default model for new sessions: <endpoint/model>.` A model that isn't in your configuration can't be saved that way, and the line says so. `/model <name>` switches at once, and Tab completes the name.

When an endpoint refuses a request, or is still limiting at the last try, the session says `/model switches to another model.` under the error, unless the turn or the session moves to a [fallback model](#a-fallback-model). [Troubleshooting](../troubleshooting/#keys-and-endpoints) says when.

### Setup in a session

`/setup` adds an endpoint and a model, or changes a key, without leaving the session. [Setup's questions](#what-setup-asks) replace the session's screen: the ones `openclank setup` asks at the terminal, without the Context7 question. Once setup has saved, the same session opens again on the model you just set up, with everything in it as it was, and says so:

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
| `cache_requested` | `true` for a model whose endpoint caches the prompt only when the request asks, as OpenRouter does for Anthropic's models. An `openai_compatible` endpoint's request then asks, when `prices` has `cache_read`. Left out, it is `false` |

A key left out of an entry gets the assumed value listed earlier in this section.

A request asks for at most 128,000 tokens of output: less where the model's `max_output` is lower, and never more than a quarter of its context.

## Effort

For a model that reasons, `effort` sets how hard it reasons: `low`, `medium`, `high` or `max`. Leave it out for the model's own default. Set the default in `config.toml` or in `/config`; `/effort` changes it for the running session. Either change applies from the next turn, and the status line shows the level beside the model. A session you [continue](../sessions/#continuing-a-session) or fork comes back at the effort it last ran at, not the configured one, unless the command line that opens it names a model with `--model`.

## Roles

Some work can use a different model from the session's:

```toml
[roles]
planner = "openrouter/anthropic/claude-opus-5.6"
reviewer = "openrouter/openai/gpt-6.2-sol"
agents = "local/qwen3-coder"
judge = "openrouter/anthropic/claude-haiku-5.5"
```

| Role | Used for |
| --- | --- |
| `planner` | `/plan`, until the plan is accepted or the mode changes |
| `reviewer` | The reviewer agent, unless it names a model of its own |
| `agents` | Every other agent without a model of its own |
| `judge` | Checking a [goal](../sessions/#goals)'s condition after each turn |

A role left out falls back: the reviewer to the agents model, then to the session's model; the planner, agents and judge to the session's model. After a turn that ended on the [fallback](#a-fallback-model), the judge runs there. `/config` shows what the planner, reviewer and agents fall back to.

## A fallback model

A fallback model takes over when a request to your model fails before any of its reply arrives. If the endpoint is only busy, the fallback finishes that turn. If the endpoint refuses the request or can't be reached, the session moves to the fallback. Name it in your own `config.toml`, as `endpoint/model`, or pick it on the Fallback model line of `/config`:

```toml
fallback_model = "openrouter/anthropic/claude-haiku-5.5"
```

None is set by default. The key goes at the top of the file, beside `model`, above the first table. A choice in `/config` applies to the running session at once, from its next request, and `none` there removes the key. A project's `.openclank/config.toml` can't set it; [What a repository can set](../permissions/#what-a-repository-can-set) lists what it takes.

What moves depends on why the request failed. In both cases no part of a reply has arrived.

| The endpoint | What moves | The line under the error |
| --- | --- | --- |
| Was still busy or failing at the third try, with a 408, 429, 500, 502, 503, 504 or 529 | The rest of this turn | `Retrying on <endpoint>/<model>, your fallback model, for this turn.` |
| Refused the request, with a 401, 402, 403 or 404 | The session | `Switched to <endpoint>/<model>, your fallback model; /model switches back.` |
| Couldn't be reached at the third try: the connection never opened | The session | The same |
| Answered one of the busy statuses and asked for a wait of more than 30 seconds, or sent `x-should-retry: false` | The session | The same |

[Troubleshooting](../troubleshooting/#keys-and-endpoints) has the tries and the waits.

**A busy endpoint moves one turn.** A dim line under the error says so, and the turn carries on:

```text
Retrying on <endpoint>/<model>, your fallback model, for this turn.
```

The rest of that turn runs on the fallback, at the session's effort. The session's model doesn't change: the status line names the fallback until the turn ends, then your model again; the next turn starts on your model, and a session you continue later comes back on it.

**A refusal, an endpoint that can't be reached, or a long wait moves the session.** The next turn would fail the same way, so the fallback becomes the session's model, as `/model` would make it:

```text
Switched to <endpoint>/<model>, your fallback model; /model switches back.
```

The turn carries on there, at the session's effort, the status line names the fallback, and later turns start on it. Your configured `model` is untouched, so a new session starts on your default. The session itself stays on the fallback: `/clear` starts the next one on it, and a session you [continue](../sessions/#continuing-a-session) or resume, or fork from a message after the switch, comes back on it. `/model` switches back once you've fixed what the error names.

If you picked another model with `/model` while that turn ran, the turn still finishes on the fallback, your choice takes over at the next turn, and the line ends at `your fallback model.`

A request moves once. If the fallback fails too, the turn ends with both errors on screen and the line between them; the fallback makes its own three tries first when it is busy. The `/model` hint comes under the second error when the fallback was refused or kept limited too.

**When a turn or the session moves, the whole conversation is sent to the fallback's endpoint, and what runs there is charged at the fallback's prices.** Name a model whose provider you would send the same work to. If the conversation doesn't fit the fallback's context, it's [compacted](../sessions/#cost-and-context) first, on the fallback.

Nothing moves:

- on a request the endpoint calls bad or too large, such as a 400, 413 or 422, which is what a context that is too long gets;
- once any part of a reply has arrived;
- when the connection drops or goes silent after the request was sent;
- when you press Esc;
- when the run's [spending limit](../headless/#a-spending-limit) is reached;
- when the model that failed is the fallback itself;
- while a plan is being made on the `planner` role's model. A plan made on the session's own model moves as any turn does.

One limit: OpenClank can't tell one 403 from another. A gateway that reports a content-policy block as a 403 moves the session to the fallback, as a refused key does.

An agent follows the same rule in its own turns, with the same fallback, and a move is that agent's alone: your session's model stays as it is. Its line names the agent, as in `explorer-1: Retrying on <endpoint>/<model>, your fallback model, for this turn.` When the agent itself moves, the line ends at `your fallback model.`, since `/model` doesn't switch an agent. `openclank exec` ends its line the same way; [what it prints](../headless/#what-it-prints) has both lines. In a [goal](../sessions/#goals), the judge of a turn that ended on the fallback runs there too, unless `roles.judge` names a model.

A fallback whose endpoint isn't in your configuration doesn't stop the session. Its first lines say so, and nothing moves:

```text
fallback_model names backup/model, which can't be used (`backup` is not configured); there is no fallback.
```

A model picked in `/config` during a session that can't be used is saved all the same, and the line ends `; this session keeps what it had.`: the session goes on with the fallback it had, or with none.

A value that isn't `endpoint/model` is a problem in the file, as it is for `model`: OpenClank doesn't start, and names it.

## Local models

Ollama, LM Studio and servers such as llama.cpp or vLLM work as OpenAI-compatible endpoints. [Ollama, LM Studio and local servers](../local-models/) shows how to set one up, in setup or by hand, how to choose a model that works, how to give it its limits, and how to use it for agents.

## Open-weight models and their makers' gateways

OpenRouter already carries most open-weight models, among them Qwen, Mistral, GLM, DeepSeek, Kimi and MiniMax, so one OpenRouter key reaches them. A maker's own gateway matters for its price, for a subscription with that maker, or for keeping your traffic with one provider. Add one in setup as "Another OpenAI-compatible endpoint" or "Another Anthropic-compatible endpoint".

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

Some makers sell a monthly plan for coding tools instead of charging per token. Whether such a plan may be used with OpenClank is the maker's decision, not OpenClank's. Apart from the ChatGPT row, which is OpenClank's own answer, this table reflects what each maker's own page said in December 2026, not a plan's full terms of service; read those before you pay.

| Plan | May other tools use it? | Source |
| --- | --- | --- |
| Claude Pro, Max, Ultra and Team, from Anthropic | No: Anthropic doesn't allow signing in with a Claude plan in other tools; an API key is the way | [Anthropic's rules on credential use](https://code.claude.com/docs/en/legal-and-compliance#authentication-and-credential-use) |
| ChatGPT plans, from OpenAI | Not yet: signing in with a ChatGPT plan is planned for OpenClank; today it takes an API key | [OpenAI](../openai/#set-it-up) |
| MiniMax M Plan | Yes: it gives an API key for the tools you already use | [MiniMax M Plan introduction](https://platform.minimax.io/docs/m-plan/intro) |
| Kimi Code, a Kimi membership benefit | Yes: subscribers can get an API key for third-party tools | [Kimi Code overview](https://www.kimi.com/code/docs/en/) |
| Alibaba Coding Plan\* | Yes, for interactive use only: not for scripts, backends or anything unattended | [Alibaba Coding Plan page](https://www.alibabacloud.com/help/en/model-studio/coding-plan) |
| Z.ai GLM Coding Plan | No: only within the tools Z.ai supports officially | [Z.ai usage policy](https://docs.z.ai/devpack/usage-policy) |

<div class="table-note">

\* Alibaba's wording would cover an interactive OpenClank session and exclude [`openclank exec` on a schedule](../scheduled-runs/).

</div>

Some Claude plans include a monthly credit for Anthropic's API, which an API key can spend: see [The monthly API credit in Max, Ultra and Team plans](../anthropic/#the-monthly-api-credit-in-max-ultra-and-team-plans).
