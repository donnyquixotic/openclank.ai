---
title: "Configuration"
description: "Every key in config.toml and rules.toml, and the environment variables."
---

Your settings are in `~/.config/openclank/config.toml`. `openclank setup` and `openclank mcp` write the file and `/config` edits it, keeping your comments. A project can't set any of them: its `.openclank/config.toml` takes only the rules that [Permissions](../permissions/) describes.

On Windows the configuration folder is `%APPDATA%\openclank`. [Files](#files) lists everything OpenClank keeps there and in its data folder, and where both folders are on each system.

## config.toml

```toml
model = "openrouter/anthropic/claude-sonnet-5.6"
fallback_model = "openrouter/anthropic/claude-haiku-5.5"
mode = "ask"
effort = "high"
output = "normal"
tui = "fullscreen"
theme = "auto"
usage = "cost"
max_agents = 6
env_exclude = ["AWS_SECRET_ACCESS_KEY"]

[endpoints.openrouter]
protocol = "openai_compatible"
base_url = "https://openrouter.ai/api/v1"
key = "keychain"

[roles]
planner = "openrouter/anthropic/claude-opus-5.6"

[sandbox]
network = false

[mcp_servers.github]
command = "github-mcp-server"
args = ["stdio"]
```

| Key | Default | What it sets | More |
| --- | --- | --- | --- |
| `model` | none; setup picks one | The default model, as `endpoint/model`. Tab in `/model`'s list saves the selected model here | [Models](../models/) |
| `fallback_model` | none | The model that takes over when your model's endpoint fails a request: for the rest of the turn when the endpoint is busy, and as the session's model when it refuses the request or can't be reached; as `endpoint/model` | [Models](../models/#a-fallback-model) |
| `mode` | `ask` | The mode a session, or an `openclank exec` run, starts in: `read`, `ask`, `allow`, `auto`, or `auto-no-sandbox` for [auto without the sandbox](../permissions/#saved-as-your-default). Only this file, your own, may set it. `--mode` wins over it | [Permissions](../permissions/) |
| `effort` | the model's own | `low`, `medium`, `high` or `max`, for a model that reasons | [Models](../models/#effort) |
| `output` | `normal` | How much a session shows: `minimal`, `normal` or `verbose` | [Sessions](../sessions/#output) |
| `tui` | `fullscreen` | Where the session draws: `fullscreen` or `scrollback` | [Sessions](../sessions/#the-scrollback-screen) |
| `theme` | `auto` | The colors: `auto`, `dark`, `light` or `terminal` | [Sessions](../sessions/#themes) |
| `usage` | `cost` | What the status line shows of the session's use: `cost`, `tokens` or `both`. A model on this computer shows its tokens whatever this is set to | [Costs](../costs/#where-you-see-it) |
| `[colors]` | none | Colors of your own for parts of the screen, on top of the theme | [Colors](#colors) |
| `max_agents` | `6` | How many background agents run at once, from 1 to 20 | [Agents](../agents/#in-the-background) |
| `env_exclude` | none | Variables left out of every command's environment, in addition to the ones that hold API keys | |
| `[endpoints.<name>]` | none | An endpoint: its `protocol`, `openai_compatible`, `openai_responses` or `anthropic_messages`; its address; and where its API key is kept. `reasoning_summaries = false` stops an `openai_responses` endpoint asking for reasoning summaries. `dialect` is written by setup for some providers; leave it as setup wrote it | [Models](../models/#endpoints) |
| `[[models]]` | none | Catalog entries for models the catalog lacks, or overrides | [Models](../models/#the-catalog) |
| `[roles]` | none | `planner`, `reviewer`, `agents` and `judge` models | [Models](../models/#roles) |
| `[sandbox] network` | `false` | Whether sandboxed commands share your network | [The sandbox](../sandbox/#the-network) |
| `[mcp_servers.<name>]` | none | An MCP server to start or reach with each session | [MCP servers](../mcp/) |
| `[[hooks.<event>]]` | none | Commands that run before and after tool calls and when a turn ends | [Hooks](../hooks/) |
| `[remote]` | none | The phone remote's relay, which `/remote` writes | [Remote](#remote) |

With an unknown key, a value of the wrong kind or a model that names a missing endpoint, OpenClank doesn't start, and names the file and the problem. `openclank doctor` checks the file too. A `config.toml` over 256 KiB is refused the same way.

`fallback_model` names a second model for your work, on the same endpoint or another. When a turn or the session moves to it, the whole conversation is sent to that model's endpoint, and what runs there is charged at that model's prices. Like every key here, it's yours alone to set: a project's `.openclank/config.toml` that names one is refused, as any key outside its [rules](../permissions/#what-a-repository-can-set) is. A `fallback_model` whose endpoint isn't configured doesn't stop OpenClank: the session's first lines say there is no fallback.

## Colors

`[colors]` recolors parts of the screen, each with a `#rrggbb` color, on top of whichever theme is in use:

```toml
[colors]
working = "#5fafff"
needs_you = "#ffaf00"
```

| Part | What it colors |
| --- | --- |
| `finished` | A finished step's mark |
| `working` | The working mark |
| `needs_you` | What waits on you |
| `failed` | Failures and errors |
| `dim` | Secondary text |
| `accent` | Headings and inline code in a reply |
| `added`, `removed` | A diff's added and removed lines, with the `+N` and `-M` counts beside a change |

A color is drawn exactly where the terminal says it takes 24-bit color, and as the nearest of 256 colors otherwise. A terminal says so by setting `COLORTERM` to `truecolor` or `24bit`. `NO_COLOR` turns color off whatever `[colors]` says.

## Remote

`[remote]` holds where the [phone remote](../remote/) connects. `/remote` writes it from the relay's line you paste, so you rarely need to edit it by hand:

```toml
[remote]
address = "https://phone.example.com"
relay = "wss://phone.example.com"
```

| Key | What it sets |
| --- | --- |
| `address` | The page your phone opens: an `https` address |
| `relay` | The relay the session joins: your server's `wss://` address, or `"local"` for one the session starts on this computer, behind a tunnel |
| `port` | The port a `"local"` relay serves. Default: 7443 |
| `secrets` | Where the remote's secrets are kept: `"keychain"` or `"file"`. OpenClank writes it when it first keeps a secret |

Set `address` and `relay` together: one without the other is an error. The relay's secret is never in this file.

## /config

`/config` in a session opens a panel with two tabs; Tab, or Left and Right, switches between them.

- **Config** lists thirteen settings: the default model, the default mode, effort, output, the planner, reviewer and agents models, the fallback model, the sandbox's network, the screen, the theme, usage, and agents at once. Pick a line, then a value; it's saved at once. The list of values for a model line narrows as you type. Effort, output, the planner, reviewer and agents models, the fallback model, the network, the screen, the theme and usage also apply to the running session. The default model and the default mode apply from the next start of `openclank`: the model and the mode in force stay, also after `/clear`, and the list of modes says so, `Applies from the next start. The mode in force stays, also after /clear.` That list has five choices, the last shown as `auto (no sandbox)` and saved as `mode = "auto-no-sandbox"`. Agents at once applies from the next session. A planner, reviewer, agents or fallback model that can't be used is still saved, and a line says the session keeps what it had. If the file can't be read, the panel says so and changes nothing.
- **Status** shows the version, the session's model, whether the sandbox is ready, your endpoints and where each one's key is kept, and the files your configuration, rules and personal instructions come from.

## rules.toml

`~/.config/openclank/rules.toml` holds your permission rules: `allow`, `ask` and `deny` command prefixes, and the `fetch` hosts `web_fetch` reaches without asking. See [Permissions](../permissions/#rules).

## Files

OpenClank keeps its files in two folders. To move them, set `OPENCLANK_CONFIG_DIR` and `OPENCLANK_DATA_DIR`, which [Environment variables](#environment-variables) describes.

| Folder | Linux | macOS | Windows |
| --- | --- | --- | --- |
| Configuration | `~/.config/openclank` | `~/.config/openclank` | `%APPDATA%\openclank` |
| Data | `~/.local/share/openclank` | `~/Library/Application Support/openclank` | `%APPDATA%\openclank` |

In the configuration folder:

| File or folder | Holds |
| --- | --- |
| `config.toml` | Your settings; see [config.toml](#configtoml) |
| `config.lock` | A lock that keeps two `openclank` processes from changing the configuration, or the keys beside it, at once |
| `rules.toml` | Your permission rules; see [rules.toml](#rulestoml) |
| `AGENTS.md` | Your personal [instructions](../instructions-and-skills/) |
| `skills/` | Your [skills](../instructions-and-skills/#skills), each in a folder of its own |
| `agents/` | Your [agents](../agents/#your-own-agents), one Markdown file each |
| `phones.toml` | The phones you paired for the [phone remote](../remote/): each one's name, its public key and when it was paired |
| `keys/<endpoint>` | An endpoint's API key, when it's kept in a file and not in the keychain. The phone remote's secrets, when they're kept in files, are here too, in files whose names start with `remote.` |

In the data folder:

| File or folder | Holds |
| --- | --- |
| `sessions/<session id>/session.jsonl` | A session's [records](../session-records/) |
| `sessions/<session id>/lock` | A file a running `openclank` keeps locked while it has the session open; it holds that process's id |
| `sessions/<session id>/output/<op>.txt` | The output of a command or an [MCP tool](../mcp/#long-results) whose result was cut, and of a background command that has ended and printed something, up to 8 MiB each, which `read_output` reads; `<op>` is the call's [operation](../session-records/#operations) |
| `sessions/<session id>/undo/<op>` | What a file held before an edit or a write, which `/undo` puts back |
| `history.jsonl` | What you sent, each line with its project folder, for Up and Ctrl+R in later sessions |
| `trusted-folders.json` | The folders you [trusted](../permissions/#trusting-a-folder), as a JSON list of paths |
| `projects/<name>-<hash>/rules.toml` | The rules "Yes, and don't ask again" saved for one project. The folder's name is the end of the project's path, with a hash of the whole path |
| `locks/<hash>.lock` | An empty file for each folder auto mode has started in with the sandbox, named by a hash of the folder's path. A session keeps it locked while its sandbox lasts, so that only the last session there removes the [empty `.git` folder](../security/#auto-mode-where-the-folder-has-no-repository). The file itself is never removed |
| `catalog/openrouter.json` | OpenRouter's list of models, as `openclank models refresh` saved it |
| `remote/owner` | The mark of the session on this computer that has remote on |
| `relay/` | What `openclank relay` keeps: `token-hash`, the hash of its secret, and its certificate when it runs with `--domain` |

## Environment variables

| Variable | What it does |
| --- | --- |
| `OPENCLANK_MODEL` | The model. It overrides `model` in `config.toml` |
| `OPENCLANK_CONFIG_DIR` | Where the configuration lives, instead of `~/.config/openclank` (`%APPDATA%\openclank` on Windows) |
| `OPENCLANK_DATA_DIR` | Where sessions and other data live, and where `openclank relay` keeps its certificate and its secret's hash, instead of `~/.local/share/openclank` (`~/Library/Application Support/openclank` on macOS, `%APPDATA%\openclank` on Windows) |
| `OPENCLANK_NO_KEYCHAIN` | Set it to use no system keychain, for example in CI or a container |
| `HTTPS_PROXY`, `HTTP_PROXY`, `NO_PROXY` | The proxy for requests to model endpoints, remote MCP servers and `web_fetch`. The lowercase names work too |
| `NO_COLOR` | Set it to draw without color |
| `COLORTERM` | `truecolor` or `24bit` says the terminal takes 24-bit color, for [`[colors]`](#colors) |
| `LC_ALL`, `LC_CTYPE`, `LANG` | The locale, on Linux and macOS: where the first of them that is set doesn't name UTF-8, or none is set, the screen's marks are drawn in plain characters |
| `SSH_CONNECTION`, `SSH_TTY`, `WAYLAND_DISPLAY`, `DISPLAY` | Read to choose how a copy and a paste reach the [clipboard](../sessions/#copy-and-paste) |
| `CONTEXT7_API_KEY` | A key for [Context7](../mcp/#context7), for higher limits: when it's set as you add that server, the server is set to send it |
| `XDG_CONFIG_HOME` | Honored on Linux and macOS when `OPENCLANK_CONFIG_DIR` isn't set |
| `XDG_DATA_HOME` | Honored on Linux when `OPENCLANK_DATA_DIR` isn't set |

`OPENCLANK_INSTALL_DIR` and `OPENCLANK_VERSION` are read only by the [install script](../install/), and so is `OPENCLANK_DOWNLOAD_URL`, which makes the script fetch the release from another address, such as a mirror or a local folder.
