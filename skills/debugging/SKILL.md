---
name: debugging
description: Find and fix the cause of a bug, failing build, check, test or runtime limit
---

- Fix defects in a shared component inside that component, never by copying it per consumer
- Stop at a roadblock. Draw a decision per `workflow-skills:visual-decisions`, including the
  condition that removes the workaround, before adding any workaround or compatibility shim
- Remove a workaround once that condition is met
- Apply the warning and warnings-as-errors rules in `workflow-skills:writing-code` when a warning
  fails a build, check or test
- Draw a decision per `workflow-skills:visual-decisions` stating what you tried and why the source
  fix cannot work before asking the user to authorize a warning suppression or bypass
- When something fails or hits a limit, first question whether the design is right, including
  pre-existing code
- Counts far above what the job requires (opened files, loaded modules, sent queries, read rows)
  are a code defect, not a machine, disk or setup problem
- When code runs into machine or setup limits, make the code fit them per the `Limits` section of
  `workflow-skills:designing-architecture`
- When a build, test or tool runs out of memory, find what used the memory
- Never respond to running out of memory by running less work
- Consider tools that need less memory, such as a different compiler setting or linker, in addition
  to making the code that used the memory fit
- Work out how the failing part should be designed cleanly: which phase or component does the work,
  what stays in memory and what is written for later
- When the clean design differs from existing code, rewrite or restructure the part instead of
  patching around the failure
- Draw a rewrite of code outside your change per `workflow-skills:visual-decisions` before starting
- When one of your own changes caused a failure, revise or revert that change instead of building
  around it
- Never offer leaving a known defect in added or edited code as an option. Races introduced by the
  change and rule workarounds count as defects
- Fix the root cause of a bug. A design that makes the bug possible is a root cause too
- A test that still fails does not prove a dead end
- A symptom is never proof of a cause
