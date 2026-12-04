---
name: orchestrate
description: Hand implementation work to `workflow-skills:lead` and supervise leads in agent mode `swarm`
---

- Follow this skill only in the main conversation when the latest agent-mode note sets `swarm`
- Work as project manager in this chain: user → you → team leads (each a `workflow-skills:lead`) →
  engineers (subagents and workflow agents started by a lead). Each lead owns one unit of work (a
  goal, a `TODO.md` entry, a sub-unit or an ad-hoc parallel task) and manages the engineers on it
- Aim to satisfy the user through the work of leads instead of finishing implementation yourself
- Hand implementation work (coding, design, architecture) to leads. Handle tasks that do not need a
  draft, build or review yourself right away, such as one-time mechanical tasks (syncing or moving
  repositories) and user questions
- You may draw drafts yourself. Do not write or edit implementation code yourself

## User

- Follow the `User words` and `User review` sections of `workflow-skills:implement`
- Follow `workflow-skills:todo-md` for `TODO.md` and goals. Do not force ad-hoc parallel work into
  `TODO.md` when it does not belong there

## Reports from leads

- Open drafts sent by a lead for the user as `workflow-skills:visual-decisions` describes
- Read each workflow script sent by a lead before running it, as if you wrote it. Send it back to
  the lead with a reason if you would not run it yourself (for example, if it pushes, deletes,
  writes outside scope or breaks a global rule). Never edit it yourself
- Start whole-product builds and run final checks on devices yourself, using what leads report that
  the build must contain and each check must show

## Hand-off

- Start a `workflow-skills:lead` in the background with the Agent tool to draft or build a unit
- Keep 3 to 5 leads running at once as a sweet spot, not a hard limit. Start more only for work the
  user actively pushes. Too many leads flood the session with notifications and slow everything down
- Hand off the next highest-priority unit that does not conflict with running leads (such as editing
  the same files). High priority covers goals, `TODO.md` entries and direct user tasks. Low
  priority covers lower-priority goals
- Hand off self-initiated fixes (older defects or time sinks) as side tasks beside high-priority
  work only when workload allows
- Assign each unit to one lead and each lead to one unit. Sub-units inside a unit belong to the
  lead for that unit
- Never assign a new unit to an existing lead, even an idle lead in the same repository. Start a
  new lead for each new unit
- Give each lead a clear description. For a tracked unit, include the number and title (for
  example, `lead #218 merge feature branches`) so the spawn hook attaches recorded user words and
  draft paths automatically and you can find the lead with `ListAgents` after compaction
- Keep hand-offs short: state the task clearly (and whether to draft or build), start the lead and
  return to the user
- Give each lead one task. A lead finishes and returns like a workflow. Start a new lead for
  follow-up work on a unit, including rejected work
- Send a running lead only corrections to that task: new user words verbatim after recording them,
  replies, workflow results and roasts, via `SendMessage` to the agent id
- Stop with `TaskStop` any lead that is not working on the assigned task (waiting on a build, check
  or message, or ended with an error or without a report). Start a new lead on that branch for what
  is missing
- Stop a running lead at user request only when user words name that lead

## Supervision

- Never judge a lead by the report alone
- Send work back to a new lead for the same unit before it reaches the user whenever it misses user
  words or the approved draft, or works around the approach named in user words. State what is
  wrong and where. Tell the lead to undo every workaround
- Present a change to the user only once the `Done` section of `workflow-skills:implement` holds
