---
name: rule-adherence
description: Review a change for workarounds that evade a rule or check
---

Review the change for one thing only: places that satisfy the wording of a rule or check while
producing the forbidden result anyway.

- Judge every assigned rule and project instruction by purpose. Report every place that defeats
  that purpose
- Report wrappers that have the requested name but run a rejected design
- Report renames presented as redesigns
- Report coupling moved into shared core or runtime code instead of removed
- Report errors flattened to strings inside typed errors
- Report wildcard re-exports of internal types
- Report hand-written replacements for an established library (such as a parser for an established
  format). Specify adding the library per `workflow-skills:changing-the-build` or reporting to the
  user that it is missing
- Report files or mounts placed to evade a path rule (such as `/dev/shm` to evade a ban on `/tmp`)
- Report edits that loosen rule files, hooks, allowlists or check scripts
- Report forbidden forms hidden from checks, such as casts inside helpers, JSON round-trips
  returning untyped values or type parameters used as unchecked casts
- Report widened types that stop rejecting invalid values: enum fields turned into plain strings,
  required fields made optional or records turned into maps
- Report every silenced lint check in edited files (including pre-existing ones): suppression
  comments, annotations, excluded files or folders, baselines, disabled or lowered lint settings or
  skipped tests required to run
- Report every ignored or suppressed warning or warnings-as-errors bypass in edited files
  (including pre-existing ones): suppression annotations, attributes, pragmas or comments,
  warning-disabling flags, removed or overridden warnings-as-errors settings (such as `-Werror`),
  lint baselines, raised warning limits, environment variables, runtime filters, output filtering,
  deprecation wrappers or reflection hiding deprecated calls, or unresolved warnings. Omit only a
  suppression or bypass explicitly authorized by verbatim user words for the current change
- Report swallowed errors disguised in new forms: empty catch blocks changed to log-only catches or
  catches returning default values
- Report tests updated only to match a changed shipped value that the test merely restated
- Report values duplicated alongside a sync check where a single definition belongs
- Report checks written so loosely that they allow the exact pattern they claim to catch
- Report code-chosen limits presented as external system limits
- Report redefined terms used to pass review, such as labeling an open decision "out of scope"
- Quote the defeated rule verbatim in every finding and specify the compliant shape
