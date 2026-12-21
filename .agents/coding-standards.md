# Coding standards

## GitHub account

Every GitHub operation on this repo runs as the `saif-shines` account: `gh` commands, `git push` and `git fetch`. The machine's active `gh` account is a work account that cannot see this repo, and `git` borrows it through the `gh` credential helper. Prefix each command with the token:

```sh
export GH_TOKEN=$(gh auth token --user saif-shines); gh issue list -R saif-shines/skills
```

Tools that hold their own GitHub login (an editor's issue linker, an MCP server) use the work account too and fail on this repo. Report the failure and carry on with `gh`.

## Signed commits

Every commit and tag here is SSH-signed with the `saif-shines` key, so GitHub marks it Verified. The signing config is in `~/.gitconfig-personal`, which `~/.gitconfig` includes for any `saif-shines` remote, so a plain `git commit` signs. When signing fails, stop and report the error with its output; the fix belongs in that config, and the commit waits until it is signed.
