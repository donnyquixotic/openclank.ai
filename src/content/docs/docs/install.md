---
title: "Install"
description: "Install OpenClank on Linux, macOS or Windows, update it, or build it from source."
---

OpenClank is one program, `openclank`, for Linux (x86_64 and arm64), macOS (Apple silicon and Intel) and Windows (x64 and ARM64).

## macOS and Linux

```sh
curl -fsSL https://openclank.ai/install.sh | sh
```

The script:

1. Detects your platform. If there's no release for it, the script names the platform and stops.
2. Downloads the release's `SHA256SUMS` and the archive for your platform.
3. Checks the archive against its checksum, and installs nothing if they differ.
4. Puts `openclank` in `~/.local/bin`, replacing an older one only once the new one has been checked.
5. Prints the version it installed.

If `~/.local/bin` isn't on your `PATH`, the script prints the one line that adds it for your shell, naming the shell's startup file, and says `It takes effect in a new terminal window.` For bash on macOS, where a new terminal window reads other files than on Linux, it names `~/.bash_profile` if you have one, else `~/.bash_login`, else `~/.profile`; on Linux it names `~/.bashrc`. It doesn't edit the file itself. Off macOS, where your `~/.profile` adds `~/.local/bin` once the folder exists, as on Ubuntu, the script says that logging in again also works.

Then check it in a new terminal:

```sh
openclank --version
openclank doctor
```

On Linux, auto mode needs your distribution's `bubblewrap` package; [If the sandbox is unavailable](../sandbox/#if-the-sandbox-is-unavailable) has the command for each distribution.

## Windows

In PowerShell:

```powershell
irm https://openclank.ai/install.ps1 | iex
```

The script does the same five things, and puts `openclank.exe` in `%USERPROFILE%\.local\bin`. If that folder isn't on your `PATH`, it prints the line that adds it for your user; open a new terminal afterwards.

Auto mode's sandbox needs a recent Windows 11; [Platform support](../platforms/#windows) has the builds.

## Signed releases

Release binaries are signed: on macOS with a Developer ID and notarized by Apple, and on Windows, x64 and ARM64, through Microsoft's Artifact Signing with a timestamp. The Linux binaries aren't code-signed. A release whose binaries can't be signed fails. Windows's Smart App Control hasn't been tested by hand. The install line checks the download against the release's `SHA256SUMS` before it installs anything.

Each release also carries a build provenance attestation for its six archives: GitHub's signed record that an archive was built by the repository's release workflow from the release's tag. The install line doesn't check the attestation or the signature; [Verifying a download](#verifying-a-download) has the commands.

## Verifying a download

To check an archive yourself, download it and `SHA256SUMS` from the [release](https://github.com/donnyquixotic/openclank/releases/latest) into one folder. An archive is named `openclank-<version>-<target>`, with `.tar.gz` for Linux and macOS and `.zip` for Windows:

| Platform | Archive of 1.0.0 |
| --- | --- |
| Linux, x86_64 | `openclank-1.0.0-x86_64-unknown-linux-musl.tar.gz` |
| Linux, arm64 | `openclank-1.0.0-aarch64-unknown-linux-musl.tar.gz` |
| macOS, Apple silicon | `openclank-1.0.0-aarch64-apple-darwin.tar.gz` |
| macOS, Intel | `openclank-1.0.0-x86_64-apple-darwin.tar.gz` |
| Windows, x64 | `openclank-1.0.0-x86_64-pc-windows-msvc.zip` |
| Windows, ARM64 | `openclank-1.0.0-aarch64-pc-windows-msvc.zip` |

Check the archive against its checksum:

```sh
sha256sum -c --ignore-missing SHA256SUMS
```

```text
openclank-1.0.0-x86_64-unknown-linux-musl.tar.gz: OK
```

On macOS, `shasum -a 256 -c --ignore-missing SHA256SUMS` does the same. In PowerShell, `Get-FileHash openclank-1.0.0-x86_64-pc-windows-msvc.zip` prints the archive's sum, in capitals, to compare with its line in `SHA256SUMS`.

Then check where it was built, with [GitHub's CLI](https://cli.github.com/), version 2.49.0 or later, signed in:

```sh
gh attestation verify openclank-1.0.0-x86_64-unknown-linux-musl.tar.gz -R donnyquixotic/openclank
```

The output ends:

```text
✓ Verification succeeded!

The following 1 attestation matched the policy criteria

- Attestation #1
  - Build repo:..... donnyquixotic/openclank
  - Build workflow:. .github/workflows/release.yml@refs/tags/v1.0.0
  - Signer repo:.... donnyquixotic/openclank
  - Signer workflow: .github/workflows/release.yml@refs/tags/v1.0.0
```

The workflow lines name the tag the archive was built from. An archive that was changed after the release fails both checks.

## Install options

| Variable | What it does |
| --- | --- |
| `OPENCLANK_INSTALL_DIR` | Installs into this folder instead of `~/.local/bin` |
| `OPENCLANK_VERSION` | Installs the release with this version, such as `1.0.0` or `v1.0.0`, instead of the latest |
| `OPENCLANK_DOWNLOAD_URL` | Fetches `SHA256SUMS` and the archives from this address instead of the release's, such as a mirror or a local folder |

For example:

```sh
curl -fsSL https://openclank.ai/install.sh | OPENCLANK_INSTALL_DIR=~/bin sh
```

```powershell
$env:OPENCLANK_INSTALL_DIR = "$HOME\bin"; irm https://openclank.ai/install.ps1 | iex
```

To install a given release:

```sh
curl -fsSL https://openclank.ai/install.sh | OPENCLANK_VERSION=1.0.0 sh
```

```powershell
$env:OPENCLANK_VERSION = "1.0.0"; irm https://openclank.ai/install.ps1 | iex
```

The script then downloads from that release's own address, `https://github.com/donnyquixotic/openclank/releases/download/v1.0.0` here, and checks the archive against that release's `SHA256SUMS`.

With `OPENCLANK_DOWNLOAD_URL`, the script installs what that address holds, checked against the `SHA256SUMS` there, and `OPENCLANK_VERSION` isn't used. For a local folder, give `install.sh` a `file://` address, such as `file:///path/to/folder`, and give `install.ps1` the folder's path, such as `C:\openclank-release`.

## Updating

Run the install line again. It replaces `openclank` in place, and a failed download or a mismatched checksum leaves the working install as it was.

## Building from source

With a Rust toolchain installed:

```sh
git clone https://github.com/donnyquixotic/openclank
cd openclank
cargo install --locked --path crates/openclank
```

On Windows too, build inside the repository. Its Cargo configuration keeps the sandbox's diagnostic events on your computer, and a Windows build without that setting fails instead of sending them elsewhere.

## Shell completions

```sh
openclank completion bash > ~/.local/share/bash-completion/completions/openclank
openclank completion zsh  > "${fpath[1]}/_openclank"
openclank completion fish > ~/.config/fish/completions/openclank.fish
```

`openclank completion` also prints scripts for elvish and PowerShell.

## Uninstalling

[Uninstall](../uninstall/) lists the program and the folders it leaves behind.

Next: [Quickstart](../quickstart/).
