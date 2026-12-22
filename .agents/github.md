# GitHub and git

## GitHub account

Every GitHub operation on this repo runs as the `saif-shines` account.

- **`git push` and `git fetch`** go over SSH through the `github-personal` host alias in `~/.ssh/config`, which uses the `saif-shines` key. The remote is `git@github-personal:saif-shines/skills.git`; keep it that way, since an `https://` remote borrows the active `gh` account and the push is refused.
- **`gh` commands** use the machine's active `gh` account, a work account. The repo is public, so an issue or comment made without the prefix succeeds, under the wrong name. Prefix each command with the `saif-shines` token:

```sh
export GH_TOKEN=$(gh auth token --user saif-shines); gh issue list -R saif-shines/skills
```

Tools that hold their own GitHub login (an editor's issue linker, an MCP server) use the work account too. Use them only to read this repo, and write with `gh`.

## Signed commits

Every commit and tag here is SSH-signed with the `saif-shines` key, so GitHub marks it Verified. The signing config is in `~/.gitconfig-personal`, which `~/.gitconfig` includes for any `saif-shines` remote, so a plain `git commit` signs. When signing fails, stop and report the error with its output; the fix belongs in that config, and the commit waits until it is signed.

## Agent sessions stay private

This repo is public, and Entire saves a full transcript of every agent session in it, private details included. Each `git push` uploads those transcripts to the private repo `saif-shines/skills-checkpoints`, set by `checkpoint_remote` in `.entire/settings.json`.

Before a push, `entire status` names `skills-checkpoints` as the place checkpoints sync to. When it names anything else, stop and tell the user before pushing. After changing any Entire setting, `git ls-remote origin` lists branches, tags and pull requests only; a `refs/entire/` line means transcripts are public, so tell the user at once.
