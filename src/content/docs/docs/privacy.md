---
title: "Privacy and data"
description: "What oclank stores on your machine, what it sends, and to whom."
---

oclank runs on your machine and talks to the endpoints you configure. This page says what goes where.

## What stays on your machine

| What | Where |
| --- | --- |
| Configuration and rules | `~/.config/oclank` |
| Sessions, one file of JSON lines each | `~/.local/share/oclank` on Linux, `~/Library/Application Support/oclank` on macOS |
| Keys | The system keychain, or a file only you can read beside the configuration |

A key is never written into `config.toml`, never shown on screen, and never sent to a command. In session records, on screen, in `exec` output and in requests it is replaced by a marker.

## What is sent, and to whom

| What | Goes to | When |
| --- | --- | --- |
| Your messages, the instructions in force, and what the model reads or runs: file contents and command output | The model endpoint you chose | Every turn |
| The address of a page | That page's server | When the model uses `web_fetch`, which asks for any host outside the documentation sites it reads freely |
| A request for the model list | OpenRouter | When you run `oclank models refresh` |
| Whatever a server's tools send | The [MCP servers](../mcp/) you configured | When the model calls one of their tools, which asks |

Your endpoint's provider sees what a session sends it, under that provider's own terms. A [local model](../local-models/) keeps all of it on your machine.

:::note[To be confirmed before release]
A plain statement of what oclank sends to its own authors. The documentation describes no telemetry or analytics; this note should become that statement once it's confirmed against the release.
:::

## Keeping secrets out

- The file tools leave out files named by the secret patterns, such as `.env` or a private key.
- A command that names a secret file asks in every mode.
- The variables that hold keys are left out of every command's environment.

The [security model](../security/) says what these controls cover and where they stop.

## Removing it all

[Uninstall](../uninstall/) lists every folder oclank leaves behind.
