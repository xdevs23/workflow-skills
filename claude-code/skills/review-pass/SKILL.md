---
name: review-pass
description: Review a change that is already committed and needs review only
---

- Judge the committed change against recorded user words on the entry or goal (from
  `mcp__workflow-skills__get_ideas`) and against every applicable skill. Project ideas do not count
  as user words on this unit
- Plugin reviewers: `workflow-skills:reviewer-scope`, `workflow-skills:reviewer-layer`,
  `workflow-skills:reviewer-prose`
- In the prompt for `workflow-skills:reviewer-layer`, list `workflow-skills:claim-accuracy` and
  every review lens that matches the change
- Pass `workflow-skills:reviewer-layer` the commit range, the reports about the change and the
  output and exit status of every build, check, test and review that commit messages or reports
  claim as run
- Fix every finding that holds
