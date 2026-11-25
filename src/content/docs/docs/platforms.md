---
title: "Platform support"
description: "Where oclank runs today, what each platform's sandbox is, and what's coming."
---

oclank is one program. This page says where it runs and how full-auto's sandbox works on each platform.

| | Linux | macOS | Windows |
| --- | --- | --- | --- |
| State | Supported in v0.1.0 | Supported in v0.1.0 | Beta to follow v0.1.0 |
| Architectures | x86_64 and aarch64 | Apple silicon and Intel | To be announced |
| Install | [The install line](../install/#macos-and-linux) | [The install line](../install/#macos-and-linux) | To be announced |
| Full-auto's sandbox | bubblewrap with a seccomp filter | Seatbelt | To be announced |
| Keys | The system keychain, or a file only you can read | The system keychain, or a file only you can read | To be announced |

## Linux

Install bubblewrap from your distribution for full-auto, for example `sudo apt install bubblewrap`. `oclank doctor` shows whether the [sandbox](../sandbox/) works on your machine.

## macOS

Seatbelt is part of the system, so full-auto needs nothing more.

## Windows

:::note[Coming]
Windows builds and passes its tests, with a beta to follow v0.1.0. This section will say how to install it and how its sandbox works when the beta is out.
:::

## Remote app

A [remote app](../remote/) for iPhone and Android is coming.
