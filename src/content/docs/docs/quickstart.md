---
title: "Quickstart"
description: "Install OpenClank, set up a model and run your first session in a project, in about five minutes."
---

:::note[Coming in December 2026]
OpenClank isn't released yet, so the install commands in step 1 don't work yet. v1.0.0 is coming in December 2026; follow [@OpenClank on X](https://x.com/OpenClank) for the announcement.
:::

This page takes you through three steps: install `openclank`, set up a model once, then start a session in a project.

## 1. Install

On macOS or Linux:

```sh
curl -fsSL https://openclank.ai/install.sh | sh
```

On Windows, in PowerShell:

```powershell
irm https://openclank.ai/install.ps1 | iex
```

Then check it in a new terminal with `openclank --version`. [Install](../install/) has the scripts' options and how to build from source.

## 2. Set up a model

```sh
openclank setup
```

Setup asks:

1. **The endpoint.** OpenRouter comes first; then the model makers Anthropic, DeepSeek, Google Gemini, OpenAI and xAI; the hosts of open models Fireworks AI, Groq, Hugging Face and Together AI; the servers on your computer, LM Studio, Ollama and a local server; and last, another endpoint that speaks the OpenAI or the Anthropic protocol. [What setup offers](../models/#what-setup-offers) has the numbered list. Enter an endpoint's number; the first, OpenRouter, is the default. A named endpoint takes its own name, such as `openrouter`, and models are then named `endpoint/model`: the endpoint's name followed by the model's name there.
2. **For some endpoints, its address and a name.** For a local server, Ollama or LM Studio, setup asks for the address, with the usual one filled in. For another OpenAI- or Anthropic-compatible endpoint, it asks for a name of your own and the address.
3. **The API key.** Paste it, or enter `$NAME` for an environment variable that holds it. A local server, Ollama or LM Studio can be set up without one. Setup stores a pasted key in the system keychain; if the keychain can't store it, setup says so and keeps the key in a file only you can read.
4. **The model.** What setup shows depends on the endpoint:
   - Where OpenClank has a list for the endpoint, setup shows it with prices per million tokens and one model marked as recommended. Enter a number, or the name the endpoint uses for any other model.
   - For Ollama, LM Studio or a local server, setup lists the models the server says it serves.
   - Otherwise, as for xAI and the hosts of open models, setup asks for the name: `Model, as the endpoint names it:`.

   For a model OpenClank doesn't know, setup says so. The model's cost then shows as "price unknown", and it gets assumed limits that you can change in your configuration.

Setup then tries the model with a short request that offers it a tool. Nothing runs the tool. What setup says next tells you the result:

| Setup says | What it means |
| --- | --- |
| "It answered and called the tool." | The model works here |
| "It answered but didn't call the tool it was offered; OpenClank needs a model that supports tool calls." | The model may not work here; setup saves it anyway |
| "It answered." alone | The reply was cut short before any call |

If the model doesn't answer, setup asks before it saves the model anyway. It then writes `~/.config/openclank/config.toml`, or `%APPDATA%\openclank\config.toml` on Windows, and says where.

The first time, when you have no configuration yet, setup ends by asking whether to add [Context7](../mcp/#context7), up-to-date library documentation for agents; press Enter for yes. Nothing reaches Context7 unless you say yes.

Run setup again to add another endpoint or change the default model; it then asks nothing about Context7. [`/setup`](../models/#setup-in-a-session) does the same from inside a session. `/mcp context7` in a session, or `openclank mcp context7`, adds Context7 later.

To try OpenClank without any account, use the built-in echo model, which repeats what you send and costs nothing:

```sh
openclank exec --model echo/echo "Hello."
```

## 3. Start a session

In a project's folder:

```sh
cd ~/projects/shop
openclank
```

The first time you start it in a folder, OpenClank asks whether you trust the folder, because it reads the folder's instructions and runs the commands you allow there. If the [sandbox](../sandbox/) can't be used there, the screen says why and how to fix it. Choose "Trust and continue" and press Enter to start; OpenClank remembers the answer.

Type a request and press Enter. The reply streams as it arrives, and the status line shows the model, the mode and what the session has cost so far.

Some first things to try:

- "What does this project do?" The model reads files without asking.
- "Add a test for the price rounding, and run the tests." OpenClank asks before each edit and each command that changes something; answer `y` for yes, `n` for no, or `a` for "Yes, and don't ask again", which adds a rule.
- `/diff` shows what changed, and `/undo` takes back the last turn's file changes.
- `/help` lists every command, and the keys used most.

Press Esc to stop a turn, and Ctrl+C twice or Ctrl+D on an empty input to quit. `openclank --continue` continues the session you used last in the folder.

<figure class="recording" data-pending>
  <figcaption>A first session, from the trust question to the first approved edit.</figcaption>
</figure>

## Where to next

- [Auto mode](../auto/): hand over a whole task and let it run inside the sandbox.
- [Coming from another tool](../coming-from/): the OpenClank name for what you already know.
- [Sessions](../sessions/): the screen, keys, goals, queued messages and continuing a session.
- [Permissions](../permissions/): the four modes and the rules.
- [Models](../models/): more endpoints, prices, effort and roles.
- [Troubleshooting](../troubleshooting/): what `openclank doctor` tells you.
