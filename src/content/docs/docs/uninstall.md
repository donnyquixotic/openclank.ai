---
title: "Uninstall"
description: "Remove oclank, and the configuration and sessions it leaves behind."
---

Remove the program, and, if you want, your configuration and your sessions:

| What | Linux | macOS | Windows |
| --- | --- | --- | --- |
| The program | `~/.local/bin/oclank` | `~/.local/bin/oclank` | `~\.local\bin\oclank.exe` |
| Configuration and rules | `~/.config/oclank` | `~/.config/oclank` | `%APPDATA%\oclank` |
| Sessions and other data | `~/.local/share/oclank` | `~/Library/Application Support/oclank` | `%APPDATA%\oclank` |

For example, on Linux:

```sh
rm ~/.local/bin/oclank
rm -r ~/.config/oclank ~/.local/share/oclank
```

On Windows, in PowerShell:

```powershell
Remove-Item "$HOME\.local\bin\oclank.exe"
Remove-Item -Recurse "$env:APPDATA\oclank"
```

If you installed with `OCLANK_INSTALL_DIR`, set `OCLANK_CONFIG_DIR` or set `OCLANK_DATA_DIR`, remove those folders instead.

Keys saved in the system keychain stay there until you remove them in your keychain's own tool: Keychain Access on macOS, Credential Manager on Windows, or your desktop's password manager on Linux. They are filed under the service `oclank`.

A project keeps its own `AGENTS.md` and `.oclank` folder, which are part of the repository. Agents' checkouts that were never applied or discarded are in the repository's `.oclank/worktrees`, on branches named `oclank/<name>`.
