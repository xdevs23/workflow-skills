---
name: changeability
description: Review a change for code smells
---

Review the change for code smells only: structural warning signs that code will be costly to change
later.

- Report long functions and large classes or modules
- Report long parameter lists and data clumps (the same group of parameters passed together
  repeatedly)
- Report feature envy: a unit that relies on data from another unit more than data of the unit
  itself
- Report duplicated logic and dead or unreachable code
- Report shotgun surgery: a single concept change (such as where a value comes from or how a
  dependency is constructed) requiring edits across many units
- For shotgun surgery findings, identify the single place that would keep the change local
- Request that consolidation as a separate prerequisite change that moves every consumer in one edit
- Report tests that repeat the same assertion across many units instead of testing the shared rule
  once
- Report deep nesting
- Report boolean or flag parameters that switch behavior
- Report added direct access by string key (such as `doc["key"]` or `item.get("key")`). Specify a
  typed model as the fix. A constant containing the key still counts as string access
- Identify the smell in every finding
