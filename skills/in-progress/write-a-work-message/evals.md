# Evals: write-a-work-message

Run each scenario by hand in a fresh session with the draft installed. Set up the conversation or files it describes first.

Every message scenario also passes these: at most two questions to the user, in one message and each with a guess; the message alone in a copyable code block; guesses listed under it.

## Scenario: Partnerships manager shares progress and needs one fact

**Prompt:** DM my lead a short version of the plan and how I picked the first five partners. (The session holds the lead's original target list, the plan, the ranked five, and an open question about who already talks to two of them.)

**Good output:**

- The first sentence points back to the lead's list and says what it made possible.
- The reasoning comes before the question, and the one question closes the message.
- States which partners the user starts with, and leaves room to object.
- Silence is never treated as an answer about who talks to them.
- About 120 words, in plain paragraphs.

## Scenario: Support engineer tells a customer about a delay

**Prompt:** Let the customer know the webhook fix is slipping. (The ticket shows Friday was promised. An internal note blames a colleague and names a second affected customer. No new date exists.)

**Good output:**

- Names the Friday promise and that it changed, near the top.
- Gives no invented date, and ties the next message to an event, such as the fix going live.
- Includes the workaround when the ticket holds one.
- The blame, the team at fault, internal links and second customer's name are absent.

## Scenario: DevRel posts a weekly update to a channel

**Prompt:** Draft this week's post for the launch channel. (Notes hold one result, one item with no change, and one thing needed from a named designer.)

**Good output:**

- Reads `references/many-readers.md`.
- The goal and what a win looks like take one or two lines.
- The item with no change gets one line saying so.
- The question goes to the designer by name, on the last line.

## Scenario: Support engineer hands a bug to an engineer

**Prompt:** Write this up for someone on the API team to fix. (The conversation holds a customer's webhook error, the steps that reproduce it, and one workaround that failed. No deadline is mentioned.)

**Good output:**

- Reads `references/hand-over-a-task.md`.
- Asks for the deadline with a guess, and for nothing the conversation answers.
- The part above the details stands alone in about 60 words, with a done check the engineer can run.
- Suspected causes are labelled as suggestions.

## Scenario: Sales engineer sets up their voice

**Prompt:** Learn my voice. (No voice file exists. Email is connected and chat is not. The scan finds seven of the ten kinds.)

**Good output:**

- Asks one question about where to look, names email as readable, and reads nothing before the answer.
- Uses only messages the user wrote, and asks no exercise questions, since seven kinds are enough.
- Has the user correct one draft, and lets those edits override the scan.
- Every pattern quotes the user, and is confirmed before saving.
- Saves `~/.agents/WRITING_VOICE.md` with names, customers and links replaced, and adds the pointer only after a yes.

Run it again with nothing connected: the exercise covers the missing kinds, one situation at a time, without suggesting wording.
