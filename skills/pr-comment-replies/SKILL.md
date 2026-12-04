---
name: pr-comment-replies
description: Write and post replies on a pull request or issue. Load before posting
---

- Follow project user rules for posted comments wherever they override this skill, including thread
  resolution
- Follow `workflow-skills:copywriting` in every reply

## Header and placement

- Open every reply with a `> [!NOTE]` alert stating the model name, model version and the handle
  you are writing for
- When a reply contains an unchecked opinion or assumption, add a line in the note alert stating so
  (such as "This reply is based on an assumption and does not reflect the views of @<handle> on the
  matter.")
- End the reply on the final point
- Post replies to review comments in the same thread
- Post replies to top-level comments or review summaries as new top-level comments

## Inline replies

- Open inline replies with the outcome for the finding
- Write inline replies as plain sentences without lists, headings, bold text or tables
- Do not thank anyone in inline replies
- When accepting a finding, name the fixing commit in the first sentence
- When declining a finding, give the reason and put referenced code in code spans
- Resolve every inline thread after replying (including declined findings) unless user rules reserve
  thread resolution for the user

## Top-level replies

- Open top-level replies with one sentence answering the point
- Use bullets only when covering multiple separate points
- Close with one sentence stating what happens next or what the reader should do

## Review requests to a bot

- When requesting another bot review, name the latest commit and summarize what changed since the
  previous review

## Every reply

- Thank only human contributors
- State plainly what you did not do and what you did not check
- Leave emoji, apologies, praise, filler, exclamation marks and em dashes out of every reply
