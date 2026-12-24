---
title: "Uninstall"
description: "Remove OpenClank, and the configuration and sessions it leaves behind."
---

Remove the program, and, if you want, your configuration and your sessions:

| What | Linux | macOS | Windows |
| --- | --- | --- | --- |
| The program | `~/.local/bin/openclank` | `~/.local/bin/openclank` | `%USERPROFILE%\.local\bin\openclank.exe` |
| Configuration and rules | `~/.config/openclank` | `~/.config/openclank` | `%APPDATA%\openclank` |
| Sessions and other data | `~/.local/share/openclank` | `~/Library/Application Support/openclank` | `%APPDATA%\openclank` |

For example, on Linux:

```sh
rm ~/.local/bin/openclank
rm -r ~/.config/openclank ~/.local/share/openclank
```

On macOS:

```sh
rm ~/.local/bin/openclank
rm -r ~/.config/openclank ~/Library/Application\ Support/openclank
```

On Windows, in PowerShell:

```powershell
Remove-Item "$HOME\.local\bin\openclank.exe"
Remove-Item -Recurse "$env:APPDATA\openclank"
```

If you installed with `OPENCLANK_INSTALL_DIR`, or moved a folder with `OPENCLANK_CONFIG_DIR` or `OPENCLANK_DATA_DIR`, remove those folders instead. `XDG_CONFIG_HOME`, on Linux and macOS, and `XDG_DATA_HOME`, on Linux, move the folders too when they're set. [Files](../configuration/#files) lists what each folder holds.

If the install script said the program's folder wasn't on your `PATH` and you ran the line it printed, take that folder out again: the line is in `~/.bashrc`, `~/.zshrc`, `~/.profile`, or on macOS `~/.bash_profile` or `~/.bash_login`, whichever the script named, in fish's own settings if the line was `fish_add_path`, and on Windows the folder is in your user's `Path` variable. Remove a [completion script](../install/#shell-completions) too, if you installed one.

API keys saved in the system keychain stay there until you remove them in your keychain's own tool: Keychain Access on macOS, Credential Manager on Windows, or your desktop's password manager on Linux. They are filed under the service `openclank`. The [phone remote](../remote/)'s secrets are kept where your keys are: in the keychain, under the same service, with names that start with `remote.`, or in the configuration folder, which the commands above remove. On a server where you ran `openclank relay`, remove the program there too, and the `relay` folder in that server's data folder.

A project keeps its own `AGENTS.md` and `.openclank` folder, which are part of the repository.
