---
title: "Costs"
description: "How a session's cost is counted and shown, and the ways to keep it down."
---

OpenClank itself is free. A session costs what your endpoint's provider charges for the tokens the session uses.

## Where you see it

| Where | Shows |
| --- | --- |
| The status line | What the session has spent so far, and how full the model's context is. To pick what it shows of the session's use, set `usage` in [`config.toml`](../configuration/) or Usage in `/config` to `cost` (the default), `tokens` or `both` |
| `/cost` | What the session has spent; under the total, a row for each model with its amount and its requests, when the session used more than one; then the tokens (input, output, read from the cache and written to it) and the number of requests |
| `/model` | Each model you can switch to, with its prices per million tokens, input and output, and its context |
| [Output](../sessions/#output) set to `verbose` | Each request's tokens and cost, as in `request · 1.2k input · 300 output · cache 0 read, 0 written · $0.30` |

## How the cost is counted

OpenClank counts the cost from the usage each endpoint reports, at the prices in the [model catalog](../model-catalog/). What an [agent](../agents/) spends is added to the session's cost. An amount shows whole, as in `$0` and `$12`, or to two decimal places, as in `$0.30`, or to as many as four when it needs them, as in `$0.0412`; an amount too small to show at four places shows as `<$0.0001`. A model without a known price shows "price unknown" with its tokens; [give it a price](../models/#the-catalog) to fix that. A model on this computer, at a loopback address, spends nothing, so the status line shows its tokens alone, whatever Usage says. The line a turn ends with, an agent's lines, its row in `/tasks`, and `/cost`, with its row for each model, show its tokens too.

## Keep the cost down

- **Compact.** As the context fills, OpenClank compacts the session into a summary automatically; `/compact` does it now.
- **Keep tasks small.** A new session for a new task starts with an empty context.
- **Use roles.** [Roles](../models/#roles) send planning, reviewing and other agents' work to models of their own, which can be cheaper or local.
- **Lower the effort.** For a model that reasons, [`effort`](../models/#effort) sets how hard it reasons, and `/effort` changes it for the session.
- **Watch a goal.** A [goal](../sessions/#goals) runs turn after turn until its condition is met, and each turn, and the judge's check after it, spends tokens. A cheaper [`judge` role](../models/#roles) lowers the cost of that check.
- **Run agents on a local model.** A [local model](../local-models/) costs nothing per token.
- **Limit a headless run.** [`--max-budget-usd`](../headless/#a-spending-limit) stops an `openclank exec` run at a dollar amount. It's for `exec` runs only: there's no limit in the interface or in `config.toml`.

## Try OpenClank at no cost

The built-in `echo/echo` model repeats what you send and costs nothing, which is enough to try the interface, a script or a CI job.
