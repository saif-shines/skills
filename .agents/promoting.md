# Promoting, retiring and renaming skills

## Test a draft

A draft's `metadata.internal: "true"` keeps it out of default discovery, so `--all` and the picker install promoted skills only. Install a draft by its exact name:

```sh
npx skills add saif-shines/skills --skill <name>
```

To see every draft in the picker, set `INSTALL_INTERNAL_SKILLS=1` or pass `--include-internal`. A wildcard such as `--skill '*'` matches promoted skills only.

## Promote

A draft is ready when all three hold:

1. It has been used on at least 3 real tasks.
2. Every scenario in its `evals.md` passes when run by hand.
3. Its name passes the three-role test in [`writing-skills.md`](./writing-skills.md#5-name-it).

Then:

1. Make room if needed: the limit is in [`SCOPE.md`](../SCOPE.md#the-limit), and `npm run check` fails past it.
2. Set `metadata.roles` to a comma-separated list of labels from [`proposed-roles.md`](./proposed-roles.md), adding a label there first if it is new.
3. Remove `metadata.internal` from the frontmatter.
4. `git mv skills/in-progress/<name> skills/<name>`.
5. Add the skill to the README catalog, linking its name to `skills/<name>/SKILL.md`.
6. Run `npm run roles`, then `npm run check`. Promotion is done when the check passes.
7. Add a line to `CHANGELOG.md` and tag a new minor version.

## Retire

Delete the folder, remove it from the README catalog, and run `npm run roles`. In `CHANGELOG.md`, name what replaces it, if anything. Tag a new major version, since people who installed it lose it.

## Rename

A rename breaks installs by name, so it follows the retire steps: update the README, run `npm run roles`, record the old and new name in `CHANGELOG.md`, and tag a new major version.
