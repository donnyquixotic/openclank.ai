---
title: "Platform support"
description: "Where OpenClank runs, what each platform's sandbox is, and where it keeps its files."
---

OpenClank is one program for Linux, macOS and Windows, with the same commands, the same modes and sandboxed auto mode on all three.

| | Linux | macOS | Windows |
| --- | --- | --- | --- |
| Architectures | x86_64 and arm64 | Apple silicon and Intel | x64 and ARM64 |
| Install | [`install.sh`](../install/#macos-and-linux) | [`install.sh`](../install/#macos-and-linux) | [`install.ps1`](../install/#windows) |
| Commands run in | bash | bash | PowerShell 7, or Windows PowerShell 5.1 |
| Auto mode's sandbox | bubblewrap with a seccomp filter | Seatbelt | Microsoft Execution Containers |
| API keys | The Secret Service keychain, or a file only you can read | Keychain, or a file only you can read | Credential Manager, or a file beside the configuration |
| Configuration | `~/.config/openclank` | `~/.config/openclank` | `%APPDATA%\openclank` |
| Sessions and other data | `~/.local/share/openclank` | `~/Library/Application Support/openclank` | `%APPDATA%\openclank` |

OpenClank is pre-release: these are the platforms of the first release, v1.0.0, which is coming in December 2026.

## Linux

Auto mode needs your distribution's `bubblewrap` package; [If the sandbox is unavailable](../sandbox/#if-the-sandbox-is-unavailable) has the command for each distribution. Some systems stop bubblewrap from creating a user namespace, as Ubuntu's AppArmor restriction and some containers do. `openclank doctor` shows whether the [sandbox](../sandbox/) works on your computer and says why when it doesn't.

## macOS

Seatbelt is part of the system, so auto mode needs nothing more.

## Windows

Commands run in PowerShell 7 when `pwsh.exe` is on your `PATH`, and in Windows PowerShell 5.1 otherwise. Each call starts a fresh PowerShell without your profile.

Auto mode runs each command in a process container of Microsoft Execution Containers (MXC). It needs Windows 11 24H2 build 26100.9278, 25H2 build 26200.9278, or later. On an earlier version of Windows, the other three modes work as usual, and `openclank doctor` says what the sandbox is missing.

A sandboxed command reads your local drives and the registry, writes only to the workspace and the session's temp folder, keeps its own windows, and reaches no network unless you turn the network on. It can't read a drive without NTFS-style permissions, such as a disc or a FAT or exFAT stick; if a command needs such a drive, approve it to run outside the sandbox.

OpenClank's Windows build keeps MXC's diagnostic events on your computer, as local Windows events that nothing uploads. [Privacy and data](../privacy/#windows-and-mxc) has the detail.

Release binaries are signed: on macOS with a Developer ID and notarized by Apple, and on Windows, x64 and ARM64, through Microsoft's Artifact Signing with a timestamp. A release whose binaries can't be signed fails. No release is out yet, and Windows's Smart App Control hasn't been tested by hand. The install line checks the download against the release's `SHA256SUMS`.

## From your phone

`/remote` shows a running session in your phone's browser, on Android or an iPhone, through a relay you run: `openclank relay` on a server of your own, or on your computer behind Tailscale or a Cloudflare Tunnel. [From your phone](../remote/) has the steps for each. Over your home network, an SSH app on your phone reaches a session with no setup in OpenClank: [Over SSH at home](../remote-ssh/).
