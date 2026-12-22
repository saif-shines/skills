---
name: write-a-work-message
description: Write a message to someone the user already works or talks with, picking up from what was last said or agreed. Use to share progress, ask for a decision, follow up on silence, acknowledge a reply, deliver bad news, clear up a misunderstanding, post to a channel, hand someone a task, or learn the user's writing voice, such as "DM my manager where this is", "nudge them", "reply so they know I've got it", "tell the customer it's delayed", "ask engineering to fix this" or "learn my voice".
metadata:
  internal: "true"
---

# Write a work message

Write the next message in a conversation that is already going. Its job is **follow-through**: it shows the reader that the user remembers what was agreed, acted on it, and knows what comes next.

When the user asks you to learn their voice, follow `references/learn-my-voice.md` instead of the steps below.

## 1. Pick up the thread

Two answers shape the message:

1. **What was last said or agreed?** This gives the reader, what they know, and what the user promised. When this is the first word on the topic, start from what happened instead.
2. **What should happen after they read it?** This decides whether the message closes on a question or as a progress update.

Look for both in the conversation, files, links and any tool that can read the thread. Ask only for what is missing: one message, at most these two questions, each with your best guess so "yes" is enough. For the first, offer the easy way: paste the thread or share a screenshot.

Everything else you do not know becomes a guess you list in step 4, or "not known yet" in the message.

Then read what this message needs:

- Many readers (a channel, a group, a mailing list): `references/many-readers.md`.
- The reader will do a piece of work for the user: `references/hand-over-a-task.md`.

**Done when** you can say in one sentence what was agreed and what the reader will do next.

## 2. Write

Follow-through has five parts, in this order. Use the ones this message needs.

1. **What we agreed**: one sentence that brings the context back. When the reader's work helped, say what it made possible.
2. **What I did**: the result, then only the activity that explains it.
3. **How I got there**: the reasoning the reader needs so the closing question comes as no surprise. The questions the user asked themselves work well here.
4. **What's next**: who does what.
5. **My question**: one, on the last line.

What each kind of message needs:

- **Progress**: parts 1, 2 and 4. It closes on what's next.
- **Question or decision**: all five. Bring a recommendation when the user has one.
- **Acknowledgement**: say back what you understood, then part 4.
- **Follow-up on silence**: part 1, then something new since last time, what is waiting on them, and the same question again.
- **Bad news or a changed promise**: name the promise, the new state, the cause in one clause, what the reader can do meanwhile, and what's next. When no date is known, say so.
- **Clearing up a misunderstanding**: what each side understood, what is true, and what changes because of it.

Rules for all of them:

- **Leave room to object.** State the plan and let the reader stop it: "If you're aligned, I'll start with these two." Silence is a go-ahead only for work that is the user's own and easy to undo. A fact only the reader has stays an open question.
- **Ask only what changes the user's next step.** State the rest as an assumption. Word the question so any answer is easy: "Is anyone on our side speaking to them?" when it may be nobody, "Who is?" only when you know someone is.
- **Move the question to the top** when the message is urgent or longer than a phone screen (about 120 words).
- **Leave promises to the user.** Dates and regular updates ("every week") come from them. Without one, tie the next message to an event: "I'll share the link when it's live."
- **Claim what the source supports.** Built, tested, shipped and used are four different claims.
- **Sound like the user.** Match messages they wrote: the pasted thread first, then their **voice file**: the one their agent instructions name, or `~/.agents/WRITING_VOICE.md`. Otherwise use short plain paragraphs, and say the voice is a guess.
- **People outside the company** get only what the user would show them: remove internal links, other customers' names, private opinions, and which colleague or team caused a problem.

Examples:

> Hi Sam - got it, Lee is speaking to the first partner and the second has gone quiet. I'll check with Lee before I write to them, and restart the second one myself. I'll share how both went once I've heard back.

> Hi Sam - following up on the 5 partners I shared on Tuesday. I've started preparing for three of them. I'm holding the other two so we don't message them twice. Is anyone on our side speaking to them?

> Hi Sam - I said the guide would be out by Friday. It will be Tuesday now, because their API changed and I need to redo one part. The rest is ready. I'll send you the link on Tuesday.

**Done when** every claim, date and name traces to a source, the user's answer, or your list of guesses.

## 3. Read it as the reader

Read it once as someone between two meetings. Fix it until all three hold:

- The first sentence brings back the context.
- The closing question makes sense from what comes before it.
- Every sentence is one the reader would miss, or one the user asked for.

**Done when** all three hold.

## 4. Hand it over

Put the message alone in one code block, formatted for where it is going, so the user can copy it in one click. Use plain text when you do not know the destination. Give a follow-up reply or thread its own block.

Under it, list only what the user should check: guesses, dates and commitments, and links the reader may be unable to open. The user sends it.

When the user has no voice file, add one line offering to learn it from messages they have already sent. Offer it once per conversation, after the message, so it never holds the message up.

When the user shares what they changed, use it for the next message, and add it to their voice file when they have one.

**Done when** the user has the copyable message and the list.
