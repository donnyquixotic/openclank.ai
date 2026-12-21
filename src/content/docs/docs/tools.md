---
title: "Tools"
description: "The tools OpenClank offers the model: what each does, its arguments and limits, and when it asks."
---

The model works through twelve built-in tools, and through the tools of any [MCP servers](../mcp/) you configure. Your [permissions](../permissions/), never the tool, decide whether a call runs, asks or is refused.

## Reading

Paths are relative to the workspace, the folder the session started in. `list`, `glob` and `grep` skip files that `.gitignore` leaves out, and none of the four opens a file that a [secret pattern](../privacy/#keeping-secrets-out) names. A read outside the workspace asks.

| Tool | What it does | Arguments | Limits |
| --- | --- | --- | --- |
| `read` | Reads a text file, or a range of its lines, numbered from 1 | `path`; `offset`, the first line; `limit`, the most lines | 2,000 lines and 100 KiB a call; a line is cut at 2,000 characters; a file over 16 MiB is refused |
| `list` | Lists one folder; folders end with `/` | `path`, the workspace when absent | 1,000 entries |
| `glob` | Finds files by a name pattern such as `**/*.rs`, newest first | `pattern`; `path`, where to search | 1,000 paths |
| `grep` | Searches file contents with a regular expression, and returns `path:line: text` for each match | `pattern`; `path`; `glob`, to narrow the files; `ignore_case` | 200 matching lines, each cut at 500 characters; skips binary files and files over 16 MiB |

A path is at most 4,096 characters and a pattern 1,024. A `glob` or `grep` call stops after 60 seconds, and a `read` or `list` call after 30.

## Changing files

| Tool | What it does | Arguments | Limits |
| --- | --- | --- | --- |
| `edit` | Replaces one exact string in a file the model has read. The string must occur exactly once | `path`, `old_string`, `new_string` | Each string at most 64 KiB; a file over 16 MiB is refused |
| `write` | Creates a file, or replaces a whole file the model has read that hasn't changed since | `path`, `content` | Content at most 256 KiB; a file over 16 MiB isn't replaced |

In read mode, `edit` and `write` aren't offered. An edit whose string isn't found fails, and the model reads the file again; one whose string is found more than once fails, and the model retries with more of the text around it. If the file changed since it was read, the edit still applies when the string matches exactly once. `/undo` puts back what a turn's edits and writes changed.

## Running commands

| Tool | What it does | Arguments | Limits |
| --- | --- | --- | --- |
| `shell` | Runs a command in the workspace, with bash on Linux and macOS, or `sh` where there's no bash, and PowerShell 7 on Windows, or Windows PowerShell 5.1 where there's no PowerShell 7; returns its exit status and output | `command`; `timeout_s`; `background`; `outside_sandbox` | Stops after 120 seconds by default, 3,600 at most; a background command has no timeout |
| `stop_command` | Stops a command started with `background`, and what it started | `id`, the one its `shell` result gave | |
| `read_output` | Reads any part of a command's whole output, when the result was cut, or a background command's output so far | `id`, the number shown in the cut result or returned when the background command started; `offset` and `limit`, in lines | 2,000 lines a call |

Each `shell` call starts a fresh shell in its own process group, or its own job on Windows, so a timeout or Ctrl+C stops everything it started. A `background` command, such as a dev server or a watcher, returns at once and runs on until it exits or is stopped; it is listed in [`/tasks`](../agents/#following-the-work-tasks), and it stops when the session ends. Output is cut to about 30 KB in the session, with a note, and up to 8 MiB of it is kept for `read_output`.

In auto mode, `outside_sandbox` marks a command that needs more than the [sandbox](../sandbox/) gives. It then asks, unless your allow rules cover it; [What leaves without asking](../sandbox/#what-leaves-without-asking) says what counts.

## Fetching pages

| Tool | What it does | Arguments | Limits |
| --- | --- | --- | --- |
| `web_fetch` | Fetches a web page and returns its text | `url` | A URL of at most 2,048 characters; downloads at most 5 MiB, and returns at most 100 KiB of text; stops after 60 seconds |

`http` is upgraded to `https`. A redirect to another host isn't followed: the result names the target, so the model can fetch it next if it's needed.

These documentation hosts are fetched without asking: `docs.rs`, `doc.rust-lang.org`, `crates.io`, `developer.mozilla.org`, `docs.python.org`, `pypi.org`, `nodejs.org`, `www.npmjs.com`, `go.dev`, `pkg.go.dev`, `learn.microsoft.com`, `docs.github.com`, `react.dev`, `www.typescriptlang.org`, `vuejs.org`, `svelte.dev`, `nextjs.org`, `angular.dev`, `tailwindcss.com`, `docs.djangoproject.com`, `fastapi.tiangolo.com`, `kotlinlang.org`, `docs.swift.org`, `dart.dev`, `api.flutter.dev`, `docs.ruby-lang.org`, `www.php.net`, `en.cppreference.com`, `docs.astral.sh`, `docs.docker.com`, `kubernetes.io`, `git-scm.com`, `www.postgresql.org`, `www.sqlite.org`, `developer.android.com`, `developer.apple.com`, `docs.aws.amazon.com`, `cloud.google.com`, `docs.npmjs.com`, `docs.anthropic.com` and `platform.openai.com`.

The list is matched whole: a host that merely ends in `docs.rs` isn't on it. Any other host asks, unless a `fetch` [rule](../permissions/#rules) of yours names it, or in auto mode the [autonomy switch](../permissions/#autonomy-switches) that fetches any site is on.

## Planning and delegating

| Tool | What it does | Arguments | Limits |
| --- | --- | --- | --- |
| `todo` | Keeps a short list of the task's steps, shown to you. Each call replaces the whole list | `items`, each with `text` and a `status` of `pending`, `in_progress` or `done` | 50 items of 500 characters |
| `delegate` | Hands a task to an [agent](../agents/), which works in a session of its own, in your folder, and returns only its final message. The call returns at once, and the report arrives later as a message | `agent`, `task` | Six agents at once by default; [`max_agents`](../configuration/) sets the number, up to 20 |

An agent can be given every tool except `delegate`, so an agent can't delegate.

## MCP tools

Each tool of a configured server is offered as `mcp__<server>__<tool>`. A server runs as you, outside the sandbox, so its calls ask in every mode unless an allow rule names the tool or its server; in read mode they always ask. See [MCP servers](../mcp/#calls-ask).
