---
title: "Quickstart"
description: "Install OpenClank, set up a model and run your first session in a project, in about five minutes."
---

:::note[Coming in December 2026]
OpenClank isn't released yet, so the install commands in step 1 don't work yet. v1.0.0 is coming in December 2026; follow [@OpenClank on X](https://x.com/OpenClank) for the announcement.
:::

Three steps: install `openclank`, set up a model once, then start a session in a project.

## 1. Install

On macOS or Linux:

```sh
curl -fsSL https://openclank.ai/install.sh | sh
```

On Windows, in PowerShell:

```powershell
irm https://openclank.ai/install.ps1 | iex
```

Then check it in a new terminal with `openclank --version`. [Install](../install/) has the scripts' choices and building from source.

## 2. Set up a model

```sh
openclank setup
```

Setup asks four things:

1. **The endpoint.** OpenRouter, OpenAI, Anthropic, a local server, Ollama, LM Studio, Google Gemini, DeepSeek, or another endpoint that speaks the OpenAI or the Anthropic protocol. Enter its number; the first is the default.
2. **A name for it,** such as `openrouter`. Models are then named `endpoint/model`, the endpoint's name followed by the model's name on that endpoint.
3. **The key.** Paste it, or give `$NAME` for an environment variable that holds it. A local server, Ollama or LM Studio can go without one, and for those setup also asks for the address, with the usual one filled in. A pasted key goes into the system keychain; if the keychain can't take it, setup says so and keeps it in a file only you can read.
4. **The model,** from the endpoint's list with prices per million tokens, or by the name the endpoint uses. For a model OpenClank doesn't know, its cost shows as "price unknown".

Setup tries the model with a short request and says whether it answered; if it didn't, it asks before saving anyway. It then writes `~/.config/openclank/config.toml`, or `%APPDATA%\openclank\config.toml` on Windows, and says where. Run it again to add another endpoint or change the default model.

To try OpenClank without any account, use the built-in echo model, which repeats what you send and costs nothing:

```sh
openclank exec --model echo/echo "Hello."
```

## 3. Start a session

In the folder of a project:

```sh
cd ~/projects/shop
openclank
```

The first time in a folder, OpenClank asks whether you trust it, since it reads the folder's instructions and runs the commands you allow there. Choose "Trust and continue" and press Enter to start; the answer is remembered.

Type a request and press Enter. The reply streams as it arrives, and the status line shows the model, the mode and what the session has cost so far.

Some first things to try:

- "What does this project do?" OpenClank reads files without asking.
- "Add a test for the price rounding, and run the tests." It asks before each edit and each command that changes something; answer `y` for yes, `n` for no, or `a` for "Yes, and don't ask again", which adds a rule.
- `/diff` shows what changed, and `/undo` takes back the last turn's file changes.
- `/help` lists every command.

Press Esc to stop a turn, and Ctrl+C twice or Ctrl+D on an empty input to quit. `openclank --continue` picks up the newest session in the folder again.

<figure class="recording" data-pending>
  <figcaption>A first session, from the trust question to the first approved edit.</figcaption>
</figure>

## Where to next

- [Full-auto](../full-auto/): hand over a whole task and let it run inside the sandbox.
- [Coming from another tool](../coming-from/): what you already know, under its name here.
- [Sessions](../sessions/): the screen, keys, goals, queued messages and resuming.
- [Permissions](../permissions/): the four modes and the rules.
- [Models](../models/): more endpoints, prices, effort and roles.
- [Troubleshooting](../troubleshooting/): what `openclank doctor` tells you.
