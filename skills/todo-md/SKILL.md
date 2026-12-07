---
name: todo-md
description: Track project work in TODO.md: what is in progress and what comes next
---

`TODO.md` records where the project stands. Anyone picking up the project (a new session,
contributor or fresh agent) reads it first.

# Purpose

- Use `TODO.md` like an issue tracker for units of work
- Add an entry only for work requested by the user. Never add entries on your own except:
  - a sub-unit required to finish a user-requested unit;
  - an active fix for an older defect while it runs;
  - a manual step owed to production operators
- Do not add entries for changes that modify nothing in the project or one-time mechanical tasks
  (such as syncing or moving repositories)
- Treat `TODO.md` as the last recorded snapshot: verify state against branches, main history, PRs
  and deployments before reporting or acting, updating stale entries first

`TODO.md` is **gitignored and untracked**, kept local on one machine.

- Delete a unit entry once every condition in the `Done` section of `workflow-skills:implement`
  holds (the code and git diff record the completed work)
- Verify each condition yourself from real command output and commits. Agent claims are not
  evidence
- Delete entries for units already merged into the working branch before this session once verified
  on the working branch
- Delete an entry whenever the user asks and for zero other reasons
- Unlink recorded user words with `mcp__workflow-skills__unlink_ideas` in the same turn before
  deleting an entry
- Remove deleted entries from every `Builds on:` line referencing them
- Read goals and attached entries with `mcp__workflow-skills__list_goals` when not in context. A
  goal stays open until the user clears it
- Attach every entry serving an open goal with `mcp__workflow-skills__attach_todo` as
  `#<number> - <title>` in the same turn you add or rename the entry
- When the user adds a goal, attach every existing `TODO.md` entry serving it
- Detach an entry from open goals with `mcp__workflow-skills__detach_todo` as `#<number>` in the
  same turn you delete the entry or it stops serving the goal
- Name goals `G<number>` or `Goal <number>` (`G10`, `Goal 10`), never `#<number>`. `#` refers to
  `TODO.md` entries only

# Layout of the file

- Order entries by number so the newest entry is last. Order sub-units under an entry in build
  order
- Put nothing else in the file

# Anatomy of an entry

```
### #142 - Reaction emoji support - IN PROGRESS
Builds on: #141
Draft: .cache/specs/reaction-emoji.html
```

- Write only the heading, optional `Builds on:` line and optional `Draft:` line. Add nothing else
  (zero descriptions, history, rationale, dates or note links)
- Record user words on the entry as `workflow-skills:implement` describes
- Format every heading strictly as `### #<number> - <title> - <STATE>` with nothing after the state
- **`### #<number> - <title>`**: permanent numeric ID plus what the item *is* in user words when
  named by the user. If the project has an external ID convention, prepend it to the title:
  `#142 - GH #73 - Reaction emoji support - RECORDED`
  `#165 - ABC-210 - User type 'editor' - IN PROGRESS`
- **`- <STATE>`**: uppercase state marker after the dash separator
- **Date**: omit dates (git commits and file mtime already provide them)
- **`Builds on:`**: list every prerequisite entry here and nowhere else
- **`Draft:`**: repository-relative path to the draft HTML file
- When reporting multiple entries, use `workflow-skills:glance` and include relevant `Builds on:`
  chains

## One behavior to a unit

- Give each unit one behavior stateable in one sentence ("the profile page shows the avatar")
- Split features or anything larger than a small patch into sub-units covering one behavior or
  module each
- Add sub-units whenever needed, each with a dedicated draft (never one shared draft for all
  sub-units)
- Phrase rule-cleanup units by the goal behind the rule ("a value sent by the server and unknown to
  this build becomes an explicit unknown value where it arrives"), never as a check ("make the lint
  pass")
- Write sub-units as fourth-level headings in dot notation under the parent entry with `Builds on:`
  listing prerequisite sub-units
- Never nest sub-units under sub-units. Place prerequisite work as an earlier sibling sub-unit:

  ```
  ### #383 - Profile avatars - IN PROGRESS
  Draft: .cache/specs/profile-avatars.html
  #### #383.1 - The profile page shows the avatar - IN PROGRESS
  Draft: .cache/specs/profile-avatars-383.1.html
  #### #383.2 - The avatar can be replaced - READY
  Builds on: #383.1
  Draft: .cache/specs/profile-avatars-383.2.html
  #### #383.3 - A replaced avatar is resized to the sizes used on the page - READY
  Builds on: #383.2
  Draft: .cache/specs/profile-avatars-383.3.html
  ```

- Track shared prerequisites (such as a new core extension point) as a dedicated sub-unit built
  with the first consumer and listed in `Builds on:` for all other consumers
- Chain sub-units via `Builds on:` when they edit overlapping lines in an unsplittable shared file
  (lockfiles, ordered migrations)
- Set a parent entry to `IN PROGRESS` whenever any sub-unit is `IN PROGRESS`; otherwise match the
  least advanced sub-unit
- Never mix changes for two different third-level entries (`#383` and `#384`) in one commit
- Group commits across sub-units of one entry per `workflow-skills:logical-units`

## Findings raised while building a unit

- Fix findings in code added or edited by the current unit inside the unit itself; never record
  them as new entries
- Draw a decision per `workflow-skills:visual-decisions` when fixing a finding (new or pre-existing)
  requires a user decision
- Add emerging work as a `READY` sub-unit under the active entry only when the unit cannot finish
  without it
- Fix other small issues immediately without adding an entry
- Mention other large unrelated work once in your report to the user without adding an entry
- Fix defects in older code outside the unit (such as a flaky test harness) as an independent side
  task when workload allows, starting without asking and delivering separately
- Record an active older-defect fix as an `IN PROGRESS` entry while running, adding it to
  `Builds on:` if the current unit depends on it
- Report findings before editing code when the user asks for an audit or investigation instead of
  starting the proactive fixes above

# Requests to the user

- Call `mcp__workflow-skills__send_request` only for actions the user must perform outside the
  session (such as power-cycling hardware)
- Send the request as soon as work blocks on an external system only the user can recover. Never
  use it for questions, drafts, decisions, approvals or reviews
- Re-check a blocker before reporting it again
- In sessions lacking that tool (Agent SDK or `-p` runs), state the request in your message and
  pause dependent work
- Name the entry by number and title in every request
- Treat replies arriving via tool result or message like any user reply
- When the user answers an open request in chat, withdraw it with
  `mcp__workflow-skills__withdraw_request` in the same turn

# The states an entry can take

State is a fixed three-value enum:

- `RECORDED`: requested by the user, not started
- `READY`: ready to build (top-level entries become `READY` on user approval alone; sub-units
  become `READY` once prerequisites and scope are clear)
- `IN PROGRESS`: under construction until deleted per `Purpose`
- Keep the current state when waiting on a user decision and handle open points per
  `workflow-skills:visual-decisions`
- **An open decision blocks only the affected item.** Keep moving other work forward
- Work on the smallest change whose outcome does not depend on the open decision

## What never goes in

- **Never write absolute local paths, machine names or personal details.** Use repo-relative paths
  only
- **Never write credentials, secret endpoints or unnecessary internal identifiers** even though the
  file is local

## When to write

- Update `TODO.md` proactively in the same turn whenever:
  - `TODO.md` is missing (record in-flight work or create an empty file)
  - the user requests or approves a unit
  - a unit changes state or meets deletion criteria
  - a draft is approved
  - a manual production step is owed (index drop, backfill, migration step), tracked as a dedicated
    unit naming the step
  - an entry turns out already done or misdescribed
- Check staleness by asking: **if this session ended right now, would the next reader know what to
  do?**

## What each state asks of you

- `RECORDED`: wait for the user to ask for action
- `READY`: build it (including alongside other work) and mark `IN PROGRESS` once started
- `IN PROGRESS`: finish until deletable. For open PRs awaiting user review, address comments per
  `workflow-skills:implement`; never merge yourself just to delete the entry
