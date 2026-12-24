---
title: "Anthropic"
description: "Use Anthropic's API with OpenClank: the endpoint, the key and how models are named."
---

This page shows how to set up Anthropic's API as an endpoint and how to name its models. OpenClank talks to Anthropic's API over Anthropic's Messages protocol, not the OpenAI one.

## Set it up

When `openclank` first starts, or later with `openclank setup`, choose Anthropic, and paste your key, or type `$ANTHROPIC_API_KEY` to use that environment variable. Or add the endpoint yourself:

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

A Claude subscription itself can't be used with OpenClank: OpenClank calls the Claude API with an API key. Since October 2026, some plans include a monthly credit for that API, and a key paid from the credit works with OpenClank like any other.

| Plan | Monthly credit |
| --- | --- |
| Max | $100 |
| Ultra | $200 |
| Team | $20 for each Standard seat and $100 for each Premium seat, pooled |
| Free, Pro and Enterprise | None |

To use it:

1. In claude.ai's billing settings, link a Claude Console organization to your plan. The credit goes to that organization each month.
2. Create an API key in that organization.
3. Provide that key to OpenClank, as [Set it up](#set-it-up) describes.

The credit covers the Claude API, which is what OpenClank calls, and doesn't roll over. When it runs out, requests stop until the next month's credit unless the organization has bought credits of its own. Anthropic's [credit terms](https://www.anthropic.com/legal/credit-terms) limit a credit to the holder of the account; your own key in a tool on your own computer fits that.

These are Anthropic's figures as of November 2026; [Anthropic's help page on monthly API credits](https://support.claude.com/en/articles/17154008-monthly-api-credits-for-max-ultra-and-team-plans) has the current ones. [`/cost`](../costs/) shows what a session has spent.

## Other endpoints that speak Anthropic's protocol

Some other providers offer an address that speaks the Messages protocol, MiniMax among them. In `openclank setup`, choose "Another Anthropic-compatible endpoint" and enter its address, or add it yourself with `protocol = "anthropic_messages"`. [Models](../models/#open-weight-models-and-their-makers-gateways) lists a few.

## Name a model

Name a model with your endpoint's name, then the model's name at Anthropic: `anthropic/<model>`. In a session, `/model` lists the models you can switch to, each with its prices and context, and the [model catalog](../model-catalog/#anthropic) lists the models OpenClank ships prices and limits for.

Anthropic requires 30-day data retention for Claude Opus 5.6, unless your organization is eligible to use it with zero data retention. An organization with standard retention already meets that; from one that doesn't, Anthropic refuses each request to the model with a 400 error. Claude Opus 5.5 has no such requirement. Anthropic's [model-specific data retention requirements](https://platform.claude.com/docs/en/manage-claude/api-and-data-retention#model-specific-data-retention-requirements) has the rule.

See [Models](../models/) for choosing a model per run, effort and roles.
