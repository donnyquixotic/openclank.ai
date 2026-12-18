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

Setup asks:

1. **The endpoint.** OpenRouter comes first; then the model makers Anthropic, DeepSeek, Google Gemini, OpenAI and xAI; the hosts of open models Fireworks AI, Groq, Hugging Face and Together AI; the servers on your machine, LM Studio, Ollama and a local server; and last, another endpoint that speaks the OpenAI or the Anthropic protocol. [What setup offers](../models/#what-setup-offers) has the numbered list. Enter its number; the first, OpenRouter, is the default. A named endpoint takes its own name, such as `openrouter`, and models are then named `endpoint/model`: the endpoint's name followed by the model's name there.
2. **For some endpoints, its address and a name.** For a local server, Ollama or LM Studio, setup asks for the address, with the usual one filled in. For another OpenAI- or Anthropic-compatible endpoint, it asks for a name of your own and the address.
3. **The key.** Paste it, or give `$NAME` for an environment variable that holds it. A local server, Ollama or LM Studio can go without one. A pasted key goes into the system keychain; if the keychain can't take it, setup says so and keeps it in a file only you can read.
4. **The model.** Where OpenClank has a list for the endpoint, setup shows it with prices per million tokens and one model marked as recommended: enter a number, or the name the endpoint uses for any other model. For Ollama, LM Studio or a local server, it lists the models the server says it serves. Otherwise, as for xAI and the hosts of open models, it asks for the name: `Model, as the endpoint names it:`. For a model OpenClank doesn't know, setup says so: its cost shows as "price unknown", with assumed limits you can change in the configuration.

Setup tries the model with a short request that offers it a tool, which nothing runs. "It answered and called the tool." means the model works here. "It answered but didn't call the tool it was offered; OpenClank needs a model that supports tool calls." means it may not, and setup saves it anyway; "It answered." alone means the reply was cut short before any call. If the model didn't answer, setup asks before saving anyway. It then writes `~/.config/openclank/config.toml`, or `%APPDATA%\openclank\config.toml` on Windows, and says where.

The first time, when there's no configuration yet, setup last asks whether to add [Context7](../mcp/#context7), up-to-date library documentation for agents; Enter means yes. Nothing reaches Context7 unless you say yes.

Run setup again to add another endpoint or change the default model; it then asks nothing about Context7. `/mcp` in a session, or `openclank mcp context7`, adds Context7 later.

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
- `/help` lists every command, and the keys used most.

Press Esc to stop a turn, and Ctrl+C twice or Ctrl+D on an empty input to quit. `openclank --continue` picks up the session you used last in the folder.

<figure class="recording">
  <video controls preload="none" width="1600" height="900" poster="/recordings/first-session.png">
    <source src="/recordings/first-session.webm" type="video/webm">
    <source src="/recordings/first-session.mp4" type="video/mp4">
  </video>
  <figcaption>A first session in ask mode, in a sample project: a question, then a change whose two edits and test run are each approved with <code>y</code>.</figcaption>
</figure>

## Where to next

- [Full-auto](../full-auto/): hand over a whole task and let it run inside the sandbox.
- [Coming from another tool](../coming-from/): what you already know, under its name here.
- [Sessions](../sessions/): the screen, keys, goals, queued messages and resuming.
- [Permissions](../permissions/): the four modes and the rules.
- [Models](../models/): more endpoints, prices, effort and roles.
- [Troubleshooting](../troubleshooting/): what `openclank doctor` tells you.
