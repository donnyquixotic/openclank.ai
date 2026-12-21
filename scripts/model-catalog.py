"""Writes the model catalog page from the catalog the program ships.

    python3 scripts/model-catalog.py <path to seed.toml> <source revision>

The seed's models take their prices from the models.dev snapshot beside it,
`models_dev.jsonl`, as the program's own catalog does.

It is Python, where the site's other scripts are TypeScript, because Python
reads TOML with its standard library and Node has no TOML parser of its own.
"""

import json
import sys
import tomllib
from pathlib import Path

PAGE = "src/content/docs/docs/model-catalog.md"
# The repository, found from this file, so the script runs from any folder.
ROOT = Path(__file__).resolve().parent.parent

if len(sys.argv) != 3:
    sys.exit("usage: model-catalog.py <path to seed.toml> <source revision>")
seed_path, revision = sys.argv[1], sys.argv[2]

with open(seed_path, "rb") as file:
    seed = tomllib.load(file)
presets, models = seed["presets"], seed["models"]
if not presets or not models:
    sys.exit(f"{seed_path}: no presets or no models; the page was not written")

# Each snapshot entry gives its prices to the seed model on the same
# endpoint with the same name, as `Catalog::seed` in the source does.
snapshot_path = Path(seed_path).with_name("models_dev.jsonl")
with open(snapshot_path, encoding="utf-8") as file:
    for line in file:
        if not line.strip():
            continue
        entry = json.loads(line)
        held = next(
            (
                model
                for model in models
                if (model["endpoint"], model["model"]) == (entry["endpoint"], entry["model"])
            ),
            None,
        )
        if held is not None and "prices" in entry:
            held["prices"] = entry["prices"]

PROTOCOLS = {
    "openai_compatible": "OpenAI-compatible",
    "openai_responses": "OpenAI Responses",
    "anthropic_messages": "Anthropic Messages",
}
KEYS = {"required": "Required", "optional": "Optional"}


def price(prices, kind):
    """A price in dollars per million tokens, or a dash when the catalog has none."""
    return f"${prices[kind]}" if kind in prices else "–"


def yes(value):
    return "Yes" if value else "No"


def cell(text):
    """Text for a table's cell, where a bare `|` would end the cell."""
    return str(text).replace("|", "\\|")


lines = [
    "---",
    "title: Model catalog",
    "description: The endpoints setup offers and the models OpenClank ships prices and limits for.",
    "---",
    "",
    "This page is written from the catalog the program ships, at revision "
    f"`{revision}` of the source. A model that isn't listed still works; see "
    "[Models](../models/#the-catalog) for how to give one a price and limits.",
    "",
    "## Endpoints",
    "",
    "The endpoints `openclank setup` offers:",
    "",
    "| Endpoint | Protocol | Address | Key | Key variable |",
    "| --- | --- | --- | --- | --- |",
]
for preset in presets:
    address = f"`{cell(preset['base_url'])}`" if "base_url" in preset else "You provide it"
    variable = f"`{cell(preset['key_env'])}`" if "key_env" in preset else "–"
    lines.append(
        f"| {cell(preset['name'])} | {cell(PROTOCOLS.get(preset['protocol'], preset['protocol']))} "
        f"| {address} | {cell(KEYS.get(preset['key'], preset['key']))} | {variable} |"
    )

lines += [
    "",
    "## Models",
    "",
    "Prices are US dollars per million tokens. Where a model has no cache price, "
    "cached tokens are charged at its input price. Where Notes give a higher price over a number "
    "of input tokens, a request whose input, cached tokens included, is over it is charged at the "
    "higher prices for the whole request. Context and max output are in tokens.",
]
names = {preset["id"]: preset["name"] for preset in presets}
for endpoint in dict.fromkeys(model["endpoint"] for model in models):
    lines += [
        "",
        f"### {names.get(endpoint, endpoint)}",
        "",
        "| Model | Name | Context | Max output | Input price | Output price | Cache read | Cache write | Images | Effort | Notes |",
        "| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |",
    ]
    for model in models:
        if model["endpoint"] != endpoint:
            continue
        if "prices" not in model:
            sys.exit(f"{seed_path}: the model {model['model']} has no prices; the page was not written")
        prices = model["prices"]
        notes = [
            note
            for flag, note in (("recommended", "Recommended"), ("open_weight", "Open weights"))
            if model.get(flag)
        ]
        notes += [
            f"Over {tier['above']:,} input tokens: {price(tier['prices'], 'input')} in, "
            f"{price(tier['prices'], 'output')} out"
            for tier in prices.get("tiers", [])
        ]
        lines.append(
            f"| `{cell(model['model'])}` | {cell(model['name'])} | {model['context']:,} | {model['max_output']:,} "
            f"| {price(prices, 'input')} | {price(prices, 'output')} "
            f"| {price(prices, 'cache_read')} | {price(prices, 'cache_write')} "
            f"| {yes(model.get('images'))} | {yes(model.get('reasoning') == 'effort')} "
            f"| {'; '.join(notes)} |"
        )

(ROOT / PAGE).write_text("\n".join(lines) + "\n", encoding="utf-8")
sys.stdout.write(f"{PAGE}: {len(presets)} endpoints and {len(models)} models at {revision}\n")
