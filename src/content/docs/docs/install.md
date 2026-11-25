---
title: "Install"
description: "Install oclank on Linux or macOS, update it, or build it from source."
---

oclank is one program, `oclank`, for Linux (x86_64 and aarch64) and macOS (Apple silicon and Intel).

## macOS and Linux

```sh
curl -fsSL https://oclank.ai/install.sh | sh
```

The script:

1. works out your platform, and names it if there's no release for it;
2. downloads the release's `SHA256SUMS` and the archive for your platform;
3. checks the archive against its sum, and installs nothing if they differ;
4. puts `oclank` in `~/.local/bin`, replacing an older one only once the new one has been checked;
5. prints the version it installed.

If `~/.local/bin` isn't on your `PATH`, the script prints the one line that adds it for your shell, naming the shell's startup file. It doesn't edit the file itself. On Ubuntu, `~/.profile` adds `~/.local/bin` once the folder exists, so logging in again also works.

Then check it in a new terminal:

```sh
oclank --version
oclank doctor
```

## Windows

:::note[Coming]
Windows builds and passes its tests, and a beta follows v0.1.0. This section will carry its install line when the beta is out; [Platform support](../platforms/) has the state of each platform.
:::

## Choices

| Variable | What it does |
| --- | --- |
| `OCLANK_INSTALL_DIR` | Installs into this folder instead of `~/.local/bin` |
| `OCLANK_VERSION` | Installs this version, such as `0.1.0`, instead of the latest |

For example:

```sh
curl -fsSL https://oclank.ai/install.sh | OCLANK_INSTALL_DIR=~/bin sh
```

## Updating

Run the install line again. It replaces `oclank` in place, and a failed download or a mismatched sum leaves the working install as it was.

## Building from source

With a Rust toolchain:

```sh
git clone https://github.com/donnyquixotic/openclank
cd openclank
cargo install --locked --path crates/oclank
```

## Shell completions

```sh
oclank completion bash > ~/.local/share/bash-completion/completions/oclank
oclank completion zsh  > "${fpath[1]}/_oclank"
oclank completion fish > ~/.config/fish/completions/oclank.fish
```

`oclank completion` also prints scripts for elvish and PowerShell.

## Uninstalling

[Uninstall](../uninstall/) lists the program and the folders it leaves behind.

Next: [Quickstart](../quickstart/).
