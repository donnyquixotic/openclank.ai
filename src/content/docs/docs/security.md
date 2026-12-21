---
title: "Security model"
description: "What OpenClank defends against, the controls it relies on, what it doesn't cover, and how to report a vulnerability."
---

OpenClank runs actions a model asks for against a repository on your computer. This page says what can go wrong, what stands in the way, and where the protection stops.

OpenClank is pre-release. The controls below are the design the implementation follows; until v1.0.0 ships, no security guarantee is made for any build.

## What can go wrong

Four actors matter:

| Actor | Threat |
| --- | --- |
| The model | Its output is untrusted, and may ask for destructive or escalating actions |
| Repository content and fetched pages | May carry instructions written to mislead the model |
| The commands the model asks to run | May destroy data or send secrets elsewhere |
| You | May run in auto mode on a repository you don't trust |

## Controls

- **One policy for every call.** The [permission modes](../permissions/) and your rules decide what the model may do. Every tool call passes through the same policy, and nothing in a repository, a skill or an instruction file can widen it.
- **A sandbox in auto mode.** Commands run inside the operating system's [sandbox](../sandbox/): bubblewrap on Linux, Seatbelt on macOS and Microsoft Execution Containers on Windows. Writes stay in the project and the session's temporary folder, `.git` and the project's configuration are read-only, and there's no network unless you turn it on in your own configuration. Without a working sandbox, auto mode refuses to start unless you turn the sandbox off, with `--no-sandbox` or `/permissions auto --no-sandbox`; the session then shows that it's off.
- **What leaves the sandbox runs as you.** That's what you approve on a prompt, and what your own rules allow outside it, such as the Git commands of an [autonomy switch](../permissions/#autonomy-switches).
- **Secret files stay out.** The file tools leave out files named by the secret patterns. The keys OpenClank holds are kept out of every command's environment, sent only to their own endpoints, and replaced by a marker in session records, the prompt history, on screen, in `exec` output and in requests.
- **Extensions from your own configuration only.** [MCP servers](../mcp/) and [hooks](../hooks/) come from your configuration, never a repository's. Each MCP tool call asks unless an allow rule names it, and a hook can refuse a call but never allow one. Both run as you, outside the sandbox.
- **Pushing asks.** `git push` asks by default, force pushes included. The push switch or a rule of your own can allow it, and then force pushes run too, so protect branches you never want rewritten in your Git host's settings. `git push --mirror` asks whatever your rules allow.
- **A visible cost.** The status line shows what the session has spent, counted from the usage each endpoint reports. A model without a known price shows its cost as unknown.

## What is not covered

- **Running without the sandbox.** With `--no-sandbox`, or after `/permissions auto --no-sandbox` for the rest of a session, auto runs commands as you: use it only where you trust the repository.
- **Detecting misleading instructions.** Instruction files are guidance and never authority, and tool results are labelled as data, but OpenClank doesn't detect text written to mislead the model.
- **A secret the model was allowed to read.** If the model writes one into a file you then commit, reviewing the diff is the control.
- **What your MCP servers and hooks do.** They're programs you chose, running as you; check what one sends before you add it.
- **What your credentials can reach.** A command you allow runs with your credentials, so it can change whatever they reach on a remote service: a repository, a cloud account, a deployed system. OpenClank protects your folder and your computer, not those. Limit what the credentials themselves can do.

## The phone remote

The [phone remote](../remote/) is off until you turn it on. The session never listens on the network: it connects out to a relay you run, which forwards bytes it can't read. A paired phone has your keyboard's power, and [From your phone](../remote/#security-and-privacy) lists who can see or do what.

The session is encrypted end to end with Noise. Reconnecting mixes in a pre-shared key the phone made when it paired: the phone keeps it beside its own key in the page's storage, and your computer keeps it with its own remote key, in the keychain or in a private file in the configuration's `keys` folder. A pre-shared key protects recorded sessions if X25519 is later broken, as WireGuard's optional key does. It has two limits. The key never changes, so someone who later takes it from the phone or the computer, and can break X25519, can read every recorded session of that phone. And the relay's HTTPS has no such key, so someone who can break today's public-key cryptography in real time could serve your phone a changed page.

## Reporting a vulnerability

Report a vulnerability privately, by email to security@openclank.ai. Once the repository is public, at the first release, [GitHub's private vulnerability reporting](https://github.com/donnyquixotic/openclank/security/advisories/new) for it works too. Don't open a public issue for a security problem. Reports are acknowledged within three days, and a confirmed report gets a fix or a mitigation plan within thirty days.
