---
title: CLI
description: Every OpenClank command and option, as the program's own help prints them.
---

This page is written from the program itself: each block is what the command prints for `--help`. It was last written from `openclank 0.1.0`, at revision `2372401` of the source.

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
  completion  Prints a shell's completion script for `openclank`
  help        Print this message or the help of the given subcommand(s)

Options:
      --resume <SESSION_ID>  Continues a session of this directory, by its id
      --continue             Continues the newest session of this directory
      --mode <MODE>          The permission mode to start in, over the configured `mode`; ask by default [possible values: read-only, ask, auto-edit, full-auto]
      --no-sandbox           Runs full-auto's commands as you, without the sandbox or asking
  -h, --help                 Print help
  -V, --version              Print version
```

## openclank exec

```text
Runs a prompt without the interface and prints what happens

Usage: openclank exec [OPTIONS] [PROMPT]

Arguments:
  [PROMPT]  The prompt; piped standard input is attached to it, or is the prompt when this is absent

Options:
      --continue                Continues the newest session of this directory
      --json                    Print every record as a JSON line, exactly as the session file holds it
      --stream                  With --json, also print text, reasoning and spending as they stream
      --model <ENDPOINT/MODEL>  The model, as endpoint/model; it wins over the model variable and the configured model
      --mode <MODE>             How calls are decided, over the configured `mode`: in `ask`, the default, anything that would ask is refused, since nobody can answer here; `auto-edit` also allows edits [possible values: read-only, ask, auto-edit, full-auto]
      --no-sandbox              Runs full-auto's commands as you, without the sandbox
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

## openclank completion

```text
Prints a shell's completion script for `openclank`

Usage: openclank completion [SHELL]

Arguments:
  [SHELL]  [default: bash] [possible values: bash, elvish, fish, powershell, zsh]

Options:
  -h, --help  Print help
```
