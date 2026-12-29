## qme-cli

`qme-cli` is a cross-platform developer command-line toolkit focused on speeding up everyday project setup and workflow tasks.

Package: `@ramkumarbedia/xqme`

## Install

```bash
# Global install
npm i -g @ramkumarbedia/xqme
```

## Git sync

```bash
qme git sync
```

Starts an interactive Git workflow for the current repository. It can help you:

- Pull from the configured remote branch
- Push the current branch normally or with force-with-lease
- Change the pull branch
- Checkout, create, merge, or delete branches
- Reset local changes or return to an earlier commit
- Commit or stash local changes before continuing

The Push option pushes the current local branch without pulling first. Choose Abort to leave the workflow without making a change.

## Git users

```bash
qme git users
```

`qme git users` is an interactive Git account manager for saving identities,
switching SSH keys, testing connections, and setting the global Git user.

See the complete [QME Git Users guide](qme-git-users.md) for setup steps,
menu actions, SSH configuration, aliases, and troubleshooting.

## QME config

```bash
qme config
```

Use this command to:

- Open the QME configuration file in VS Code
- Export a backup of the QME configuration
