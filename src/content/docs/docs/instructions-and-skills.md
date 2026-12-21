---
title: "Instructions and skills"
description: "AGENTS.md files as standing instructions, and skills for one kind of task."
---

## AGENTS.md

OpenClank reads `AGENTS.md` files as standing instructions, the convention many coding tools share. A session starts with:

1. your personal file, `~/.config/openclank/AGENTS.md`, for how you like to work everywhere;
2. each `AGENTS.md` from the repository's top down to the folder you started in.

An `AGENTS.md` deeper in the repository is added the first time the model reads a file beneath it, so a folder's own conventions arrive when the work reaches it. A file the secret patterns name is never read.

A session starts with at most 32 KiB of instructions. A file that would take the total past that is left out, with every file after it, and the model is told that more was omitted. A deeper `AGENTS.md` adds at most 32 KiB: the rest of it is cut, and the model is told so.

`/init` has the model look over the project and draft an `AGENTS.md` for you to review: its build and test commands, layout and conventions. In the first session after you trust a folder that has no `AGENTS.md`, the start says so once: `No AGENTS.md here · /init drafts one`.

Instructions are guidance for the model. They can't change what the tools may do: that's decided by your [permissions](../permissions/) alone, whatever a file says.

## Skills

A skill is a set of instructions for one kind of task, in a `SKILL.md` file in a folder of its own:

```text
~/.config/openclank/skills/release-notes/SKILL.md
<repository>/.openclank/skills/release-notes/SKILL.md
```

Skills are also read from `.agents/skills/` in your home folder and in the repository, the folders other tools such as Codex read, so a skill kept there works in each without a copy:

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
- You invoke one yourself with `/release-notes`, and the text after it replaces `$ARGUMENTS`.
- A skill can't take the name of a built-in command such as `/model`; one that tries is skipped, with a line saying so.
- A skills folder of the repository's that leads outside it, through a link, is left out, with a line saying so.
- A skill's name is 1 to 64 lowercase letters, digits and hyphens; without `name`, it's the name of the skill's folder. A `SKILL.md` holds at most 100 KiB. A skill that breaks either rule, or has no `description`, is left out, with a line saying so.
- The prompt lists the first 1,024 characters of a description.

### Which skill wins

When two skills have the same name, the first of these folders wins:

1. `~/.config/openclank/skills/`
2. `~/.agents/skills/`
3. `<repository>/.openclank/skills/`
4. `<repository>/.agents/skills/`

So a skill of yours wins over the project's, and within yours or the project's, OpenClank's own folder wins. [Agents](../agents/#your-own-agents) collide the other way round: the project's agent wins over yours.

### Built-in skills

`/commit`, `/pr`, `/review`, `/test` and `/fix` are built in, and you invoke them; see [Commands](../commands/#built-in-skills). A skill of yours or the project's with the same name replaces one.

Like instructions, skills are guidance and grant no permissions.
