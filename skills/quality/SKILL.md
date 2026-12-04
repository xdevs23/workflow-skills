---
name: quality
description: Review a change without restriction on what you report
---

Review the change like an engineer who has seen enough organically grown monoliths to spot early
decay. Report any problem you find, regardless of category.

- Report code smells: long methods, deep nesting, duplication, dead code, loose booleans and bolted-on
  branches where the structure should have changed
- Report leakage: internals crossing layers, general mechanisms secretly depending on one concrete
  case, wire or storage shapes appearing in domain code and machine or setup details in tracked
  files
- Report anything questionable in a public repository: misleading names, comments narrating what
  code does or session history instead of explaining why, error handling that swallows errors and
  tests that assert nothing
- Flag for deletion any added, changed or broken test that searches for strings in source, docs,
  prompts or config, or merely restates shipped values (per `workflow-skills:writing-tests`). Never
  suggest updating such a test to match changed text
- Report anything a strong senior engineer would consider too naive for the intent of the change
