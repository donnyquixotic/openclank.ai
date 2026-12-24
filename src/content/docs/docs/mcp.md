---
title: "MCP servers"
description: "Add Model Context Protocol servers, on your computer or at an address, and decide what their tools may do."
---

OpenClank can use the tools of [Model Context Protocol](https://modelcontextprotocol.io) servers you add. A server is either a program OpenClank starts with the session and talks to over its standard input and output, or an address it reaches over HTTPS.

:::note[To be confirmed before release]
Each address on this page matches its service's documentation and answered as an MCP server, Context7's without a key. OpenClank itself hasn't been run against these servers yet, with a token or through the browser sign-in recipe.
:::

## Add a local server

A local server is a program OpenClank starts with your session. Put its command after `--`:

```sh
openclank mcp add playwright -- npx -y @playwright/mcp@latest
```

This server gives the model a browser, for pages `web_fetch` can't read. The command writes this table to `~/.config/openclank/config.toml`, which you can also edit yourself:

```toml
[mcp_servers.playwright]
command = "npx"
args = ["-y", "@playwright/mcp@latest"]
```

A server that needs a secret takes it from your environment, never from the file. Pass it with `--env` and keep the value in a variable:

```sh
openclank mcp add github --env 'GITHUB_PERSONAL_ACCESS_TOKEN=${GITHUB_TOKEN}' -- \
  docker run -i --rm -e GITHUB_PERSONAL_ACCESS_TOKEN ghcr.io/github/github-mcp-server
```

Check what a server sends before you add it. Chrome DevTools' server, for example, reports usage statistics to Google unless you pass `--no-usage-statistics`:

```toml
[mcp_servers.chrome]
command = "npx"
args = ["-y", "chrome-devtools-mcp@latest", "--no-usage-statistics"]
```

A local server runs as you, outside the sandbox. Add only servers you trust.

## Add a remote server with a token

A remote server is reached at an address. Create a token or API key in the service's own settings, export it in your shell, and name the variable:

```sh
export LINEAR_API_KEY=...
openclank mcp add linear --url https://mcp.linear.app/mcp --bearer-token-env-var LINEAR_API_KEY
```

The command writes:

```toml
[mcp_servers.linear]
url = "https://mcp.linear.app/mcp"
bearer_token_env_var = "LINEAR_API_KEY"
```

OpenClank reads the variable when the session starts and sends its value as `Authorization: Bearer`. The token is never written to your configuration. The address must use `https`; plain `http` is accepted only for a server on your own computer.

Any service that takes a token works the same way, such as GitHub's hosted server at `https://api.githubcopilot.com/mcp/`.

Some services want a different header. Name the header and the variable that holds its value. `openclank mcp add` has no option for a header, so write the table into `~/.config/openclank/config.toml` yourself:

```sh
export ATLASSIAN_AUTH="Basic $(printf '%s' 'you@example.com:YOUR_API_TOKEN' | base64 | tr -d '\n')"
```

```toml
[mcp_servers.atlassian]
url = "https://mcp.atlassian.com/v2/mcp"
env_http_headers = { Authorization = "ATLASSIAN_AUTH" }
```

Atlassian's personal API token works only if your organization's administrator has turned API tokens on for its MCP server.

If the server refuses the token, OpenClank says so before the session starts, names the server, and carries on without its tools. The line says "the server refused the token (HTTP 401)" and points to `mcp-remote`, for a server that only takes a browser sign-in.

## Add a server that only takes a browser sign-in

Some hosted servers, such as Notion's, Vercel's and Sentry's, sign you in through a browser. OpenClank doesn't do that itself. [`mcp-remote`](https://github.com/geelen/mcp-remote), a small community program that needs Node, does it and passes the server through as a local one:

```sh
openclank mcp add notion -- npx -y mcp-remote https://mcp.notion.com/mcp
```

Sign in once from a shell before your first session, so the browser sign-in doesn't have to finish within the ten seconds a server has to start:

```sh
npx -p mcp-remote@latest mcp-remote-client https://mcp.notion.com/mcp
```

`mcp-remote` is fetched from npm, runs as you, outside the sandbox, and keeps its sign-in under `~/.mcp-auth`. It isn't part of OpenClank.

On Notion's Business and Enterprise plans, a workspace owner can create an MCP token instead. Add the server [with that token](#add-a-remote-server-with-a-token) at the same address, with no browser sign-in.

## Context7

[Context7](https://context7.com) is a remote server of up-to-date library documentation for agents. The first time you run `openclank setup`, with no configuration yet, its last question offers Context7; when you run setup again, it doesn't ask. `/mcp` offers it while it isn't configured. To add it yourself:

```sh
openclank mcp context7
```

In a session, `/mcp context7` does the same and [opens the session again](#in-a-session) with it.

Either command adds Context7 at `https://mcp.context7.com/mcp` and allows its tools in your own `rules.toml`, so its calls don't ask. Added from a shell, it starts with your next session. If `CONTEXT7_API_KEY` is set, it's sent as the token, for higher limits. Without a key, Context7 works with lower limits, and the line the command prints says how to add a key later. Your library questions are sent to Context7, run by Upstash, under [Upstash's privacy policy](https://upstash.com/privacy). Nothing reaches Context7 unless you add it.

## Which way a service works

As each service documents it:

| How it signs you in | Services |
| --- | --- |
| A token or API key | GitHub, GitLab, Linear, Stripe, Cloudflare, Supabase, Airtable, Context7 |
| A token, once an administrator allows it | Atlassian |
| A browser sign-in, through `mcp-remote` | Notion (or a token, on its Business and Enterprise plans), Sentry, Vercel |
| An app you register with the service first, then `mcp-remote` with `--static-oauth-client-info` | Asana, HubSpot |
| An OAuth client you create yourself, with no dynamic registration | Google Workspace (a client ID and secret from your own Google Cloud project, with "Use this client for an AI-powered agent" selected) |
| Only apps registered with the service | Slack (a Marketplace app, or an internal app created in your own workspace), Figma's remote server (a client in Figma's catalog) |

Figma's desktop app offers a local address instead:

```sh
openclank mcp add figma-desktop --url http://127.0.0.1:3845/mcp
```

The addresses and sign-in methods on this page were last checked against each service's documentation in December 2026.

## List and remove

```sh
openclank mcp list
openclank mcp remove linear
```

Removing a server also takes the rule that allowed its tools, `mcp__<server>`, out of your `rules.toml` and each project's saved rules. A server you add or remove from a shell takes effect with your next session.

## In a session

`/mcp`, or `/mcp list`, lists your servers and whether each started here, with how many tools it offers, or why it didn't start.

`/mcp add`, `/mcp remove` and `/mcp context7` change your servers without leaving the session. They take what `openclank mcp` takes and write the same file:

```text
/mcp add playwright -- npx -y @playwright/mcp@latest
/mcp add linear --url https://mcp.linear.app/mcp --bearer-token-env-var LINEAR_API_KEY
/mcp remove linear
/mcp context7
```

The session then opens again, with its messages as they were and every server started afresh. One line says what changed and what the start found:

```text
Added MCP server `context7`, and allowed its tools: started, 2 tools. The other MCP servers started again.
```

That is Context7's line with `CONTEXT7_API_KEY` set. Without it, the same line goes on to say how to add a key:

```text
For higher limits, get a key from context7.com, set CONTEXT7_API_KEY, and add `bearer_token_env_var = "CONTEXT7_API_KEY"` to its table.
```

A server that was added but didn't start says why, and that `/mcp remove <name>` takes it out, as in ``Added MCP server `other`; it didn't start: the server exited. /mcp remove other takes it out.`` That line is about the server just added: another server that didn't start again isn't named, and `/mcp` lists it.

Words are split at spaces, and single or double quotes keep a word with a space together, as in a shell. A backslash is kept as typed, so a Windows path needs no doubling, and a `${VAR}` in an `--env` value is still read from your environment:

```text
/mcp add files -- npx -y @modelcontextprotocol/server-filesystem "/home/me/My Documents"
/mcp add github --env 'GITHUB_PERSONAL_ACCESS_TOKEN=${GITHUB_TOKEN}' -- docker run -i --rm -e GITHUB_PERSONAL_ACCESS_TOKEN ghcr.io/github/github-mcp-server
```

A line `/mcp` can't read, such as one with an unclosed quote, changes nothing and shows the usage: `Use /mcp add <name> -- <command> [args...], /mcp add <name> --url <url>, /mcp remove <name> or /mcp context7.` No refusal repeats a value you typed, only a server's name.

- **History.** A `/mcp` line with `--env`, or with a `--url` that holds a `?` or an `@`, may carry a secret, so it's kept out of the input's history: Up and Ctrl+R don't bring it back. Even so, keep the value in a variable.
- **While work runs.** With a turn, an agent or a background command running, or a message waiting to be sent, a change is refused: "Wait until no turn, agent or background command runs and no message waits to be sent, or stop them, then /mcp again."
- **From a phone.** A [paired phone](../remote/) can send these commands too.

## Settings

Each server is a `[mcp_servers.<name>]` table in your own `config.toml`.

| Key | What it does |
| --- | --- |
| `command` | For a local server: the program to start |
| `args` | Its arguments |
| `env` | Variables set for it; `${NAME}` is read from your environment. The program also gets the environment a command gets, which leaves out your configured keys, the variables `env_exclude` names and the `OPENCLANK_*` variables |
| `cwd` | Where it starts; the workspace when absent |
| `url` | For a remote server: its address, over `https`, or `http` to this computer |
| `bearer_token_env_var` | The variable holding the token sent as `Authorization: Bearer` |
| `env_http_headers` | Other headers, each with the variable its value is read from |
| `http_headers` | Other headers with fixed values; keep secrets out of these |
| `enabled_tools` | The only tools offered, by the server's own names; all when absent |
| `folders` | The folders it starts in, each absolute or under `~/`; every folder when absent |

A server has either a `command` or a `url`, not both.

A server's name, the part after `mcp_servers.`, uses only letters, digits, `-` and `_`, has no `__` and doesn't end in `_`. Any other name is a configuration error naming the server, so a rule can never mean two things.

A repository's `.openclank/config.toml` can't add or change a server: a server acts as you, outside the sandbox, from the moment the session starts.

## Limit a server to some projects

`folders` limits where a server starts:

```toml
[mcp_servers.shop-db]
command = "postgres-mcp"
folders = ["~/work/shop"]
```

The server then starts only in `~/work/shop` and the folders inside it, compared by whole folder names after links are followed; it doesn't start in `~/work/shop2`.

## The tools

Each tool is offered to the model as `mcp__<server>__<tool>`, such as `mcp__github__search_issues`, with the server's own description. Characters outside letters, digits, `-` and `_` in a tool's name become `_`. If two of a server's tools end up with the same name, both are left out, with a line saying so.

An [agent file's `tools`](../agents/#your-own-agents) names a server's tool the same way, or the whole server as `mcp__<server>`.

## Calls ask

A server acts as you, outside the sandbox, so each call asks, in every mode, auto mode included:

- an allow rule naming the tool (`mcp__github__search_issues`) or its whole server (`mcp__github`) lets it run without asking, except in read mode;
- a deny rule refuses it in every mode, and an ask rule always asks;
- in read mode every call asks, and offers no "don't ask again";
- OpenClank doesn't start while a [rules file can't be read](../permissions/#a-rules-file-that-cant-be-read), and a file that breaks during a session keeps the rules last read from it.

``Yes, and don't ask again for this server's tools (`mcp__github`)`` saves one rule for the whole server, here `mcp__github`. The session then says `Added allow rule: mcp__github`, and [`/permissions remove mcp__github`](../permissions/#adding-and-removing-a-rule-in-a-session) takes it out again.

A call stops after 60 seconds or when you press Ctrl+C. The server is told the call was cancelled, and the result tells the model that the call may still take effect and to check before calling it again.

## Long results

The text of a tool's result, when over 30,000 bytes, is cut as a [command's output](../tools/#running-commands) is. The model gets about the first 15,000 bytes and the last 15,000, with a note between them, as in `[24000 bytes of output omitted]`. Up to 8 MiB of the result is kept in the [session's folder](../configuration/#files), and the result starts with a line that says so:

```text
The whole output is saved; read_output with id 23 reads any part of it.
```

The model reads it by line with [`read_output`](../tools/#running-commands), which doesn't ask. A line is cut at 2,000 characters, so a result that is one long line, as JSON often is, can't be read past that. An image or other block that isn't text is left out of the result, named by its kind. For a result over 8 MiB the line starts "The first 8 MB of the output is saved". An [agent whose file lists `tools`](../agents/#your-own-agents) needs `read_output` in the list to do the same.

## Check a server

`openclank doctor`, run from a shell, starts or reaches each server and lists its tools, or says why it couldn't, or that its `folders` leave it out here:

```text
ok    mcp files            3 tools: mcp__files__read_file, mcp__files__list_directory, mcp__files__search_files
```

In a session, [`/doctor`](../troubleshooting/#openclank-doctor) starts no server again: each server's line says what the session's start found, as in `started, 3 tools`.

A server has ten seconds to start and list its tools. A server that fails isn't announced when a session opens, or when `/clear`, `/resume` or `/fork` opens the next one: the session goes on without its tools, `/mcp` lists the server with why it didn't start, as in `slow  didn't start: the server exited`, and `/doctor` shows it as failed. [`openclank exec`](../headless/) has no `/mcp`, so it names each such server on standard error, as in ``openclank: MCP server `slow` didn't start: the server exited``, and runs without its tools. Quitting while the servers are still starting, with Ctrl+C, ends the session at once and stops them. When the session ends, each local server is stopped, along with anything it started.

OpenClank asks a server for version 2026-07-28 of the protocol first. With a server that doesn't speak it, OpenClank falls back to the `initialize` handshake of 2025-11-25, 2025-06-18, 2025-03-26 or 2024-11-05, and a server that speaks none of these fails with the version it named.

## What a remote server receives

A remote server gets the calls the model makes to its tools, with their arguments, and the token or headers you named for it. OpenClank follows no redirect from a server's address, so those headers reach that server alone. [Privacy and data](../privacy/) lists every connection OpenClank makes.

## Not supported

OpenClank doesn't sign in through a browser itself, and doesn't use a server's resources or prompts. Only tools are used.

