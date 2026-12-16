# Promoting, retiring and renaming skills

## Promote

A draft in `skills/in-progress/<name>/` is promoted when it clears the bar:

1. Used on at least 3 real tasks.
2. `evals.md` has 2 to 3 scenarios, and each passes when run by hand.
3. The name passes the three-role test in [`writing-skills.md`](./writing-skills.md#4-name-it).

Then:

1. Check the count: promoted skills stay at 12 or fewer. If the limit is reached, retire or merge one first.
2. Confirm roles: set `metadata.roles` to a comma-separated list. Use labels from [`proposed-roles.md`](./proposed-roles.md); if you need a new one, add it there first.
3. Remove `metadata.internal` from the frontmatter.
4. `git mv skills/in-progress/<name> skills/<name>`.
5. Add the skill to the README catalog, linking its name to `skills/<name>/SKILL.md`.
6. Run `npm run roles` to regenerate the README role map, then `npm run check`.
7. Add a line to `CHANGELOG.md` and tag a new minor version.

## Retire

Delete the folder. Remove it from the README catalog and regenerate the role map. In `CHANGELOG.md`, say what replaces it, if anything. Tag a new major version, since people who installed it lose it.

## Rename

A rename breaks anyone who installs by name, so treat it like retiring: update the README, regenerate the role map, note the old and new name in `CHANGELOG.md`, and tag a new major version.
