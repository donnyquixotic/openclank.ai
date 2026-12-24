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
| You | May run in auto mode on a project you don't trust |

## Controls

- **One policy for every call.** The [permission modes](../permissions/) and your rules decide what the model may do. Every tool call passes through the same policy, and nothing in a repository, a skill or an instruction file can widen it.
- **A sandbox in auto mode.** Commands run inside the operating system's [sandbox](../sandbox/): bubblewrap on Linux, Seatbelt on macOS and Microsoft Execution Containers on Windows. Writes stay in the project and the session's temporary folder, `.git` and the project's configuration are read-only, and there's no network unless you turn it on in your own configuration. Without a working sandbox, auto mode refuses to start, and a command the sandbox can't take is refused, never run outside it unasked. The sandbox is off only while the session is in [`auto (no sandbox)`](../permissions/#auto-without-the-sandbox), a mode only you choose; the session shows that it's off.
- **No new `.git` at the top of your folder.** A repository's configuration and hooks run programs when Git is next used there, outside the sandbox. Where the folder you start in has no repository of its own, auto keeps an empty `.git` folder there that sandboxed commands can't write, so none can make a `.git` in its place, and the Git that OpenClank starts doesn't open a bare repository a command wrote there. Git you run yourself still can. [Auto mode where the folder has no repository](#auto-mode-where-the-folder-has-no-repository) says how, and where it stops.
- **What leaves the sandbox runs as you.** That's what you approve on a prompt, and what your own rules allow outside it, such as the Git commands of an [autonomy switch](../permissions/#autonomy-switches).
- **Secret files stay out.** The file tools leave out files named by the secret patterns. The keys OpenClank holds are kept out of every command's environment, sent only to their own endpoints, and replaced by a marker in session records, the prompt history, on screen, in `exec` output and in requests.
- **Extensions from your own configuration only.** [MCP servers](../mcp/) and [hooks](../hooks/) come from your configuration, never a repository's. Each MCP tool call asks unless an allow rule names it, and a hook can refuse a call but never allow one. Both run as you, outside the sandbox.
- **Pushing asks.** `git push` asks by default, force pushes included. The push switch or a rule of your own can allow it, and then force pushes run too, so protect branches you never want rewritten in your Git host's settings. `git push --mirror` asks whatever your rules allow.
- **A visible cost.** The status line shows what the session has spent, counted from the usage each endpoint reports. A model without a known price shows its cost as unknown.

## What is not covered

- **Running without the sandbox.** In [`auto (no sandbox)`](../permissions/#auto-without-the-sandbox), which you choose with `--mode auto --no-sandbox`, with `/permissions auto --no-sandbox` or as your saved `mode`, commands run as you: use it only where you trust the project. In your home folder or at a root, file edits reach all of it too. An [agent](../agents/#what-an-agent-may-do) started in it keeps auto mode after you switch away, so its file edits in the workspace go on unasked.
- **Detecting misleading instructions.** Instruction files are guidance and never authority, and tool results are labelled as data, but OpenClank doesn't detect text written to mislead the model.
- **A secret the model was allowed to read.** If the model writes one into a file you then commit, reviewing the diff is the control.
- **What your MCP servers and hooks do.** They're programs you chose, running as you; check what one sends before you add it.
- **What your credentials can reach.** A command you allow runs with your credentials, so it can change whatever they reach on a remote service: a repository, a cloud account, a deployed system. OpenClank protects your folder and your computer, not those. Limit what the credentials themselves can do.

## Auto mode where the folder has no repository

Auto is best started at a repository's top. In a plain folder or a repository's subfolder, two things stand in for the missing `.git`, and only the first covers Git you run yourself there.

This applies where the folder you start in holds no repository itself: a plain folder, or a subfolder of a repository. A folder holds a repository when it has a `.git` file, as a worktree has, or a `.git` folder with a `HEAD` in it. In a repository's top folder or a worktree, nothing here changes.

**An empty `.git` folder.** When auto starts with the sandbox, as a session starts in auto or when you switch to it, OpenClank makes an empty `.git` folder in the folder you start in. The sandbox keeps it read-only, as it keeps any `.git` there, so a sandboxed command can't fill it, remove it, rename it or put anything in its place. This is the same on Linux, macOS and Windows. Git takes an empty `.git` for no repository: in a repository's subfolder, Git still finds the repository above. The folder stays until the session ends, even after you leave auto mode, and is then removed if it's still empty. When several sessions on the same folder have started auto, the last one to end removes it. An empty `.git` folder that was there before is treated the same, and removed too. With `--no-sandbox`, none is made.

**One Git setting.** A sandboxed command can still write a repository's own files, such as `HEAD` and `config`, straight into the folder, and Git would open that as a bare repository. So in these folders, in every mode, what OpenClank starts gets the Git setting `safe.bareRepository=explicit`: the model's commands inside and outside the sandbox, your `!` commands, hooks, and MCP servers that run as programs. With it, Git opens a bare repository only where `--git-dir` or `GIT_DIR` names it. The setting is passed in the environment, as `GIT_CONFIG_COUNT` with a `GIT_CONFIG_KEY_` and a `GIT_CONFIG_VALUE_` variable, after any settings you pass that way yourself. It wins over those and over your Git configuration files. A command can still override it, with `-c safe.bareRepository=all` or by setting the `GIT_CONFIG_` variables itself. Whether the folder has a repository of its own is decided once, when the session starts. The Git that OpenClank runs itself for `/diff` has the setting in every folder.

What this doesn't cover:

- **Any other `.git` below the top.** Only the `.git` at the top of the folder you start in is protected, in a repository too. A sandboxed command can still make or change a nested repository, a submodule's `.git` file, or a `.git` file in a subfolder that points back at repository files it wrote elsewhere in the folder. Git run in such a subfolder outside the sandbox uses that configuration.
- **A bare layout in a repository's subfolder.** In a repository's top folder or a worktree the Git setting isn't passed. A sandboxed command can write `HEAD`, `config` and the rest into a subfolder, and Git run in that subfolder outside the sandbox opens it as a bare repository, with its configuration.
- **Git you run yourself.** Git, or a tool that uses it, such as an editor or a shell prompt that shows Git status, run outside OpenClank in a folder a sandboxed command wrote to gets no setting from OpenClank. `git config --global safe.bareRepository explicit` covers the bare layout there.
- **Git older than 2.38.** `safe.bareRepository` came with Git 2.38. An older Git ignores the setting without a message, so there the empty `.git` folder is the only protection.

What you may notice:

- **In a bare repository**, a Git command OpenClank starts in these folders needs `--git-dir` or `GIT_DIR`; so does a tool that runs Git inside a bare clone it keeps. Without one it fails with ``fatal: cannot use bare repository '<folder>' (safe.bareRepository is 'explicit')``.
- **`rg` in a repository's subfolder** doesn't apply the `.gitignore` files above the subfolder while the empty `.git` is there; `rg --no-require-git` does. Git itself and OpenClank's own search tools still apply them.
- **An empty `.git` left behind.** A session killed outright, as by `kill -9`, a crash or a power cut, can't remove it, and neither can one that couldn't write OpenClank's data folder; one that is interrupted, ended or loses its terminal still does. It's harmless. Delete it when no session is running in that folder: taken away under a running auto session, a sandboxed command that is still running can make a `.git` of its own. The next session there that starts auto with the sandbox removes it as it ends.
- **Auto refuses when it can't make the folder.** If the empty `.git` can't be made for a reason a command could undo, such as a folder you can't write to, auto doesn't start (started with `--mode auto`, OpenClank exits with the message) and no sandboxed command runs: ``The sandbox can't make an empty `<folder>/.git`, which keeps commands from making a repository there (<reason>). Make the folder writable for you, or use another mode.`` On a read-only filesystem, where a command couldn't make one either, commands run without it.

## Files your configuration links to

You can keep OpenClank's files somewhere else and link them into place, as a dotfiles repository does. When `config.toml`, your `rules.toml`, a project's saved `rules.toml` in the data folder, `phones.toml`, the `keys` folder or a key in it, or `trusted-folders.json` is a link, the real file behind it is protected like the file itself, whether that file exists yet or not:

- The edit tools refuse it.
- In allow mode, a `cp` or `mv` that names it, or a folder that holds it, asks, unless an allow rule of yours covers the command.
- The sandbox keeps it read-only.

Linked skills, agents and `AGENTS.md` stay editable where they lead.

While such a link leads to a file inside the workspace that doesn't exist, a sandboxed command could make that file. So a start in auto stops, a switch to auto is refused unless this session's sandbox had already started, and sandboxed commands are refused, each with a message that names the link:

```text
Not run: the sandbox can't protect `/home/you/.config/openclank/rules.toml`, because it links to `/home/you/project/rules.toml`, which doesn't exist and a command could make. Make that file or remove the link, or use another mode or auto (no sandbox).
```

`openclank doctor`, run in that folder, gives the same reason on its sandbox line.

One limit is known, on Linux: a linked file that is replaced by rename while a sandboxed command is running can be written by that one command.

## The phone remote

The [phone remote](../remote/) is off until you turn it on. The session never listens on the network: it connects out to a relay you run, which forwards bytes it can't read. A paired phone has your keyboard's power, and [From your phone](../remote/#security-and-privacy) lists who can see or do what.

The session is encrypted end to end with Noise. Reconnecting mixes in a pre-shared key the phone made when it paired: the phone keeps it beside its own key in the page's storage, and your computer keeps it with its own remote key, in the keychain or in a private file in the configuration's `keys` folder. A pre-shared key protects recorded sessions if X25519 is later broken, as WireGuard's optional key does. It has two limits. The key never changes, so someone who later takes it from the phone or the computer, and can break X25519, can read every recorded session of that phone. And the relay's HTTPS has no such key, so someone who can break today's public-key cryptography in real time could serve your phone a changed page.

## Reporting a vulnerability

Report a vulnerability privately, by email to security@openclank.ai. Once the repository is public, at the first release, [GitHub's private vulnerability reporting](https://github.com/donnyquixotic/openclank/security/advisories/new) for it works too. Don't open a public issue for a security problem. Include the version or commit, your operating system, the steps that reproduce the problem and what it lets an attacker do. Reports are acknowledged within three days, and a confirmed report gets a fix or a mitigation plan within thirty days.
