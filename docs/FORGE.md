# Pull requests from forges

The **Pull Requests** view lists open change requests from configured forges
through WeftMark's forge adapters. It is empty until `REBEKAH_FORGE_REPOS` is set.

Value: space-separated `provider/owner/repo|token` entries. Providers: `github`,
`gitlab`, `bitbucket`, `gitea`, `forgejo`, `azure-devops`. A token may also be
`file:/path` inside the container.

```text
github/tabenius/frog|<token> github/RAGBAZ/ragbaz-dash|<token>
```

The value carries tokens, so never put it in the container env file (it shows in
`podman inspect`). Store it as the Podman secret `rebekah-forge-repos`; the
launcher passes it as `REBEKAH_FORGE_REPOS` when the secret exists:

```sh
printf '%s' '<entries>' | podman secret create rebekah-forge-repos -
```

Use least-privilege, read-only tokens: for GitHub, fine-grained tokens with
*Pull requests: read* and *Metadata: read*, one per resource owner.
To change it later: `podman secret rm rebekah-forge-repos`, create it again, restart.
