# Writing a skill in this repo

This repo's conventions for a skill. The craft of writing for agents (context pointers, the information hierarchy, completion criteria, leading words, pruning) lives in the `writing-for-agents` skill; this file covers only what is specific to here.

## 1. Check the bar

A skill starts only when the task clears the bar in [`SCOPE.md`](../SCOPE.md#the-bar), and two more tests:

- **Composition.** When the behaviour composes from existing skills, it belongs in a prompt or a `personal/` skill, and the repo stays as it is.
- **Audience.** When only the audience differs from an existing skill, it becomes a role reference file in that skill (section 4).

## 2. Capture from a real task

Write the capture right after doing the task, while the details are fresh. It is complete when it holds all four:

1. The steps you actually took, in order.
2. The judgement calls: where you chose between options, and what decided it.
3. What a bad version looks like: what a newcomer or a generic agent would produce.
4. The context you needed before you could start.

Draft from the capture into `skills/in-progress/<name>/SKILL.md`, and link the `skill-idea` issue it came from, if there is one.

**Named tools.** Whenever the capture or the draft names a specific tool or vendor (shields.io for badges, say), search with Exa for its current alternatives before the name goes into the skill. Compare at least two against the task the skill does, then recommend one to the user with the reason it wins, or say which to try first when the evidence is thin. The skill names the tool the user picks, and its reason sits beside it.

## 3. Choose invocation

Read the invocation section of the `writing-for-agents` skill's `SKILL-MECHANICS.md`. This repo's default:

- **Model-invoked** when the task shows up inside ordinary requests ("reply to this partner", "draft a follow-up after the demo"). Most skills here are this kind. The description is the trigger: what the skill does, then each role's own phrasing for the task ("partner intro email", "support reply", "follow-up after a demo"), one phrase per distinct case.
- **User-invoked** (`disable-model-invocation: true`) when the human starts the task deliberately, such as a multi-step procedure. The description becomes a one-line summary for humans.

## 4. Disclose role differences

Apply the branching test across roles: inline in `SKILL.md` what every role needs, and disclose what only one role reaches into `references/<role>.md`, using the labels in [`proposed-roles.md`](./proposed-roles.md). Point to each file with the condition for reading it ("When the reader is a partner, read `references/partnerships.md`").

Code goes in `scripts/` and carries an MIT header; reusable files go in `assets/`.

A skill that dispatches a subagent says to start it with a fresh context window: some harnesses fork the parent conversation by default, and a fork inherits the context the subagent was meant to escape.

## 5. Name it

Name the skill with a plain verb and a concrete object, in words every role uses for the task: `build-a-demo`, `explain-to-developers`. Then run the **three-role test**: a support engineer, a partnerships manager and a sales engineer each guess what it does from the name alone. A name that fails gets renamed, and the role-specific vocabulary moves into the description.

## 6. Write evals.md

`evals.md` sits next to `SKILL.md` with 2 to 3 scenarios, each from a different role:

```markdown
## Scenario: <short title>

**Prompt:** what a user would actually type.

**Good output:** the checkable properties a good result has.
```

Run each scenario by hand before promotion, and again after any change that alters behaviour. A scenario passes when the output has every property listed.
