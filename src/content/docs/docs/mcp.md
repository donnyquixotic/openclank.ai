---
title: "MCP servers"
description: "Configure Model Context Protocol servers and decide what their tools may do."
---

OpenClank can use the tools of [Model Context Protocol](https://modelcontextprotocol.io) servers you configure. Each server is a program OpenClank starts with the session and talks to over its standard input and output.

## Adding a server

In your own `~/.config/openclank/config.toml`:

```toml
[mcp_servers.github]
command = "github-mcp-server"
args = ["stdio"]
env = { GITHUB_TOKEN = "${GITHUB_TOKEN}" }
```

| Key | What it does |
| --- | --- |
| `command` | The program to start |
| `args` | Its arguments |
| `env` | Variables set for it; `${NAME}` is read from your environment |
| `cwd` | Where it starts; the workspace when absent |
| `enabled_tools` | The only tools offered, by the server's own names; all when absent |
| `folders` | The folders it starts in, each absolute or under `~/`; every folder when absent |

A server's name, the part after `mcp_servers.`, uses only letters, digits, `-` and `_`, has no `__` and doesn't end in `_`. Any other name is a configuration error naming the server, so a rule can never mean two things.

A repository's `.openclank/config.toml` can't add or change a server: a server runs as you, outside the sandbox, from the moment the session starts.

## Limiting a server to some projects

```toml
[mcp_servers.shop-db]
command = "postgres-mcp"
folders = ["~/work/shop"]
```

The server then starts only in `~/work/shop` and the folders inside it, compared by whole folder names after links are followed; it doesn't start in `~/work/shop2`.

## The tools

Each tool is offered to the model as `mcp__<server>__<tool>`, such as `mcp__github__search_issues`, with the server's own description. Characters outside letters, digits, `-` and `_` in a tool's name become `_`. If two of a server's tools end up with the same name, both are left out, with a line saying so.

## Calls ask

A server runs as you, outside the sandbox, so each call asks, in every mode, full-auto included:

- an allow rule naming the tool (`mcp__github__search_issues`) or its whole server (`mcp__github`) lets it run without asking, except in read-only mode;
- a deny rule refuses it in every mode, and an ask rule always asks;
- in read-only mode every call asks, and offers no "don't ask again";
- while a rules file can't be read, every call asks.

"Don't ask again" saves the tool's own rule.

A call stops after 60 seconds or when you press Ctrl-C. The server is told the call was cancelled, and the result says it may still take effect, so check before asking again.

## Checking a server

`openclank doctor` starts each server and lists its tools, or says why it didn't start, or that its `folders` leave it out here:

```text
ok    mcp files            14 tools: mcp__files__read_file, mcp__files__read_text_file, ...
```

A server that fails to start in a session gets a line before the session starts, and the session goes on without its tools. When the session ends, each server is stopped, along with anything it started.

## Not supported

Servers over HTTP, OAuth sign-in, and a server's resources and prompts. Only tools are used.
