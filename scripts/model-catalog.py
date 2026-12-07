"""Writes the model catalog page from the catalog the program ships.

    python3 scripts/model-catalog.py <path to seed.toml> <source revision>

It is Python, where the site's other scripts are TypeScript, because Python
reads TOML with its standard library and Node has no TOML parser of its own.
"""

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

PROTOCOLS = {
    "openai_compatible": "OpenAI-compatible",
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
    address = f"`{cell(preset['base_url'])}`" if "base_url" in preset else "You give it"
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
    "cached tokens are charged at its input price. Context and max output are in tokens.",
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
        lines.append(
            f"| `{cell(model['model'])}` | {cell(model['name'])} | {model['context']:,} | {model['max_output']:,} "
            f"| {price(prices, 'input')} | {price(prices, 'output')} "
            f"| {price(prices, 'cache_read')} | {price(prices, 'cache_write')} "
            f"| {yes(model.get('images'))} | {yes(model.get('reasoning') == 'effort')} "
            f"| {', '.join(notes)} |"
        )

(ROOT / PAGE).write_text("\n".join(lines) + "\n", encoding="utf-8")
sys.stdout.write(f"{PAGE}: {len(presets)} endpoints and {len(models)} models at {revision}\n")
