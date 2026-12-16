# Organise skills by task, and grow into categories when the catalog does

The audience spans many roles, so a skill is one recurring task that spans roles, role differences live in its `references/<role>.md`, and roles are `metadata.roles`, from which the README role map is generated. Categories group skills by kind of task, never by role, and arrive only when the promoted limit in `SCOPE.md` rises above 12: first as a `metadata.category` that generates README sections, then as folders under `skills/` only if that stops being enough, recorded in its own ADR. Until then, folders under `skills/` record lifecycle only.

## Considered Options

- **A bucket folder per role**, as mattpocock/skills does with `engineering/` and `productivity/`: rejected because a new role would mean a new bucket and copies of the same task per role.
- **No categories ever** (the old ADR 0001): dropped because it gave the repo no way to grow past a flat list.
- **Topic folders from the start**: rejected because with few skills they sit mostly empty, and moving a skill between folders breaks links to its path.
