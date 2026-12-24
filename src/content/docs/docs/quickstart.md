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

In a project's folder, run `openclank`:

```sh
cd ~/projects/shop
openclank
```

The first time, with nothing set up yet, `openclank` starts setup by itself. Setup asks:

1. **The endpoint.** Enter its number; the first, OpenRouter, is the default.
2. **For some endpoints, its address and a name.**
3. **The API key.** Paste it, or enter `$NAME` for an environment variable that holds it.
4. **The model.** Choose one from the list setup shows, or enter its name.

A model is then named `endpoint/model`, such as `openrouter/anthropic/claude-sonnet-5.6`. Setup tests the connection to the model with a short request, then writes `~/.config/openclank/config.toml`, or `%APPDATA%\openclank\config.toml` on Windows, and says where. [What setup asks](../models/#what-setup-asks) in Models explains each question and what setup says about its test of the model.

This first setup ends by asking if you'd like to add [Context7](../mcp/#context7), up-to-date library documentation for agents; press Enter for yes. Nothing reaches Context7 unless you say yes.

Once setup has saved, the session opens in that folder. Run `openclank setup` later to add another endpoint or change the default model. You can run [`/setup`](../models/#setup-in-a-session) in `openclank` anytime to add another endpoint or model, or run `/mcp context7` to add Context7 later.

## 3. Start a session

After the first setup the session opens by itself. From then on, start one in a project's folder:

```sh
cd ~/projects/shop
openclank
```

The first time you start it in a folder, OpenClank asks whether you trust the folder, because it reads the folder's instructions and runs the commands you allow there. If the [sandbox](../sandbox/) can't be used there, the screen says why and how to fix it. Choose "Trust and continue" and press Enter to start; OpenClank remembers the answer.

Type a request and press Enter. The reply streams as it arrives, and the status line shows the model, the mode and what the session has cost so far.

Some first things to try:

- "What does this project do?" The model reads files without asking.
- "Add a test for the price rounding, and run the tests." OpenClank asks before each edit and each command that changes something; answer `y` for yes, `n` for no, or `a` for "Yes, and don't ask again", which adds a rule and says which.
- `/diff` shows what changed, and `/undo` takes back the last turn's file changes.
- `/help` lists every command, and the keys used most.

Press Esc to stop a turn, and Ctrl+C twice or Ctrl+D on an empty input to quit. `openclank --continue` continues the session you used last in the folder.

<figure class="recording">
  <video class="dark-only" controls preload="none" width="1920" height="1080" poster="/recordings/first-session.png">
    <source src="/recordings/first-session.webm" type="video/webm">
    <source src="/recordings/first-session.mp4" type="video/mp4">
  </video>
  <video class="light-only" controls preload="none" width="1920" height="1080" poster="/recordings/first-session-light.png">
    <source src="/recordings/first-session-light.webm" type="video/webm">
    <source src="/recordings/first-session-light.mp4" type="video/mp4">
  </video>
  <figcaption>A first session in ask mode, in a sample project, with a stand-in model whose replies are written in advance: a question, then a change whose two edits and test run are each approved with <code>y</code>.</figcaption>
</figure>

## Where to next

- [Auto mode](../auto/): hand over a whole task and let it run inside the sandbox.
- [Coming from another tool](../coming-from/): the OpenClank name for what you already know.
- [Sessions](../sessions/): the screen, keys, goals, queued messages and continuing a session.
- [Permissions](../permissions/): the four modes and the rules.
- [Models](../models/): more endpoints, prices, effort and roles.
- [Troubleshooting](../troubleshooting/): what `openclank doctor` tells you.
