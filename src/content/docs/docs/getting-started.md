---
title: "Getting started"
description: "Set up a model with oclank setup and run your first session in a project."
---

After [installing](../install/), set up a model once, then start a session in a project.

## Set up a model

```sh
oclank setup
```

Setup asks four things:

1. **The endpoint.** OpenRouter, OpenAI, Anthropic, a local server, Ollama, or another OpenAI-compatible endpoint. Enter its number; the first is the default.
2. **A name for it,** such as `openrouter`. Models are then named `endpoint/model`, the endpoint's name followed by the model's name on that endpoint.
3. **The key.** Paste it, or give `$NAME` for an environment variable that holds it. A local server or Ollama can go without one. A pasted key goes into the system keychain; if the keychain can't take it, setup says so and keeps it in a file only you can read.
4. **The model,** from the endpoint's list with prices per million tokens, or by the name the endpoint uses. For a model OpenClank doesn't know, its cost shows as "price unknown".

Setup tries the model with a short request and says whether it answered; if it didn't, it asks before saving anyway. It then writes `~/.config/oclank/config.toml` and says where. Run it again to add another endpoint or change the default model.

To try OpenClank without any account, use the built-in echo model, which repeats what you send and costs nothing:

```sh
oclank exec --model echo/echo "Hello."
```

## Start a session

In the folder of a project:

```sh
cd ~/projects/shop
oclank
```

The first time in a folder, OpenClank asks whether you trust it, since it reads the folder's instructions and runs the commands you allow there. Answer `y` to start; the answer is remembered.

Type a request and press Enter. The reply streams as it arrives, and the status line shows the model, the mode and what the session has cost so far.

Some first things to try:

- "What does this project do?" OpenClank reads files without asking.
- "Add a test for the price rounding, and run the tests." It asks before each edit and each command that changes something; answer `y` for yes, `n` for no, or pick "don't ask again" to add a rule.
- `/diff` shows what changed, and `/undo` takes back the last turn's file changes.
- `/help` lists every command.

Press Ctrl-C to stop a turn, and Ctrl-D on an empty input to quit. `oclank --continue` picks up the newest session in the folder again.

## Where to next

- [Sessions](../sessions/): keys, views, queued messages and resuming.
- [Permissions](../permissions/): the four modes and the rules.
- [Models](../models/): more endpoints, prices, effort and roles.
- [Troubleshooting](../troubleshooting/): what `oclank doctor` tells you.
