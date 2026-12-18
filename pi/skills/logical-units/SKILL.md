---
name: logical-units
description: Squash or organize commits into logical units
---

- One logical unit covers one change: one feature, one bugfix, one topic or one story
- Avoid commits too large to read through as a single change
- Avoid splitting one change into tiny fragments (such as 20 commits of 20 lines each)
- Put a change and the parts it is split into in one commit when the diff stays readable. Give a
  part a separate commit when that part reads as a standalone change
- Write a fresh commit message body when squashing commits into a logical unit
- Do not squash commits from different authors unless explicitly authorized
- Leave commits unsquashed if squashing does not make sense
- Reordering commits is fine when commits do not conflict
- When the main worktree is dirty or busy, use git plumbing commands (`merge-tree`, index) without
  touching the checkout so running builds do not force a wait
- `git commit-tree` ignores `commit.gpgsign` and signs only with `-S`. Pass `-S` to every
  `commit-tree` call in repositories that sign commits
