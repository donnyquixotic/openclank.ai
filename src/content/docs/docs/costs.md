---
title: "Costs"
description: "How a session's cost is counted and shown, and the ways to keep it down."
---

OpenClank itself is free. What a session costs is what your endpoint charges for the tokens it used.

## Where you see it

| Where | Shows |
| --- | --- |
| The status line | What the session has spent so far, and how full the model's context is. The Usage setting, `usage` in [`config.toml`](../configuration/) or Usage in `/config`, picks what it shows of the session's use: `cost`, the default, `tokens`, or `both` |
| `/cost` | What the session has spent; under the total, a row for each model with its amount and its requests, when the session used more than one; then the tokens, in, out, read from the cache and written to it, and the number of requests |
| `/model` | Each model you can switch to, with its prices per million tokens, in and out, and its context |
| [Output](../sessions/#output) set to `verbose` | Each request's tokens and cost |

## How it's counted

The cost is counted from the usage each endpoint reports, at the prices in the [model catalog](../model-catalog/). What an [agent](../agents/) spends is added to the session's cost. A model without a known price shows "price unknown" with its tokens; [give it a price](../models/#the-catalog) to fix that. A model on this computer, at a loopback address, spends nothing, so the status line shows its tokens alone, whatever Usage says; the line a turn ends with, an agent's lines, its row in `/tasks`, and `/cost`, with its row for each model, show its tokens too.

## Keeping it down

- **Compact.** As the context fills, the conversation is compacted automatically into a summary; `/compact` does it now.
- **Keep tasks small.** A new session for a new task starts with an empty context.
- **Use roles.** [Roles](../models/#roles) send planning, reviewing and other agents' work to models of their own, which can be cheaper or local.
- **Lower the effort.** For a model that reasons, [`effort`](../models/#effort) sets how hard it thinks, and `/effort` changes it for the session.
- **Watch a goal.** A [goal](../sessions/#goals) runs turn after turn until its condition is met, and each turn, and the judge's check after it, spends tokens. A cheaper [`judge` role](../models/#roles) lowers the second.
- **Run side work locally.** A [local model](../local-models/) costs nothing per token.
- **Limit a headless run.** [`--max-budget-usd`](../headless/#a-spending-limit) stops an `openclank exec` run at a dollar amount. It's for `exec` runs only: there's no limit in the interface or in `config.toml`.

## Trying things for nothing

The built-in `echo/echo` model repeats what you send and costs nothing, which is enough to try the interface, a script or a CI job.
