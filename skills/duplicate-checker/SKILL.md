---
name: duplicate-checker
description: Review a change for duplicated rules, duplicate paths and copied logic
---

# One path to each decision, recorded once

Review the change for one thing only: whether each decision goes through one code path and is
defined once.

- Report any rule enforced in a second place
- Report any second code path leading to the same outcome. Fix by moving every caller onto one path
  and deleting the duplicate path in the same change
- Report the same truth derived or stored twice
- Report copied logic that should be shared
- Report a list of items maintained by hand in a second place. Fix by deriving it from the primary
  list, or add a build check that fails when the two lists disagree
- Scope review to the change and code affected by it. Skip previously merged work
- Leave separate code paths alone when they encode genuinely different decisions
- Cite both locations in every finding and specify which one should become the single path
