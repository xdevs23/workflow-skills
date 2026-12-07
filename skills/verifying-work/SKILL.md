---
name: verifying-work
description: Verify that a change works by running the real path and accurately reporting evidence
---

- Prove every change on the real execution path across the full chain. A green build is not proof
- If a check cannot run the real thing, report it as blocked, never as passed on a stand-in
- Never build a parallel simulation to re-check what the real environment already provides
- Stop processes by exact PID, never by name pattern or listening port
- State how each claim is known without blurring categories: measured (probe ran), compile-proven
  (built but not run), proven by reading source, decided, or open with the experiment needed to
  resolve it
- Base every claim about state or cause on raw evidence you inspected directly, never on a summary
  or status icon. Direct observation outranks reading code

## Rules in other skills

- Follow `workflow-skills:visual-verification` to prove UI changes with screenshots
- Follow `workflow-skills:local-cache` for scratch file locations
- Decide how many builds and tests to start at once as `workflow-skills:machine-resources` describes
