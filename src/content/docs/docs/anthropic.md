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

## The monthly API credit in Max, Ultra and Team plans

A Claude subscription itself can't be used with OpenClank: OpenClank calls the Claude API with an API key. Since October 2026, though, some plans include a monthly credit for that API, and a key paid from it works here like any other.

| Plan | Monthly credit |
| --- | --- |
| Max | $100 |
| Ultra | $200 |
| Team | $20 for each Standard seat and $100 for each Premium seat, pooled |
| Free, Pro and Enterprise | None |

To use it:

1. In claude.ai's billing settings, link a Claude Console organization to your plan. The credit goes to that organization each month.
2. Create an API key in that organization.
3. Give OpenClank that key, as above.

The credit covers the Claude API, which is what OpenClank calls, and doesn't roll over. When it runs out, requests stop until the next month's credit unless the organization has bought credits of its own. Anthropic's [credit terms](https://www.anthropic.com/legal/credit-terms) limit a credit to the holder of the account; your own key in a tool on your own machine fits that.

These are Anthropic's figures as of November 2026; [its help page](https://support.claude.com/en/articles/17154008-monthly-api-credits-for-max-ultra-and-team-plans) has the current ones. [`/cost`](../costs/) shows what a session has spent.

## Other endpoints that speak Anthropic's protocol

Some other providers offer an address that speaks the Messages protocol, MiniMax among them. In `openclank setup`, choose "Another Anthropic-compatible endpoint" and give its address, or add it yourself with `protocol = "anthropic_messages"`. [Models](../models/#open-weight-models-and-their-makers-gateways) lists a few.

## Naming a model

Your endpoint's name, then the model's name at Anthropic: `anthropic/<model>`. `/model` in a session lists the ones you can switch to, each with its prices and context, and the [model catalog](../model-catalog/#anthropic) lists the ones OpenClank ships prices and limits for.

See [Models](../models/) for choosing a model per run, effort and roles.
