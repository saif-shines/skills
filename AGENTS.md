Agent skills for people who work with developers: DevRel, DX engineering, docs, partnerships, customer engineering, sales engineering and support. [`SCOPE.md`](./SCOPE.md) holds the bar a skill clears to belong here and the limit on promoted skills.

Every skill folder sits at one of two paths, which record lifecycle only:

- `skills/<name>/`: **promoted**. Shipped and listed in `README.md`.
- `skills/in-progress/<name>/`: **draft**. Public, and hidden from `npx skills` by `metadata.internal: "true"`.

Skills with private detail (your voice, contacts, company specifics) live in the gitignored `personal/` folder; `in-progress/` is public on GitHub.

When writing or editing a skill, use the `writing-for-agents` skill for the craft (install it with `npx skills add mattpocock/skills --skill writing-for-agents` if it is missing), then read [`.agents/writing-skills.md`](./.agents/writing-skills.md) for this repo's conventions.

When editing `AGENTS.md` or any doc under `.agents/`, use the `writing-for-agents` skill.

When promoting, retiring or renaming a skill, follow [`.agents/promoting.md`](./.agents/promoting.md).

When recording or editing an ADR, use the `domain-modeling` skill's ADR format (install it with `npx skills add mattpocock/skills --skill domain-modeling` if it is missing). ADRs here live in `.agents/adr/`; a reversed decision gets a new ADR and the old one is deleted.

Prose anywhere in this repo uses no em-dashes: rewrite the sentence with a comma, colon, period, parentheses or a conjunction, whichever it actually wants.

Before any `gh` command, `git commit`, `git tag`, `git push` or `git fetch`, read [`.agents/coding-standards.md`](./.agents/coding-standards.md).

`npm run check` validates every skill and the README role map; run it after touching `skills/` or `README.md`. CI runs it too.

Rejected ideas each get one file in [`.out-of-scope/`](./.out-of-scope/) saying what was proposed and why it was turned down. Read them before proposing a new skill. Skill ideas go in GitHub issues labelled `skill-idea`.
