# QME Config

`qme config` manages QME's user configuration file. The configuration stores
repository settings and selected QME preferences, including Git users, saved
project data, automatic-update preference, and XAMPP settings.

[← Back to README](../README.md)

## Open the configuration menu

Run:

```bash
qme config
```

The interactive menu provides:

1. **Open** - opens the configuration file in VS Code.
2. **Export** - creates a backup copy of the configuration.

Press **Enter**, `q`, `quit`, or `exit` to leave the menu.

## Configuration file location

QME uses this file by default:

```text
~/.qme-cli.json
```

If `~/.qme-cli.json` does not exist but the older `~/.mycli.json` file does,
QME uses the older file. A new configuration file is created when QME needs to
write configuration or when you choose **Open**.

The file is JSON. Do not edit it while another QME command is writing to it,
and keep a backup before making manual changes.

