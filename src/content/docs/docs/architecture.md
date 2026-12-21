---
title: "Architecture"
description: "The six crates, the engine and its front-ends, session records, permissions and the sandbox."
---

OpenClank is written in Rust, as one program built from six crates. Dependencies point inward: the program depends on everything, the provider adapters and the interface depend on the engine, and the engine depends on no other crate of the project. The phone remote's two crates don't depend on the engine.

| Crate | Holds |
| --- | --- |
| `openclank-core` | The engine: commands and events, the session loop, session records, the system prompt, skills, agents, the workspace and its tools, permissions, redaction, and the provider contract |
| `openclank-providers` | The provider adapters (OpenAI-compatible, OpenAI Responses, Anthropic Messages and the built-in echo), the model catalog, `web_fetch`'s client and the client for remote MCP servers |
| `openclank-tui` | The terminal interface |
| `openclank-noise` | The phone remote's encryption: the Noise handshakes that pair and reconnect a phone, and the encrypted channel after them, built for the program and for the phone's page |
| `openclank-page` | The phone remote's page, compiled to WebAssembly: it pairs the phone, paints the session's screen and sends its keys |
| `openclank` | The program: arguments, setup, keys, configuration, `doctor`, `exec`, the command runner and the sandbox, the runner for hooks, the MCP client, and the phone remote with its relay |

## The engine and its front-ends

The engine runs a session and knows nothing of terminals. A front-end sends it commands, such as a message, an approval's answer, a cancel or a mode switch, and receives events: records as they're written, and transient ones such as streaming text and the cost so far. The interface and `exec` are two front-ends of the same engine, which is why both show the same things.

A turn is a loop: the engine sends the session so far and the tools on offer to the model, streams the reply, and decides, then runs, each tool call the reply makes. It ends when the model answers without calling a tool, or on a cancel.

## Session records

Each session is one append-only file of JSON lines in the data folder, one record per line: the header with the model and the workspace, then every input, request outcome, tool call, decision, approval and result, in order. `--json` prints these lines as they're written. Continuing a session rebuilds it from its file; an action whose record shows it started but not finished is shown as interrupted and never run again automatically.

Keys are redacted from everything a session writes or shows: each configured key is replaced wherever it appears, in records, output and errors.

## Providers

An adapter turns the engine's request into an endpoint's protocol and its streamed answer back into events. The OpenAI-compatible adapter covers OpenRouter, Ollama, local servers and the other chat-completions endpoints; the Responses adapter covers OpenAI and xAI; the Anthropic adapter speaks the Messages API. The catalog supplies each model's prices, context and capabilities, which decide what a request may carry and how the cost and the context meter are counted.

## Tools and the workspace

The file tools resolve every path against the folder the session started in, with links followed, and check each one the same way: inside the workspace or not, named by a secret pattern or not, protected from writes or not. The shell tool runs each command in a fresh shell in its own process group, so Ctrl+C and a timeout stop everything it started. Long output is cut to a bound and kept, up to 8 MiB, for `read_output`, and so is a long result from an MCP tool.

## Permissions

The permission policy is code, never a file the model or a project can change. A command line is read into the simple commands it runs; deny rules and the built-in deny list are checked in every part, then ask rules, then each top-level part must be allowed by the mode, an allow rule or the built-in read mode list. Your rules live outside the project, and a project's `.openclank/config.toml` can only add ask and deny rules and secret exclusions. Instructions, skills and agents are text for the model and grant nothing.

## The sandbox

In auto mode, a command runs in the operating system's sandbox: bubblewrap with a seccomp filter on Linux, Seatbelt on macOS, Microsoft Execution Containers on Windows. The sandbox allows writes to the workspace and the session's temporary folder only, keeps `.git`, `.openclank` and OpenClank's files read-only, and gives no network unless you turn it on. A command that needs more runs outside, as you, and asks unless your allow rules cover it.

## MCP

The MCP client starts each configured local server in its own process group and speaks JSON-RPC over its standard input and output, or reaches a remote one at its address over streamable HTTP, and offers the server's tools to the engine beside its own. The engine decides each call as it decides a command run outside the sandbox. When the session ends, each local server's group is stopped.

## Hooks

The engine runs your hooks at three points: before a tool call, after it, and when a turn ends. Each is a command the program runs as you, outside the sandbox, with the call as JSON on its standard input; its exit code and output can refuse the call, add to its result, or start another turn, and each run is recorded. A hook can't allow a call: the permission policy still decides.
