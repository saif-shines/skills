This repo is a curated set of agent skills for people who work with developers: DevRel, DX engineering, docs, partnerships, customer engineering, sales engineering and support. [`SCOPE.md`](./SCOPE.md) says what belongs here.

Skills live in two places under `skills/`:

- `skills/<name>/`: **promoted**. Shipped, listed in `README.md`, at most 12.
- `skills/in-progress/<name>/`: drafts. Public on purpose, but every draft sets `metadata.internal: true` so `npx skills` hides it by default.

Nothing else goes under `skills/`. Folders show lifecycle, never topic or role. Private skills go in the gitignored `personal/` folder and are never committed, even as drafts.

One skill is one recurring task that spans roles. Put role differences in the skill's `references/<role>.md`; add a new skill only when the process differs, not the audience. [ADR 0001](./.agents/adr/0001-organise-by-task-not-role.md) records why.

When creating or editing a skill, read [`.agents/writing-skills.md`](./.agents/writing-skills.md).

When promoting, retiring or renaming a skill, follow [`.agents/promoting.md`](./.agents/promoting.md).

Run `npm run check` after touching anything under `skills/` or the README role map. CI runs the same check.

A rejected idea gets one file in [`.out-of-scope/`](./.out-of-scope/) saying what was proposed and why it was turned down. Read those before proposing a new skill.

Skill ideas are tracked as GitHub issues labelled `skill-idea`, not as files in the repo.
