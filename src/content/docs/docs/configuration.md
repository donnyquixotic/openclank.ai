---
title: "Configuration"
description: "Every key in config.toml and rules.toml, and the environment variables."
---

Your settings live in `~/.config/openclank/config.toml`, which `openclank setup` and `openclank mcp` write and `/config` edits, keeping your comments. A repository can't set any of them: its `.openclank/config.toml` takes only the rules described in [Permissions](../permissions/).

## config.toml

```toml
model = "openrouter/anthropic/claude-sonnet-5.5"
mode = "ask"
effort = "high"
output = "normal"
tui = "fullscreen"
theme = "auto"
max_agents = 6
env_exclude = ["AWS_SECRET_ACCESS_KEY"]

[endpoints.openrouter]
protocol = "openai_compatible"
base_url = "https://openrouter.ai/api/v1"
key = "keychain"

[roles]
planner = "openrouter/anthropic/claude-opus-5.5"

[sandbox]
network = false

[mcp_servers.github]
command = "github-mcp-server"
args = ["stdio"]
```

| Key | Default | What it sets | More |
| --- | --- | --- | --- |
| `model` | none; setup picks one | The default model, as `endpoint/model` | [Models](../models/) |
| `mode` | `ask` | The mode a session starts in: `read-only`, `ask`, `auto-edit` or `full-auto` | [Permissions](../permissions/) |
| `effort` | the model's own | `low`, `medium`, `high` or `max`, for a model that reasons | [Models](../models/#effort) |
| `output` | `normal` | How much a session shows: `minimal`, `normal` or `verbose`. `view`, its older name, is still read | [Sessions](../sessions/#output) |
| `tui` | `fullscreen` | Where the session draws: `fullscreen` or `scrollback` | [Sessions](../sessions/#the-scrollback-screen) |
| `theme` | `auto` | The colors: `auto`, `dark`, `light` or `terminal` | [Sessions](../sessions/#themes) |
| `[colors]` | none | Colors of your own for parts of the screen, on top of the theme | [Below](#colors) |
| `max_agents` | `6` | How many background agents run at once, from 1 to 20 | [Agents](../agents/#in-the-background) |
| `env_exclude` | none | Variables left out of every command's environment, beside the ones holding keys | |
| `[endpoints.<name>]` | none | An endpoint and where its key is kept | [Models](../models/#endpoints) |
| `[[models]]` | none | Catalog entries for models the catalog lacks, or overrides | [Models](../models/#the-catalog) |
| `[roles]` | none | `planner`, `reviewer`, `agents` and `judge` models | [Models](../models/#roles) |
| `[sandbox] network` | `false` | Whether sandboxed commands share your network | [The sandbox](../sandbox/#the-network) |
| `[mcp_servers.<name>]` | none | An MCP server to start or reach with each session | [MCP servers](../mcp/) |
| `[[hooks.<event>]]` | none | Commands that run before and after tool calls and when a turn ends | [Hooks](../hooks/) |

An unknown key, a value of the wrong kind or a model that names a missing endpoint stops OpenClank at start, with the file and the problem named. `openclank doctor` checks the file too.

## Colors

`[colors]` recolors parts of the screen, each with a `#rrggbb` color, on top of whichever theme is in use:

```toml
[colors]
working = "#5fafff"
needs_you = "#ffaf00"
```

The parts are `finished`, `working`, `needs_you`, `failed`, `dim`, `accent`, `added` and `removed`: a finished step's mark, the working mark, what waits on you, failures and errors, secondary text, headings and inline code in a reply, and a diff's added and removed lines. A color is drawn exactly where the terminal says it takes 24-bit color, and as the nearest of 256 colors otherwise. `NO_COLOR` turns color off whatever this says.

## /config

`/config` in a session opens a panel with two tabs; Tab switches between them.

- **Config** lists eleven settings: the default model, the default mode, effort, output, the planner, reviewer and agents models, the sandbox's network, the screen, the theme, and agents at once. Pick a line, then a value; it's saved at once. Effort, output, the network, the screen and the theme also apply to the running session, and the rest from the next one. If the file can't be read, the panel says so and changes nothing.
- **Status** shows the version, the session's model, whether the sandbox is ready, your endpoints and where each one's key is kept, and the files your configuration, rules and personal instructions come from.

## rules.toml

`~/.config/openclank/rules.toml` holds your permission rules: `allow`, `ask` and `deny` command prefixes, and the `fetch` hosts `web_fetch` reaches without asking. See [Permissions](../permissions/#rules).

## Environment variables

| Variable | What it does |
| --- | --- |
| `OPENCLANK_MODEL` | The model, over `model` in the file |
| `OPENCLANK_CONFIG_DIR` | Where the configuration lives, instead of `~/.config/openclank` (`%APPDATA%\openclank` on Windows) |
| `OPENCLANK_DATA_DIR` | Where sessions and other data live, instead of `~/.local/share/openclank` (`~/Library/Application Support/openclank` on macOS, `%APPDATA%\openclank` on Windows) |
| `OPENCLANK_NO_KEYCHAIN` | Set to use no system keychain, as in CI or a container |
| `HTTPS_PROXY`, `HTTP_PROXY`, `NO_PROXY` | The proxy for requests to model endpoints, remote MCP servers and `web_fetch`, in either case |
| `NO_COLOR` | Set to draw without color |
| `XDG_CONFIG_HOME` | Honored on Linux and macOS when `OPENCLANK_CONFIG_DIR` isn't set |
| `XDG_DATA_HOME` | Honored on Linux when `OPENCLANK_DATA_DIR` isn't set |

`OPENCLANK_INSTALL_DIR` and `OPENCLANK_VERSION` are read only by the [install script](../install/).
