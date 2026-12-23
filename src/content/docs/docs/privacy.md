---
title: "Privacy and data"
description: "OpenClank has no telemetry. What it stores on your computer, every connection it makes, and what your model's provider sees."
---

OpenClank runs on your computer and talks to the endpoints you configure. It has no telemetry, and this page lists every connection it makes.

## No telemetry

OpenClank sends nothing to its authors, or to any server you didn't choose. There are:

- No analytics or usage statistics.
- No crash reports: a crash writes one line to your terminal, with your keys removed.
- No update check: to update, run the install command again.
- No account, sign-in or licence check.
- No identifier for you, your computer or your session in any request.

This is by design, and it's a claim about OpenClank itself: the program on your computer. What the model endpoint you chose does with the requests it receives is up to its provider; see [What your provider sees](#what-your-provider-sees).

## Every connection OpenClank makes

| Goes to | What is sent | When |
| --- | --- | --- |
| The model endpoint you configured | The session's contents: your messages, the instructions in force, the tools' definitions, and what the model reads or runs, such as file contents and command output | Every turn of a session or an agent, and one short request when `openclank setup` tries a model |
| Each model endpoint you configured | One request for its list of models, with none of the endpoint's key, user name or password and nothing from a session, to see that something answers there | Only when you run `openclank doctor`, or `/doctor` in a session |
| A web page's server | A request for that page, with no cookies | When the model uses `web_fetch`, which asks for any host outside the documentation sites it reads freely |
| `openrouter.ai` | A request for its public list of models, with no key | Only when you run `openclank models refresh` |
| The relay you configured for the [phone remote](../remote/) | The session's screen and what the phone sends back, encrypted end to end between your computer and a phone you paired; the relay sees encrypted bytes, their sizes and timing, and the addresses connecting. The relay's secret goes with the connection, to prove this computer to it | Only while the phone remote is on, with `/remote` or `--remote` |
| The page address you configured for the [phone remote](../remote/) | One plain GET request for the page, with no cookies, no secret and no pairing code. OpenClank follows no redirect from it. Through a tunnel, the request reaches the tunnel first | Once each time `/remote` or `--remote` shows a code, after the session has joined the relay, to check that the page can be reached |
| A remote MCP server you configured | The list of its tools, each call's arguments, and the token or headers you set for it | When a session starts or `openclank doctor` checks it, and when the model calls one of its tools; [what a remote server receives](../mcp/#what-a-remote-server-receives) has the detail |

A request to a model endpoint, a web page, `openrouter.ai` or a remote MCP server carries the header `User-Agent: openclank/<version>`; the phone remote's connections, to the relay and to its page, carry none. A model request also carries that endpoint's key, which goes to that endpoint and nowhere else: OpenClank follows no redirect with it. OpenClank adds no header that names an app, a site or a user, and uses a proxy only when your environment names one.

Three things OpenClank starts make connections of their own:

- **Commands.** A command the model runs, such as `git push` or `npm install`, reaches what that command reaches, as your [mode and rules](../permissions/) allow. In auto mode, sandboxed commands reach no network unless you turn it on.
- **Local MCP servers.** A local [MCP server](../mcp/) is a program you configured, which OpenClank starts on your computer and speaks to over its standard input and output. What a server sends elsewhere is up to that server, and a call to one of its tools asks unless an allow rule names it.
- **Hooks.** A [hook](../hooks/) is a command you put in your own configuration, and it reaches what that command reaches.

The install script downloads the release and its `SHA256SUMS` from GitHub when you run it.

Context7, which the first `openclank setup` and `/mcp` offer, is a remote MCP server like any other: nothing reaches it unless you add it, and then it gets the library questions the model asks it; see [Context7](../mcp/#context7).

The [phone remote](../remote/) is off until you turn it on. Besides the relay and its page in the table:

- **`openclank relay`** is the relay itself, which you run on a server of your own or which a session starts on your computer for a tunnel. It makes no connection of its own, with one exception: `openclank relay --domain` contacts Let's Encrypt, the certificate authority, for its certificate, and Let's Encrypt connects back to the server to check the name.
- **Your phone's browser** loads the page from that relay and connects only to it. The page loads nothing from anywhere else.
- **Your phone browser's push service** gets nothing: OpenClank sends no push notifications to the phone.
- **A tunnel** in front of a relay on your computer, such as Tailscale or Cloudflare, is a program you run, and carries what the relay does.

## What your provider sees

Your endpoint's provider receives everything in a model request, under that provider's own terms: its retention, its logging and whether it trains on what it receives are set by your account with it, not by OpenClank. A gateway such as [OpenRouter](../openrouter/) passes each request on to the provider that runs the model, so both see it; check the gateway's privacy settings for which providers it may route to.

If you set a [fallback model](../models/#a-fallback-model), a turn or a session that moves to it sends the whole conversation to the fallback's endpoint, so that provider sees it too. After a refusal or an endpoint that can't be reached, the session stays on the fallback, and each later turn goes there until you switch back with `/model`. None is set unless you set one, and a project's files can't.

A [local model](../local-models/) keeps all of it on your computer.

## What stays on your computer

| What | Linux | macOS | Windows |
| --- | --- | --- | --- |
| Configuration and rules | `~/.config/openclank` | `~/.config/openclank` | `%APPDATA%\openclank` |
| Sessions, one file of JSON lines each | `~/.local/share/openclank` | `~/Library/Application Support/openclank` | `%APPDATA%\openclank` |
| The prompt history, what you sent, which Up and Ctrl+R use in later sessions: `history.jsonl`, each line with its project folder | The same data folder | The same | The same |
| Keys, and the phone remote's secrets | The system keychain, or a file only you can read, in the configuration's `keys` folder | The same | Credential Manager, or a file in the configuration's `keys` folder |

[Files](../configuration/#files) names every file and folder in the two folders, and what each holds.

A [session's record](../session-records/) holds everything the session did, and it's never uploaded. OpenClank never writes a key into `config.toml`, never shows it on screen, and never sends it to a command. In session records, the prompt history, on screen, in `exec` output and in requests, a marker replaces it.

## Windows and MXC

On Windows, auto's sandbox is Microsoft Execution Containers (MXC), a part of Windows that writes diagnostic events of its own. OpenClank is built so that those events stay on your computer as local Windows events, which nothing uploads. The build fails rather than produce a binary that routes them to Windows's diagnostic data, and each release is checked for it.

## Keeping secrets out

- The file tools leave out files named by the secret patterns, such as `.env` or a private key.
- A command that names a secret file asks in every mode.
- The variables that hold keys are left out of every command's environment.

The [security model](../security/) says what these controls cover and where they stop.

## Removing it all

[Uninstall](../uninstall/) lists every folder OpenClank leaves behind.
