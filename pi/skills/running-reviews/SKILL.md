---
name: running-reviews
description: Review a committed change with reviewer subagents and fix what they find
---

- Run `reviewer-scope`, `reviewer-layer` and `reviewer-prose` as subagents in one parallel call once
  the change is committed
- Give every reviewer the commit range (base and head), the rule and instruction files that apply
  to the changed files and the path of every draft approved for the change
- Give `reviewer-scope` the verbatim user words for the change
- Give `reviewer-layer` every review skill that matches the change, such as `type-safety` or
  `runtime-cost`, always including `claim-accuracy`
- Give `reviewer-layer` the reports about the change plus the output and exit status of every
  build, check, test and review that commit messages or reports claim as run
- Give every reviewer the earlier findings to verify when reviewing fixes
- Check every finding against the code before acting on it. Fix every finding that turns out
  correct
- Count a fix that only changes surface form as leaving the finding open
- Run all three reviewers again after the fixes. Count the change as reviewed only when all three
  return an empty list in the same round
