---
title: "Instructions and skills"
description: "AGENTS.md files as standing instructions, and skills for one kind of task."
---

OpenClank takes standing instructions from `AGENTS.md` files, and instructions for one kind of task from skills. Both guide the model; neither grants a permission.

## AGENTS.md

OpenClank reads `AGENTS.md` files as standing instructions, a convention many coding tools share. A session starts with:

1. your personal file, `~/.config/openclank/AGENTS.md`, for how you like to work everywhere;
2. each `AGENTS.md` from the repository's top down to the folder you started in.

An `AGENTS.md` deeper in the project is added the first time the model reads a file beneath it, so the model gets a folder's own conventions when the work reaches that folder. An `AGENTS.md` that a secret pattern names is never read. A change to an `AGENTS.md` the session has read isn't picked up during the session, unlike a change to a [skill or an agent](#changes-during-a-session): it's read when a session starts.

A session starts with at most 32 KiB of instructions. A file that would take the total past that is left out, with every file after it, and the model is told that more was omitted. A deeper `AGENTS.md` adds at most 32 KiB: the rest of it is cut, and the model is told so.

`/init` has the model look over the project and draft an `AGENTS.md` for you to review: its build and test commands, layout and conventions. The first session after you trust a folder that has no `AGENTS.md` shows this line once, as it starts: `No AGENTS.md here · /init drafts one`.

Instructions are guidance for the model. They can't change what the tools may do. Your [permissions](../permissions/) alone decide that, whatever a file says.

## Skills

A skill is a set of instructions for one kind of task, in a `SKILL.md` file in a folder of its own:

```text
~/.config/openclank/skills/release-notes/SKILL.md
<repository>/.openclank/skills/release-notes/SKILL.md
```

Skills are also read from `.agents/skills/` in your home folder and in the project, the folders other tools such as Codex read, so a skill kept there works in each tool without a copy:

```text
~/.agents/skills/release-notes/SKILL.md
<repository>/.agents/skills/release-notes/SKILL.md
```

The file starts with YAML frontmatter, then the instructions:

```markdown
---
name: release-notes
description: Drafts release notes from the commits since the last tag.
---

List the commits since the last tag with `git log --oneline <tag>..HEAD`,
group them by kind, and write notes in the style of CHANGELOG.md.
$ARGUMENTS
```

- Each skill's name and description go in the model's prompt, and the model reads the whole file when it decides to use one.
- You run a skill yourself with `/` and its name, such as `/release-notes`, and the text after it replaces `$ARGUMENTS`.
- A skill can't take the name of a built-in command such as `/model`; a skill that does is skipped, with a line saying so.
- A project's skills folder that leads outside the project, through a link, is left out, with a line saying so.
- A skill's name is 1 to 64 lowercase letters, digits and hyphens; without `name`, it's the name of the skill's folder. A `SKILL.md` holds at most 100 KiB. A skill that breaks either rule, or has no `description`, is left out, with a line saying so.
- The prompt lists the first 1,024 characters of a description.

### Which skill wins

When two skills have the same name, the first of these folders wins:

1. `~/.config/openclank/skills/`
2. `~/.agents/skills/`
3. `<repository>/.openclank/skills/`
4. `<repository>/.agents/skills/`

So a skill of yours wins over the project's, and within yours or the project's, OpenClank's own folder wins over `.agents/skills/`. [Agents](../agents/#your-own-agents) collide the other way round: the project's agent wins over yours.

### Changes during a session

At the start of each turn, the session looks again in every folder it reads skills and [agents](../agents/#your-own-agents) from, yours and the project's. A skill or an agent file that you or the model added, changed or deleted takes effect from that turn, with no restart: the `/` menu lists a new skill as soon as you type `/`, and `/name` runs it in the message that follows.

The session notes what it found, a line each, before the turn's reply:

```text
skill release-notes added
skill release-notes changed
skill release-notes dropped
agent migrations added (model: local/qwen3-coder)
agent migrations changed (model: local/qwen3-coder)
agent migrations dropped
```

- A turn that finds nothing new notes nothing.
- An agent's added or changed line names the model its file names. With `model: inherit` or no `model`, it names none.
- A skill counts as changed when its description or the folder it comes from changes. An edit to the instructions below the frontmatter isn't noted, and needs no note: the file is read whole each time the skill is used.
- An agent counts as changed when its description, tools, model, prompt or folder changes.
- An agent whose `name` is `explorer`, `reviewer` or `worker` is noted as `changed`, not `added`, since its file takes the built-in agent's place; deleting the file is noted as `changed` too, as the built-in one comes back.
- A file that can't be used is left out, with the same line a session's start gives, such as ``the skill in <path> is left out: SKILL.md starts with no frontmatter``. It's noted once, not again at each turn.
- A skill that takes a [built-in skill's](#built-in-skills) name gets a second line, after the turn's `added`, `changed` and `dropped` lines, as in ``<path>/SKILL.md replaces the built-in skill test``. It's noted once, not again at each turn.
- A session you resume finds what is there as it starts, and notes nothing for what changed while it was closed.
- An agent that is already running keeps the skills and the file it started with.

Without `--json`, [`openclank exec`](../headless/#what-it-prints) prints each note on standard error, after `openclank: `. With `--json --stream`, the notes come as a `found` line.

### Built-in skills

`/commit`, `/pr`, `/review`, `/test`, `/fix` and `/create` are built in, and you run them yourself; [Built-in skills](../commands/#built-in-skills) says what each does. A skill of yours or the project's with the same name replaces one, and a line names the file that does:

```text
<path>/SKILL.md replaces the built-in skill commit
```

When the session starts, the line is printed before the interface opens, after `openclank: `. For a skill added [during a session](#changes-during-a-session), the session notes it at the start of the turn that finds the skill.

### Writing one with /create

`/create` has the model write a new skill or agent file for the project:

```text
/create skill drafts release notes from the commits since the last tag
/create agent checks a migration for data loss and a way back
```

- `/create skill` and what it should do writes `.openclank/skills/<name>/SKILL.md` in the project. `/create agent` writes `.openclank/agents/<name>.md`, an [agent](../agents/#your-own-agents).
- `/create` alone, or with text that starts with neither word, has the model ask which of the two you want and what it should do.
- The model picks a short name and uses what the conversation shows. It's told to ask before overwriting a file that exists, to give an agent the fewest tools its job needs, to list `read_output` beside `shell` or MCP tools, and to set an agent's `model` only if you asked.
- The model writes the file in a turn of its own, so it costs what a turn costs, and the write is an edit like any other: it asks first in `ask` mode, and in `read` mode, which `/plan` switches to, the model has no tool to write it with.
- It's told to write into the project. For a skill or an agent in every project, move it to your own `~/.config/openclank/skills/` or `~/.config/openclank/agents/`.
- The skill works at once as `/<name>`, and the agent from your next message. Read the file over first: it's the model's draft.

Like instructions, skills and agents are guidance and grant no permissions.
