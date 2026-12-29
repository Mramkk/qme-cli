# QME Git Sync

`qme git sync` is an interactive Git workflow for reviewing local changes,
committing or stashing work, pulling from a configured branch, pushing the
current branch, and managing branches and history.

[← Back to README](../README.md)

## Start the command

Run it inside a Git working tree:

```bash
qme git sync
```

QME stops with `Not a Git repository` when the current directory is not inside
a Git work tree.

## Information shown at startup

Before opening the action menu, QME displays:

- The Git author. A repository-local user is preferred, then the global user.
- The repository remote URL.
- The current local branch.
- The pull branch, normally shown as `origin/<branch>`.
- Any existing Git stash entries.
- The current working-tree changes and the number of local commits ahead of
  the upstream branch.

The remote branch is stored per repository in QME configuration. If no branch
is configured, QME uses the current branch.

## Clean working tree menu

When there are no uncommitted changes, the default menu action is **Pull**:

| Option                          | Action                                                           |
| ------------------------------- | ---------------------------------------------------------------- |
| **0 - Pull**              | Pull from the configured remote branch.                          |
| **1 - Push**              | Push the current branch without pulling first.                   |
| **2 - Open repo**         | Open the repository using the existing QME Git open flow.        |
| **3 - Branch management** | Change pull branch, create, checkout, merge, or delete a branch. |
| **4 - History and reset** | View commit history or reset to a selected commit.               |
| **5 - Clear terminal**    | Clear the terminal and return to the workflow.                   |

For GitLab repositories, the menu also includes **Set project id**. This saves
the numeric GitLab project ID for the repository and can be used when QME
generates a merge-request URL.

Press **Enter** to choose the default action. An invalid choice aborts the
current workflow.

## Working tree with changes

When local changes are detected, QME prints the output of `git status --porcelain` and offers:

| Option               | Action                                                          |
| -------------------- | --------------------------------------------------------------- |
| **0 - Commit** | Stage all changes with `git add -A`, then create a commit.    |
| **1 - Stash**  | Stash tracked and untracked changes with `git stash push -u`. |
| **2 - Abort**  | Leave the workflow without changing the repository.             |

After a commit, QME asks whether to pull from the configured pull branch. The
default answer is **No**. After a successful pull, QME asks whether to push the
current branch. The default answer is also **No**.

## Pull and push behavior

### Pull

The pull action runs:

```bash
git pull origin <pull-branch>
```

After a successful pull, choose whether to push:

- **Push** performs a normal push.
- **Force push** uses `git push --force-with-lease`.
- **No** skips the push.

### Push

The direct Push action asks whether to perform a normal push or a force push.
Normal pushes use the current branch and its configured upstream. If no
upstream exists, QME sets `origin/<current-branch>` as the upstream first.

Force push uses `--force-with-lease`, which is safer than an unconditional
`--force` but can still overwrite remote history. Use it only when that is
intentional.

If the current branch differs from the pull branch, QME can offer to generate
and open a merge-request URL after a successful pull and push. The browser
prompt defaults to **No**.

## Stash management

If QME finds existing stashes before the status check, it shows a stash menu:

| Option                           | Action                                          |
| -------------------------------- | ----------------------------------------------- |
| **0 - Continue**           | Continue without changing the stash list.       |
| **1 - Show stash list**    | Display the available stashes.                  |
| **2 - Apply latest stash** | Apply the newest stash and keep it in the list. |
| **3 - Pop latest stash**   | Apply the newest stash and remove it.           |
| **4 - Drop latest stash**  | Delete the newest stash.                        |

Applying or popping a stash is not allowed while the working tree already has
changes. Commit, stash, or otherwise resolve those changes first.

When creating a new stash, QME includes untracked files and asks for a stash
message. The default message contains the branch and timestamp.

## Branch management

Choose **Branch management** from the clean-tree menu:

| Option                            | Action                                                                |
| --------------------------------- | --------------------------------------------------------------------- |
| **0 - Change pull branch**  | Select a branch to use for future pulls in this repository.           |
| **1 - Checkout new branch** | Create and checkout a branch from the current branch.                 |
| **2 - Checkout branch**     | Checkout an existing local branch.                                    |
| **3 - Merge branch**        | Merge a selected local branch with `--no-edit`.                     |
| **4 - Delete branch**       | Delete a selected local branch using the safe `git branch -d` form. |

Changing the pull branch changes QME's repository-specific setting; it does not
rename or checkout the current branch.

## History and reset

The **History and reset** menu contains:

- **Log** - choose all authors or a specific author, then browse the commit log
  in pages of ten commits.
- **Reset hard** - select a recent commit and choose a reset mode.


## Commit messages

When committing, enter a non-empty commit message. QME stages all changes with
`git add -A`, so review the status carefully when the repository contains
multiple files or untracked files.

## Common errors

QME summarizes common Git failures as:

- **Authentication/permission issue** - check the remote URL, SSH key, token,
  and account permissions.
- **Remote rejected (non-fast-forward)** - pull or otherwise reconcile the
  remote history before pushing.
- **Unrelated histories** - the local and remote repositories do not share a
  common history.
- **Network/connectivity issue** - check DNS, internet access, VPN, and the
  remote host.

For account and SSH identity setup, see the [QME Git Users guide](qme-git-users.md).
