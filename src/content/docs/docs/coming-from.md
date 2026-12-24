---
title: "Coming from another tool"
description: "What you already know from Claude Code, Codex, opencode or Gemini CLI, and what it is called in OpenClank."
---

If you've used another terminal coding tool, most of what you know carries over. This page gives the OpenClank name for each familiar idea.

## The same idea, here

| You know | In OpenClank |
| --- | --- |
| `AGENTS.md`, `CLAUDE.md` or `GEMINI.md` | [`AGENTS.md`](../instructions-and-skills/#agentsmd): your own in `~/.config/openclank/`, then each one from the repository's top down to the folder you start in |
| Skills in `SKILL.md` files | The same files, in `~/.config/openclank/skills/` or the repository's `.openclank/skills/`, and in `.agents/skills/` in your home folder or the repository, where Codex keeps them; run one as `/<skill>` ([Skills](../instructions-and-skills/#skills)) |
| Subagents | [Agents](../agents/): Markdown files in `~/.config/openclank/agents/` or `.openclank/agents/`, plus the built-in `explorer`, `reviewer` and `worker` |
| Background & parallel agents | Every [agent](../agents/#in-the-background) runs in the background, up to six at once by default. They work in your folder, and you follow them in `/tasks`. An agent can't be given a Git worktree of its own |
| MCP servers, local or remote | [MCP servers](../mcp/): `openclank mcp add`, kept in your own `config.toml`, and `/mcp` in a session, where `/mcp add` adds one too |
| Hooks: `PreToolUse`, `PostToolUse`, `Stop` | The same events and fields, as [hooks](../hooks/) in your own `config.toml` |
| `/goal` | [`/goal <condition>`](../sessions/#goals), checked by a judge after each turn |
| Permission or approval modes | [Four modes](../permissions/#modes): `read`, `ask`, `allow` and `auto`, with your own [rules](../permissions/#rules) |
| A sandbox for commands | [The sandbox](../sandbox/), which auto mode uses unless you turn it off: bubblewrap on Linux, Seatbelt on macOS, Microsoft Execution Containers on Windows |
| Headless or non-interactive runs: `claude -p`, `codex exec`, `opencode run` | [`openclank exec`](../headless/) |
| Resuming a session | `openclank --continue`, `openclank --resume <id>` or `/resume` ([Sessions](../sessions/#continuing-a-session)) |
| Plan mode | [`/plan <task>`](../plan-to-pull-request/#1-plan), which explores in `read` mode and proposes a plan for you to accept |
| `/model`, `/effort`, `/clear`, `/compact`, `/cost`, `/diff`, `/review`, `/theme`, `/mcp` | The same names ([Commands](../commands/)) |
| Checkpoints or rewind | `/undo`, which puts back the files the last turn changed |
| A settings file | [`config.toml` and `rules.toml`](../configuration/) in `~/.config/openclank/`, also editable in the session with `/config` |

## What's different

- **The model is yours to choose.** OpenClank isn't tied to one provider. An [endpoint](../models/) is any server that speaks the OpenAI chat-completions protocol, OpenAI's Responses API, as OpenAI and xAI offer it, or Anthropic's Messages API, and a model is named `endpoint/model`.
- **A repository can't widen what the model may do.** Its `.openclank/config.toml` takes only stricter [rules](../permissions/#what-a-repository-can-set). Your modes, rules and endpoints live outside the repository.
- **Auto mode means sandboxed.** [Auto mode](../auto/) starts only with a working sandbox. Running without it is a mode of its own, [`auto (no sandbox)`](../permissions/#auto-without-the-sandbox), which only you choose: with `--mode auto --no-sandbox` when you start, with `/permissions auto --no-sandbox` during a session, or as your saved `mode`.
- **Only `AGENTS.md` is read.** If a project keeps its instructions in `CLAUDE.md` or `GEMINI.md`, copy or link that file to `AGENTS.md`.
- **Skills in `.agents/skills/` work as they are; `.claude/skills/` isn't read.** That covers Codex's `~/.agents/skills/` and a repository's `.agents/skills/`. Copy or move Claude Code's skills to one of the [skills folders](../instructions-and-skills/#skills).
- **No telemetry.** OpenClank sends nothing to its authors: no analytics, no crash reports, no update check. [Privacy and data](../privacy/) lists every connection it makes.
- **No plugins in v1.0.0.** Skills, agents, MCP servers and hooks in your own configuration are the ways to extend it.

## A first hour

1. Start `openclank` in a project that has an `AGENTS.md`. The first run starts setup: choose the endpoint you already pay for; the [Quickstart](../quickstart/#2-set-up-a-model) walks through it. `openclank setup` changes the choice later.
2. If the project has no `AGENTS.md`, run `/init` to draft one.
3. Skills already in `~/.agents/skills/` work as they are. Copy any others, such as those in `~/.claude/skills/`, into `~/.config/openclank/skills/` or `~/.agents/skills/`; each keeps its `SKILL.md`.
4. Add your MCP servers with `openclank mcp add`, and your hooks under `[[hooks.<event>]]` in `config.toml`.
5. Keep the [Cheat sheet](../cheat-sheet/) open for the first day.
