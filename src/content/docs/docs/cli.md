---
title: CLI
description: Every OpenClank command and option, as the program's own help prints them.
---

This page is written from the program itself: each block is what the command prints for `--help`. It was last written from `openclank 0.1.0`, at revision `0e239130` of the source.

## openclank

```text
OpenClank, a terminal coding harness

Usage: openclank [OPTIONS]
       openclank <COMMAND>

Commands:
  exec        Runs a prompt without the interface and prints what happens
  doctor      Checks the configuration and what a session needs
  setup       Picks an endpoint and a model and stores the endpoint's key
  models      Updates the model catalog
  mcp         Adds, lists and removes the MCP servers in your configuration
  relay       Serves the relay a session and its phone's page connect through
  remote      Forgets the phones paired for remote
  completion  Prints a shell's completion script for `openclank`
  help        Print this message or the help of the given subcommand(s)

Options:
      --resume <SESSION_ID>     Continues a session of this directory, by its id
      --continue                Continues the session of this directory used last
      --mode <MODE>             The permission mode to start in, over the configured `mode`; ask by default [possible values: read-only, ask, auto-edit, full-auto]
      --model <ENDPOINT/MODEL>  The model, as endpoint/model; it wins over the model variable and the configured model
      --no-sandbox              Runs full-auto's commands as you, without the sandbox or asking
      --remote                  Turns remote on as the session starts, for your phone
  -h, --help                    Print help
  -V, --version                 Print version
```

## openclank exec

```text
Runs a prompt without the interface and prints what happens

Usage: openclank exec [OPTIONS] [PROMPT]

Arguments:
  [PROMPT]  The prompt; piped standard input is attached to it, or is the prompt when this is absent

Options:
      --continue                Continues the session of this directory used last
      --json                    Print every record as a JSON line, exactly as the session file holds it
      --stream                  With --json, also print text, reasoning and spending as they stream
      --model <ENDPOINT/MODEL>  The model, as endpoint/model; it wins over the model variable and the configured model
      --mode <MODE>             How calls are decided, over the configured `mode`: in `ask`, the default, anything that would ask is refused, since nobody can answer here; `auto-edit` also allows edits [possible values: read-only, ask, auto-edit, full-auto]
      --no-sandbox              Runs full-auto's commands as you, without the sandbox
      --max-budget-usd <USD>    Sends no further request once the run's spending, its agents' included, reaches this many dollars; replies already on their way can take it past
  -h, --help                    Print help
```

## openclank doctor

```text
Checks the configuration and what a session needs

Usage: openclank doctor

Options:
  -h, --help  Print help
```

## openclank setup

```text
Picks an endpoint and a model and stores the endpoint's key

Usage: openclank setup

Options:
  -h, --help  Print help
```

## openclank models

```text
Updates the model catalog

Usage: openclank models <COMMAND>

Commands:
  refresh  Downloads OpenRouter's list of models, with their prices and limits, for every later session
  help     Print this message or the help of the given subcommand(s)

Options:
  -h, --help  Print help
```

## openclank models refresh

```text
Downloads OpenRouter's list of models, with their prices and limits, for every later session

Usage: openclank models refresh

Options:
  -h, --help  Print help
```

## openclank mcp

```text
Adds, lists and removes the MCP servers in your configuration

Usage: openclank mcp <COMMAND>

Commands:
  add       Adds a server that each session starts, `openclank mcp add <name> -- <command> [args...]`, or reaches, `openclank mcp add <name> --url <url>`
  list      Lists the servers in your configuration
  remove    Removes a server from your configuration
  context7  Adds Context7, up-to-date library documentation for agents, and allows its tools
  help      Print this message or the help of the given subcommand(s)

Options:
  -h, --help  Print help
```

## openclank mcp add

```text
Adds a server that each session starts, `openclank mcp add <name> -- <command> [args...]`, or reaches, `openclank mcp add <name> --url <url>`

Usage: openclank mcp add [OPTIONS] <NAME> [-- <COMMAND>...]

Arguments:
  <NAME>        Its name: letters, digits, `-` and `_`
  [COMMAND]...  The command that starts it, and its arguments, after `--`

Options:
      --env <KEY=VALUE>             A variable set for the server, as `KEY=VALUE`; repeat it for more. A `${VAR}` in a value is read from your environment
      --url <URL>                   The address of a server reached over streamable HTTP: https, or http to this machine
      --bearer-token-env-var <VAR>  The variable holding the token sent to the address as `Authorization: Bearer`
  -h, --help                        Print help
```

## openclank mcp list

```text
Lists the servers in your configuration

Usage: openclank mcp list

Options:
  -h, --help  Print help
```

## openclank mcp remove

```text
Removes a server from your configuration

Usage: openclank mcp remove <NAME>

Arguments:
  <NAME>

Options:
  -h, --help  Print help
```

## openclank mcp context7

```text
Adds Context7, up-to-date library documentation for agents, and allows its tools

Usage: openclank mcp context7

Options:
  -h, --help  Print help
```

## openclank relay

```text
Serves the relay a session and its phone's page connect through

Usage: openclank relay [OPTIONS]

Options:
      --domain <DOMAIN>  Serves this domain on ports 443 and 80, with a certificate from Let's Encrypt
      --local            Serves only this machine, for a tunnel in front of it
      --port <PORT>      The port `--local` serves [default: 7443]
  -h, --help             Print help
```

## openclank remote

```text
Forgets the phones paired for remote

Usage: openclank remote <COMMAND>

Commands:
  forget  Forgets a paired phone, or every one with `--all`; one connected to a session is cut off at once
  help    Print this message or the help of the given subcommand(s)

Options:
  -h, --help  Print help
```

## openclank remote forget

```text
Forgets a paired phone, or every one with `--all`; one connected to a session is cut off at once

Usage: openclank remote forget [OPTIONS] [NAME]

Arguments:
  [NAME]  The phone's name, as `/remote` lists it

Options:
      --all
  -h, --help  Print help
```

## openclank completion

```text
Prints a shell's completion script for `openclank`

Usage: openclank completion [SHELL]

Arguments:
  [SHELL]  [default: bash] [possible values: bash, elvish, fish, powershell, zsh]

Options:
  -h, --help  Print help
```
