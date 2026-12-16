# Organise skills by task, not by role

The audience spans many roles (DevRel, DX engineering, docs, partnerships, customer engineering, sales engineering, support), and a folder or skill per role would multiply near-duplicate skills in a repo meant to stay small. So a skill is one recurring task that spans roles, role differences live in the skill's `references/<role>.md`, folders under `skills/` record lifecycle only, and roles are `metadata.roles` set on promotion, from which the README role map is generated.

## Considered Options

- **A bucket folder per role or topic**, as mattpocock/skills does with `engineering/` and `productivity/`: rejected because a new role would mean a new bucket and copies of the same task per role.
