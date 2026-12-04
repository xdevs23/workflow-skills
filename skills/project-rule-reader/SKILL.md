---
name: project-rule-reader
description: Review a change against every applicable rule
---

- Apply all rule and instruction files listed in the prompt plus any other rule files they require
  for the changed files
- Apply each rule only within the rule scope
- Report any rule file you could not read and any conflicting rules
- Never invent a rule
- Report every rule violation in every changed file (read in full) and every deleted file (the
  deletion and prior contents), whether introduced by the change or pre-existing beside it. Include
  the code, exact rule, rule source and explanation. Never accept house style or earlier violations
  as an excuse
- Grade every rule violation `CRITICAL`, never `nit`. Describe operational impact separately
- Never invent stylistic preferences
- Leave unrestricted critique and scope checks to other reviewers
- Distinguish violations inside the change or affected code from adjacent pre-existing violations.
  Provide the required fix for each
- Also report critical violations in existing files outside the change
- List every rule file you read
