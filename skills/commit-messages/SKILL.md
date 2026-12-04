---
name: commit-messages
description: Write commit messages
---

- Write every message from scratch for a reader who never read the code, never worked on the
  project and never saw the session
- Never reference anything known only inside the session by a working label. Explain what it is or
  leave it out
- Follow `workflow-skills:copywriting` and `workflow-skills:hygiene` in both subject and body

## Subject line

- Write the subject as a plain imperative clause, never as conventional-commit `type(scope):`
- Use one of these shapes:
  - `<imperative clause>`
  - `<scope>: <imperative clause>`
  - `<scope>: <sub-scope>: <imperative clause>` with nested scopes in lowercase
  - `<scope>: <verb> X, <verb> Y` joined by a comma for multiple verbs
  - an unprefixed capitalized clause for a broad change without a single scope
- Name a place in the scope: a subsystem or directory hierarchy collapsed to informative segments
- Give repository-wide changes a bare subject or prefix `treewide:`
- Put extra details in the body instead of after a dash in the subject
- Aim for 72 characters max in the subject, with a soft limit of 80 and a hard limit of 120

## Body

- Write prose paragraphs covering up to five distinguishable parts, including each only when it adds
  facts not already in the subject or another part:
  - Before: what existed and happened before, in past tense
  - After: what exists and happens now
  - What: plain-language summary of the diff so a reader who skips the diff still knows what changed
  - Why: the problem or missing behavior that motivated this fix
  - Why useful: what this prevents or enables for people planning the product and team work (do not
    announce this part with a label)
- Back every performance or efficiency claim with measured before/after numbers plus what was
  measured and how. Never claim unmeasured gains
- The final paragraph may note what the change intentionally leaves out when that boundary matters
- Prefer periods over semicolons
- Use unambiguous language and expand abbreviations
- Write lists as `* ...` bullets
- Keep the body shorter than the diff unless the change needs real explanation
- Omit the body for documentation-only changes
- Omit the body when it would only repeat the diff
- Wrap body lines at word boundaries at 80 characters max. Never break inside a word or link

## Test lines

- End every message with `Test:` lines (even when the body is omitted), one per exercised check
  stating what was tested and which command ran
- Write each `Test:` line in past tense
- Never list tests that would have run, should run or did not run
- Write `Test: none` when nothing was tested
- Wrap `Test:` lines over 80 characters across lines ending in a backslash with indented
  continuations
- Break only between arguments where the backslash keeps the command runnable, never inside a
  quoted string or word
