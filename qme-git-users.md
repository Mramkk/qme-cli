# QME Git Users

`qme git users` is an interactive account manager for Git identities. It is
useful when one computer is used with multiple GitHub, GitLab, or other Git
accounts.

## Start the command

Run the command from any directory:

```bash
qme git users
```

The command opens the following menu:

1. **Users** - select and manage a saved identity.
2. **Add a new user** - save a name, email, provider, and SSH host.
3. **Git global user** - view the current global Git name and email.
4. **Clear terminal** - clear the terminal and return to the menu.

Press **Enter** at the main menu to cancel.

## Add a Git user

Choose **Add a new user** and provide:

- The name to use for `git user.name`.
- The email to use for `git user.email`.
- The provider: `Gitlab`, `Github`, or no provider.
- The SSH hostname. The provider supplies `gitlab.com` or `github.com` as the
  default when applicable.

The name, email, and provider identify a saved user. This means that GitHub
and GitLab identities with the same email can be saved separately. If the same
identity already exists, QME asks whether it should be updated.

## Manage a saved user

Choose **Users**, select an identity, and then choose an action:

| Action | Purpose |
| --- | --- |
| **Test Connection** | Tests SSH authentication with the saved identity and host. |
| **Show Details** | Displays the name, email, provider, SSH host, key file, and active status. |
| **Generate SSH** | Creates an Ed25519 SSH key and associates it with the selected user. |
| **Active this user** | Updates the matching SSH profile in `~/.ssh/config` to use this key. |
| **Make global user** | Sets the selected name and email as Git's global identity. |
| **Remove User** | Removes the saved identity from QME after confirmation. |

The menu label **Active this user** means “activate this user’s SSH identity.”

## Configure SSH authentication

The usual setup is:

1. Add the Git user in QME.
2. Select the user from **Users**.
3. Choose **Generate SSH**.
4. Enter the provider hostname, such as `github.com` or `gitlab.com`.
5. Enter a file tag when prompted. Use a distinct tag for each account.
6. Add the generated public key to the corresponding Git provider account.
7. Choose **Test Connection** to verify authentication.

QME generates an Ed25519 key, saves the identity file path with the user, and
creates or updates an SSH host profile. The profile uses the `git` SSH user,
the selected identity file, and `IdentitiesOnly yes`.

For example, the generated SSH configuration is equivalent to:

```sshconfig
Host github.com
  HostName github.com
  User git
  IdentityFile ~/.ssh/<generated-key>
  IdentitiesOnly yes
```

Upload the generated `.pub` file to the provider. Creating a key does not
automatically add it to GitHub or GitLab. Never share the private key.

## Set the global Git identity

To set the global identity from a saved user:

1. Open `qme git users`.
2. Choose **Users**.
3. Select the saved user.
4. Choose **Make global user**.

QME updates:

```bash
git config --global user.name
git config --global user.email
```

The global Git identity controls the author information written into commits.
It is separate from SSH authentication: the SSH key decides which remote
account can authenticate, while `user.name` and `user.email` identify the
commit author.

You can also use the command without selecting a saved user. When prompted,
enter the name and email to use as the global Git identity.

## Command aliases

These forms open the same interactive user manager:

```bash
qme git users
qme git user
qme git users switch
qme git user switch
```

For direct add or remove flows, use:

```bash
qme git users add
qme git users remove
```

## Troubleshooting

### Connection test fails

- Confirm that `ssh` and `ssh-keygen` are installed and available on `PATH`.
- Confirm that the public key was added to the correct GitHub or GitLab account.
- Check that the saved SSH hostname matches the remote host.
- Run **Show Details** and verify that an identity file is saved.
- Run **Active this user** before testing if multiple keys are configured.

### Commits use the wrong author

SSH authentication and commit author information are independent. Use
**Make global user**, or check the current values with:

```bash
git config --global user.name
git config --global user.email
```

### The wrong account is used for a remote

Check the repository remote:

```bash
git remote -v
```

Then make sure the selected user's SSH hostname matches the remote URL and
activate that user again.

### A host authenticity prompt appears

The first connection to a host may ask for confirmation. Continue only when
the hostname is the expected Git provider host.

## Related commands

```bash
qme git sync    # Interactive pull, branch, commit, and push workflow
qme config      # Open or back up QME configuration
```
