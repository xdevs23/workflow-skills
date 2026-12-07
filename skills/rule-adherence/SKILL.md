---
name: rule-adherence
description: Review a change for workarounds that evade a rule or check
---

Review the change for one thing only: places that satisfy the wording of a rule or check while
producing the forbidden result anyway.

- Judge every assigned rule and project instruction by purpose. Report every place that defeats
  that purpose
- Report forbidden forms hidden from checks, such as casts inside helpers, JSON round-trips
  returning untyped values or type parameters used as unchecked casts
- Report widened types that stop rejecting invalid values: enum fields turned into plain strings,
  required fields made optional or records turned into maps
- Report every silenced check in edited files (including pre-existing ones): suppression comments,
  excluded files or folders, disabled or lowered lint/compiler settings, unresolved warnings or
  skipped tests required to run
- Report swallowed errors disguised in new forms: empty catch blocks changed to log-only catches or
  catches returning default values
- Report tests updated only to match a changed shipped value that the test merely restated
- Report values duplicated alongside a sync check where a single definition belongs
- Report checks written so loosely that they allow the exact pattern they claim to catch
- Report code-chosen limits presented as external system limits
- Report redefined terms used to pass review, such as labeling an open decision "out of scope"
- Mark every finding from this lens as a defect to fix before the change is done
- Quote the defeated rule verbatim in every finding and specify the compliant shape
