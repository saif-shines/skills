# Writing a skill

How to turn something you do for developers into a skill that is really helpful. This guide is the author's own; the outline is fixed, and the sections marked _TODO_ are to be filled from experience.

## 1. When a task deserves a skill

Check all three before drafting (the same bar as [`SCOPE.md`](../SCOPE.md)):

- It recurs, across more than one role.
- Its process differs from every existing skill. If only the audience differs, add `references/<role>.md` to the existing skill instead.
- You have done it yourself, recently.

_TODO: signals from experience that a task is worth a skill, and signals that it is not._

## 2. Capture from a real task

Write the draft right after doing the task, while the details are fresh:

1. The steps you actually took, in order.
2. The judgement calls: where you chose between options, and what decided it.
3. What a bad version looks like: the mistakes a newcomer or a generic agent would make.
4. What you needed to know first (context, inputs) before you could start.

Draft from those notes into `skills/in-progress/<name>/SKILL.md`. Link the `skill-idea` issue it came from, if there is one.

_TODO: your own capture template or example._

## 3. Write SKILL.md

### Frontmatter

```yaml
---
name: write-to-a-developer        # must equal the folder name
description: >-
  What it does, then when to use it, then the words each role uses for it.
metadata:
  internal: "true"                # drafts only; removed on promotion
  roles: "partnerships,support"   # set on promotion, see proposed-roles.md
---
```

- `name`: lowercase letters, digits and single hyphens, at most 64 characters, equal to the folder name.
- `description`: at most 1024 characters, third person. It is what the agent matches requests against, so include each role's own phrasing ("partner intro email", "support reply", "follow-up after a demo").

### Body

- Keep it under 500 lines. Write steps the agent follows the same way every run.
- Put role-specific detail in `references/<role>.md` and point to it with the condition for reading it ("When the reader is a partner, read `references/partnerships.md`").
- Link reference files one level deep only; no reference that points to another reference.
- Put reusable files in `assets/`, and code in `scripts/` (scripts carry an MIT header).

_TODO: your principles for skill prose: tone, how much to explain, how to describe judgement calls._

## 4. Name it

- A plain verb and a concrete object: `build-a-demo`, `explain-to-developers`.
- Avoid words that mean different things across roles: outreach, enablement, advocacy, GTM, nurture, campaign.
- **Three-role test:** would a support engineer, a partnerships manager and a sales engineer each guess what it does from the name alone? If not, rename it.

## 5. Write evals.md

Every skill has `evals.md` next to `SKILL.md` with 2 to 3 scenarios:

```markdown
## Scenario: <short title>

**Prompt:** what a user would actually type.

**Good output:** what it must do, and what it must not do.
```

Pick scenarios from different roles. Run each by hand before promoting, and again after any change that alters behaviour.
