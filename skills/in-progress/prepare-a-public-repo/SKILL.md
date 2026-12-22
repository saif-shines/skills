---
name: prepare-a-public-repo
description: Make a sample app, demo or quickstart repo runnable from a fresh clone, usable by people and coding agents, and findable on GitHub and in AI answers.
disable-model-invocation: true
metadata:
  internal: "true"
---

# Prepare a public repo

Take one repo that developers clone and run (a sample app, demo or quickstart) to the state where a stranger reaches **first success** from the README alone, a coding agent reaches it from `AGENTS.md` alone, and both find the repo by searching for the problem it solves. First success is the moment the sample does the one thing it exists to show.

An SDK or library is a different job (registry installs, versioning, an API reference). When the repo is one, say so and stop.

You make the changes in the repo. Anything other people will see waits for the user's yes: the GitHub description and topics, a deploy button, badges, the push. The repo's visibility is the user's switch alone; you recommend, they flip it.

## 1. Get the repo

The user gives a link, or means the repo you are in. First find which GitHub account to work as. List the logged-in accounts with `gh auth status`, and look up what each may change:

```sh
GH_TOKEN=$(gh auth token --user <login>) gh repo view <owner>/<repo> --json viewerPermission,visibility,defaultBranchRef
```

Use the account with the most access and tell the user which one; when two tie, ask. Prefix every later `gh` command with that account's token, which leaves the user's active account as it was. "Not found" for every account means a mistyped link or a repo none of them can see: show the user the link and the accounts, and ask.

For a link, use a clone in the current directory whose `origin` matches. When there is none, run `gh repo clone <owner>/<repo>` with its full history, which the secret scan needs, and tell the user the path. Inside another git repo, ask where to clone first.

Git can use a different account from `gh`, so check `git config user.email` before the first commit and run `git push --dry-run` before the real push. When either belongs to another account, ask the user how to fix it.

What that account may change decides the rest:

- **Below `WRITE`**: offer to work from a fork and open a pull request.
- **Below `MAINTAIN`**: the GitHub description, website and topics become recommendations to the repo's owner.
- **No GitHub remote yet**: treat the repo as private and the user as its owner.

Cut a new branch from the latest default branch. When there are uncommitted changes, ask what to do with them first.

**Done when** you are on the new branch, and can say which account you work as, what it may change, and whether the repo is private.

## 2. Read the repo

Answer these from the files, before asking the user about the sample:

- The stack, package manager, install and run commands, and every environment variable the code reads.
- Whether it has a UI. This decides the README's visual.
- Whether it is a monorepo of several samples.
- Whether it deploys to a host, and which one fits the stack (Next.js on Vercel, a Worker on Cloudflare, a static site on Netlify). Keep this as a guess for the deploy button.
- What already exists: tests, CI, `AGENTS.md`, `CLAUDE.md`, `.env.example`, LICENSE.

**Done when** every item above has an answer drawn from the files, with "none" where something is absent.

## 3. Scan for secrets (private repos only)

Run one scan of the full git history that installs nothing into the repo:

```sh
npx -y betterleaks git . --redact
```

Without Node, use `uvx --from betterleaks-cli betterleaks git . --redact`. Without Node or uv, use `docker run --rm -v "$PWD:/pwd" trufflesecurity/trufflehog:latest git file:///pwd --results=verified,unknown`. Betterleaks is the default because it is MIT licensed, scans offline and needs no install; TruffleHog is the fallback because its Docker image needs nothing else on the machine.

`--validate` tells a live key from a dead one, but sends each key it finds to its provider: add it only when the user says yes. A clean scan covers keys only. Look yourself for what else turns public with the repo:

- **Internal references** in files and history: company-internal hostnames, internal URLs, ticket links.
- **Saved AI sessions**: transcripts of coding-agent chats, in folders such as `.specstory/`, or in git refs outside the branches. Compare `git for-each-ref` with `git ls-remote origin`, and check the pre-push hooks and session tool settings for where the next push would send them. For a tool that should keep saving, suggest a separate private repo as its destination.
- **Issues and pull requests**: their text, comments and edit history.

Report each finding with its file, commit and, if validated, whether the key is live. Rotating a key and rewriting history are the user's decisions.

**Done when** the scan ran and all three places were checked, with every finding in front of the user.

## 4. Interview

Ask these four in one message, each with your best guess from the files so the user can answer "yes":

1. Who is it for?
2. What problem does it solve, in the words they would type into a search box?
3. What do they see at first success?
4. What is the product or docs link? This one is required.

Fetch `llms.txt` from the root of the docs site; when it exists, the README links it next to the docs.

From the answers, write the **value sentence**: one line, problem first, naming who it is for, such as "Add single sign-on to an Express app in ten minutes." It becomes the README's first line and the GitHub description, word for word.

**Done when** the user has confirmed all four answers and the value sentence.

## 5. Make it run

Fix what stops a fresh clone:

- `.env.example` lists every variable the code reads, each with a placeholder and a comment saying what it is and where in the product's dashboard to get it.
- `.env`, dependency folders, build output and local agent files (`.agents/`, `skills-lock.json`, editor settings) are gitignored and untracked.
- Dependencies are capped to a range that resolves to a working version today. An open range such as `>=0.1` is the usual cause of a fresh clone that fails on its first import; cap it rather than porting the code.
- A LICENSE exists.
- Clone URLs and doc links resolve.
- The product name is spelled the way the product spells it.

Secrets stay with the human: write placeholders such as `<paste from dashboard>`, and never ask for a key in chat or write one into a file.

Then prove it runs in three **layers**, each marked passed, failed or skipped, with the cause written out:

1. **Conformance.** Every item in the list above holds.
2. **Boots.** In a fresh clone in a temp directory, with a clean environment and placeholder values, install from the lockfile, start the app, and get an answer to one cheap request: a login redirect, a health route, the first page. Run the repo's existing tests here. Writing new tests is outside this pass. Mark it by what the app did:
   - **Passed**: it started and answered. For a terminal app, it reached its first prompt or output.
   - **Skipped, needs real keys**: it stopped because a service or its client rejected the placeholder values. Say how far it got.
   - **Failed**: it stopped for any other reason.
3. **Live.** Real keys and real first success. This layer is the user's: ask them to run it and tell you the result. When setup has several manual steps, offer a script built with the `wizard` skill (`npx skills add mattpocock/skills --skill wizard`) for them to run. Live is marked passed only on the user's word.

When the app cannot boot without real keys, suggest (and leave unbuilt) a no-key mode, or a setup screen that tells the person what to configure first. Either changes what the sample does, which is the owner's call.

**Done when** all three layers are marked, and the user has seen the cause of every one that is failed or skipped.

## 6. Write for people and agents

**`AGENTS.md`** holds a "Setup and run" block: the exact commands in order, ending in the run command, then where each key comes from and how to check first success. Keep it short, since every line costs an agent context. `CLAUDE.md` is a one-line pointer to `AGENTS.md`, so the two cannot drift.

**The README** runs in this order:

1. The value sentence.
2. A visual of first success. When there is a UI, a screenshot; the `webapp-testing` skill (`npx skills add anthropics/skills --skill webapp-testing`) can capture one. When there is none, leave a comment marker, `<!-- visual: what it should show -->`, for the user to fill.
3. Jump links to the sections below.
4. **Run it with your agent**: a prompt the reader pastes into their coding agent. It clones the repo, follows `AGENTS.md`, and stops for the human to paste keys. Under it, a link down to the manual steps.
5. **Run it yourself**: clone, `cp .env.example .env`, install, run. Add a setup script only when setup needs more than pasted keys (a database to seed, webhooks to forward), and have it write placeholders too.
6. **What's out of scope**: a short note on what this sample does not show.
7. **Next steps**: the docs link, and `llms.txt` when it exists.

Teaching beyond first success belongs in the docs; the README gets the reader there and hands off.

Optional pieces, each proposed to the user with its pros, cons and a relevance score from 1 to 5 for this repo, and added only when chosen:

- **Badges**, from shields.io.
- **A logo** that switches with the reader's colour scheme (`<picture>` with light and dark images).
- **A deploy button** for the host you guessed from the stack.

In a monorepo, the root README is an index: one card per sample with its name, value sentence and link. Each sample's own README follows the order above.

Then prove the docs: repeat the boots layer twice, each in its own fresh clone of your branch, once typing only what "Run it yourself" says and once only what `AGENTS.md` says. Anything you had to know beyond the page is a gap in the page: fix it there and repeat. These two runs are the boots result you report.

**Done when** `AGENTS.md`, `CLAUDE.md` and the README have this shape, and both runs are marked, with the user shown the cause of any that failed or was skipped.

## 7. Make it findable

GitHub's repository search matches the name, description and topics only, and AI answer tools mostly cite the README and repo root. Propose to the user:

- **Description**: the value sentence, word for word.
- **Website**: the product or docs link.
- **Topics**: the problem words, the stack and the product; lowercase, at most 20.

Topic names are public even while the repo is private, so check them for unannounced names. Apply all three with `gh repo edit` once the user agrees; when the user is below `MAINTAIN`, put them in the report for the owner.

**Done when** the user approved and you applied them, the user declined, or they are in the report.

## 8. Deliver

Ask the user how to ship the changes: a pull request, a push to a branch, or whatever suits their situation. Then ship them that way with this report, in the PR body when there is one:

| Layer | Result | Cause |
|---|---|---|
| Conformance | passed / failed | |
| Boots, from the README | passed / failed / skipped (needs real keys) | |
| Boots, from `AGENTS.md` | passed / failed / skipped (needs real keys) | |
| Live | passed (user confirmed) / skipped | |

Under the table, list what waits on the user: secret findings, suggestions left unbuilt, a visual marker to fill, and, for a private repo, a go-public recommendation ("ready" or "not ready, because ...").

**Done when** the changes are shipped the way the user chose and the report is where they can see it.
