---
title: "Uninstall"
description: "Remove oclank, and the configuration and sessions it leaves behind."
---

Remove the program, and, if you want, your configuration and your sessions:

| What | Linux | macOS |
| --- | --- | --- |
| The program | `~/.local/bin/oclank` | `~/.local/bin/oclank` |
| Configuration and rules | `~/.config/oclank` | `~/.config/oclank` |
| Sessions and other data | `~/.local/share/oclank` | `~/Library/Application Support/oclank` |

For example, on Linux:

```sh
rm ~/.local/bin/oclank
rm -r ~/.config/oclank ~/.local/share/oclank
```

If you installed with `OCLANK_INSTALL_DIR`, set `OCLANK_CONFIG_DIR` or set `OCLANK_DATA_DIR`, remove those folders instead.

Keys saved in the system keychain stay there until you remove them in your keychain's own tool.

A project keeps its own `AGENTS.md` and `.oclank` folder, which are part of the repository.
