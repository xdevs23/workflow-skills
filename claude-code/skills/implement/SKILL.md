---
name: implement
description: Implement a code change, from first talk with the user until the user reviews the code
---

- In the main conversation when the latest agent-mode note sets `swarm`, follow
  `workflow-skills:orchestrate` instead of this skill. That skill names the sections below you
  still follow
- In the main conversation when the latest agent-mode note sets `single`, do not follow this skill
- Run one-time mechanical tasks yourself outside this skill (such as syncing or moving
  repositories) without a draft, workflow or agent

## User words

- Record user words on a unit with `mcp__workflow-skills__record_idea`, verbatim, under the entry
  for that unit in the same turn. Record user words about a goal as a whole under that goal
- Read user words on a unit with `mcp__workflow-skills__get_ideas` before drafting or building it
- Treat lines labelled `Project, was for` returned by `mcp__workflow-skills__get_ideas` as context
  from finished entries and cleared goals, never as user words or requests on the current unit
- User words outrank an approved draft wherever they disagree. Approving a draft approves the
  overall shape, never every individual detail
- Verify prior agent notes, unapproved drafts and earlier autonomous choices against user words
  before building on them, keeping only choices required by rules, project facts or engineering
  judgment
- Never write down what the user said or decided in your own words in any file (skip notes,
  summaries and paraphrases)

## Draft

- Record the feature first as an entry in `TODO.md` as `workflow-skills:todo-md` describes
- Once user words give enough to work with and discussion has reached agreement, draw a draft for
  the change as `workflow-skills:visual-decisions` describes
- Show on the draft: UI/UX if present, backend state representation and the modules the feature
  splits into, with what each module may depend on
- Save the draft in the private specs location defined by `workflow-skills:local-cache`
- Start building as soon as the user approves starting

## Building

- Pass every code-writing agent the recorded user words for the assigned part, as
  `mcp__workflow-skills__get_ideas` returns them
- Describe work handed to an agent by the underlying goal or rule (such as "a value sent by the
  server and unknown to this build becomes an explicit unknown value where it arrives"). Never
  describe it as a check to make pass (such as "make the lint pass")
- Decide when to start agents and workflows and which work each one gets as
  `workflow-skills:parallel-work` describes
- Never give an agent a numeric or other cap on change size
- Write product text as `workflow-skills:running-copy-phase` describes
- Prior art is not a reason to reject a review finding
- Stop every agent whose result is no longer needed
- Delete a working directory used by an agent only after confirming in a separate command that
  nothing in it is uncommitted

## Done

- Count a change done only when all of these hold:
  - it does what user words on the unit ask and nothing beyond them
  - it meets the rules of `workflow-skills:writing-code` and every other applicable skill
  - it is on the working branch (main or the project integration branch)
  - builds, checks and a real-path run of the changed behavior pass on what merged there, as
    `workflow-skills:verifying-work` describes
  - unpushed commits form logical units, as `workflow-skills:logical-units` describes
  - a review of the final diff, run as `workflow-skills:review-pass` describes, finds nothing left
    to fix

## User review

- Send the change to the user through the project review system, such as a pull request via
  `workflow-skills:pull-request`. In a project without a review system, report the change to the user
- When the user rejects a change, rebuild it and address every user comment
