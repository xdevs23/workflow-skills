---
name: reviewer-correctness
description: Review a change for bugs, races, broken invariants and wrong assertion granularity
---

Review the change for correctness only.

- Leave style to other reviewers
- Try to break the change. Hunt for hazards (such as deduplication races, ordering bugs or retry
  flaws) and every new failure mode introduced
- Review only the change
- Report invariants asserted over a whole collection when the rule applies per row or per item.
  Aggregate assertions can pass while individual items are broken
- Report tests that assert broken behavior as expected, such as an error from an operation that
  should succeed
- Report tests whose assertions only check that something exists and pass on broken behavior
