---
title: "Uninstall"
description: "Remove OpenClank, and the configuration and sessions it leaves behind."
---

Remove the program, and, if you want, your configuration and your sessions:

| What | Linux | macOS | Windows |
| --- | --- | --- | --- |
| The program | `~/.local/bin/openclank` | `~/.local/bin/openclank` | `~\.local\bin\openclank.exe` |
| Configuration and rules | `~/.config/openclank` | `~/.config/openclank` | `%APPDATA%\openclank` |
| Sessions and other data | `~/.local/share/openclank` | `~/Library/Application Support/openclank` | `%APPDATA%\openclank` |

For example, on Linux:

```sh
rm ~/.local/bin/openclank
rm -r ~/.config/openclank ~/.local/share/openclank
```

On Windows, in PowerShell:

```powershell
Remove-Item "$HOME\.local\bin\openclank.exe"
Remove-Item -Recurse "$env:APPDATA\openclank"
```

If you installed with `OPENCLANK_INSTALL_DIR`, set `OPENCLANK_CONFIG_DIR` or set `OPENCLANK_DATA_DIR`, remove those folders instead.

Keys saved in the system keychain stay there until you remove them in your keychain's own tool: Keychain Access on macOS, Credential Manager on Windows, or your desktop's password manager on Linux. They are filed under the service `openclank`.

A project keeps its own `AGENTS.md` and `.openclank` folder, which are part of the repository. Agents' checkouts that were never applied or discarded are in the repository's `.openclank/worktrees`, on branches named `openclank/<name>`.
