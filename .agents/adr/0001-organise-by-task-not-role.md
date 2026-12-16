# 0001: Organise skills by task, not by role

## Context

The audience spans many roles: DevRel, DX engineering, docs, partnerships, customer engineering, sales engineering and support. A folder or skill per role would multiply buckets and near-duplicate skills, and the repo is meant to stay small.

## Decision

- A skill is one recurring task that spans roles. Role differences live in `references/<role>.md` inside the skill.
- A new skill is added only when the process differs, not when the audience does.
- Folders under `skills/` show lifecycle only: promoted (`skills/<name>/`) or draft (`skills/in-progress/<name>/`).
- Roles are frontmatter metadata (`metadata.roles`), set on promotion. The README role map is generated from it.
- At most 12 promoted skills.

## Consequences

- A new role means a new README section and some reference files, not new folders or skills.
- Names have to work across roles, so each name must pass the three-role test.
- Moving a skill between draft and promoted is a folder move, which changes its path but not its install name.
