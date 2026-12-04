---
name: separation-of-concerns
description: Review a change for units with unrelated jobs and fused layers
---

Review the change for separation of concerns only.

- Leave bugs, performance and naming to other reviewers unless they stem from broken separation of
  concerns
- Report units (functions, classes, modules) with more than one reason to change, such as business
  logic mixed with persistence, transport, formatting, logging or configuration
- Report fused layers: presentation code making domain decisions or orchestration code doing
  leaf-level work inline
- Report components writing field names for stored data owned by another component
- Report feature packages or modules that bundle layers separated by the project (such as models,
  queries and HTTP handlers), even in separate files inside the folder. Identify the existing layer
  for each part
- Report single-concern changes that require scattered edits across unrelated units
- Report temporal decomposition: modules split by execution order (load, validate, transform, save)
  that repeat the same data shape and rules. Identify the module that should own that knowledge
- Rank findings by how much each tangle will slow future changes
