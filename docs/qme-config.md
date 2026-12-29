# QME Config

`qme config` manages QME's user configuration file. The configuration stores
repository settings and selected QME preferences, including Git users, saved
project data, automatic-update preference, XAMPP settings, and aliases.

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

## Export a configuration backup

Use the interactive menu:

```bash
qme config
```

Then choose **2 - Export**. Without a destination, QME writes the backup to:

```text
~/Downloads/mycli-config-backup.json
```

To choose the output path directly:

```bash
qme config export <output-path>
```

For example:

```bash
qme config export ./backups/qme-config.json
```

The destination directory is created when needed. If no source configuration
exists, QME exports an empty configuration template instead.

## Set the Git pull branch for a repository

Run this command from inside the repository:

```bash
qme config branch <branch-name>
```

Example:

```bash
qme config branch develop
```

This saves the pull branch for the current repository. `qme git sync` uses this
setting for future pulls. The setting is keyed by the repository's remote URL,
so different repositories can have different pull branches.

If no branch has been configured, QME defaults the repository's pull branch to
`main` when the repository configuration is first created. The sync workflow
normalizes the setting to the current branch when appropriate.

This command requires a Git repository and a branch name.

## Manage automatic update checks

Show the current setting:

```bash
qme config auto-update --show
```

Enable or disable automatic update checks:

```bash
qme config auto-update enable
qme config auto-update disable
```

The aliases `on`, `true`, `off`, and `false` are also accepted. The equivalent
`update-check` command is supported:

```bash
qme config update-check --show
qme config update-check enable
qme config update-check disable
```

QME prints the configuration path after showing or changing this setting.

## Configure XAMPP

### Save or show the XAMPP path

Save a path:

```bash
qme config xampp-path <path>
```

Show the saved path:

```bash
qme config xampp-path --show
```

Clear it:

```bash
qme config xampp-path --clear
```

The short form `-s` can be used instead of `--show`.

### Save or show the current XAMPP version

Save the current version:

```bash
qme config xampp-v <version>
```

Show it:

```bash
qme config xampp-v --show
```

Clear it:

```bash
qme config xampp-v --clear
```

The saved version is a label supplied by the user, such as `8.2.12` or
`8.1.25`; QME does not download or install XAMPP when this value is changed.

## What QME stores

The configuration can contain the following data:

| Area | Examples |
| --- | --- |
| `repos` | Remote URL, configured pull branch, and GitLab project ID for a repository. |
| `system.gitUsers` | Saved Git name, email, provider, SSH host, and identity file. |
| `system.aliases` | QME command aliases. |
| `system.projects` | Recently used project paths and project metadata. |
| `system.updateCheck` | Automatic update-check preference. |
| `system.xamppPath` | Saved XAMPP installation path. |
| `system.xamppCurrentVersion` | Saved XAMPP version label. |

Some features add their settings when they are first used, so a configuration
file may not contain every field listed above.

## Safety and backup guidance

- Do not share the configuration file publicly. It can contain local paths and
  saved SSH identity paths.
- The configuration stores paths to SSH keys, not a replacement for the
  private key itself. Protect private keys separately.
- Export the configuration before moving to a new computer or editing JSON by
  hand.
- Restore a backup only when QME is closed and the destination file is the
  intended user configuration file.

## Related commands

```bash
qme git users    # Manage saved Git identities and SSH keys
qme git sync     # Pull, push, commit, stash, and manage branches
```
