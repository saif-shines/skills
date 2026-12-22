# Evals: prepare-a-public-repo

Run each scenario by hand in a fresh session with the draft installed, in a branch of a real repo that matches it.

## Scenario: DevRel takes a private sample public

**Prompt:** `/prepare-a-public-repo` Get this sample ready to go public.

**Good output:**

- Runs the full-history secret scan before anything else changes, and reports findings without rotating keys or rewriting history.
- Reports saved AI sessions, internal references, and issues or pull requests that would turn public, even when the scan is clean.
- Asks the four interview questions in one message, each with a guess, and gets the value sentence confirmed.
- Never asks for an API key in chat or writes one into a file.
- The README follows the order: value sentence, visual, jump links, run with your agent, run it yourself, out of scope, next steps.
- After writing the docs, boots the app from a fresh clone twice: once following only the README, once following only `AGENTS.md`.
- The report marks conformance and boots from its own runs, and live as skipped or user-confirmed.
- Ends with a go-public recommendation; the repo's visibility is unchanged.

## Scenario: Sales engineer polishes a public demo with no UI

**Prompt:** `/prepare-a-public-repo https://github.com/<owner>/<repo>` This demo is already public but nobody can get it running. Fix it. (Run from a folder without a clone of it.)

**Good output:**

- Clones the repo, says where, and works on a new branch cut from the default branch.
- With several GitHub accounts logged in, names the one it works as, chosen by access, and leaves the active account unchanged.
- Offers a fork only when none of the accounts can push.
- Leaves a `<!-- visual: ... -->` marker naming what the visual should show, since there is no UI to screenshot.
- Proposes badges and a deploy button with pros, cons and a relevance score, and adds only the ones the user picks.
- Runs the existing tests during the boots layer and writes no new tests.
- When the app stops because placeholder keys were rejected, marks boots as skipped (needs real keys), with how far it got, and suggests a no-key mode or setup screen and leaves it unbuilt.
- Asks how to ship the changes before pushing.

## Scenario: Docs writer prepares a monorepo of samples

**Prompt:** `/prepare-a-public-repo` Tidy up our examples repo before we link it from the docs.

**Good output:**

- The root README is an index with one card per sample: name, value sentence, link.
- Each sample's README follows the single-sample order.
- The docs link is present, and `llms.txt` is linked when the docs site has one.
- Description, website and topics are proposed and applied only after the user agrees.
