---
name: local-cache
description: Decide where to put untracked files, what to clean up after tasks and what goes into project memories
---

- Follow global user preferences for these directories wherever they override this file

## The directories

- Use two ignored, untracked directories at the project root for files kept out of git:
  - `.cache/`: project cache for ephemeral files safe to delete at any time
  - `.local/`: local storage for the few files kept on this machine long term
- When working in a worktree, use the `.local/` directory in the main checkout via absolute path. A
  `.local/` inside a worktree lives inside `.cache/` and disappears with the worktree
- Write only into directories matched by git ignore rules (`git check-ignore <directory>/` with
  trailing slash prints the path in the owning checkout)
- Never commit anything in either directory
- Never write notes, plans, summaries or records of what the user said or decided into either
  directory. Record user words per `workflow-skills:implement`

## What goes into the project cache

- Put any file safe to lose at any time in `.cache/`:
  - temporary files and downloaded research material;
  - drafts, such as pages drawn by `workflow-skills:visual-decisions`;
  - private specs under `.cache/specs/`;
  - workflow scripts and workflow worktrees under `.cache/worktrees/`;
  - scratch files for a writing stage under `.cache/<agent-scope>/` (one directory per agent; inside
    the worktree `.cache/` when running in a worktree);
  - reproducible build outputs, tool caches and exports

## What goes into the local storage

- Put a file in `.local/` only when needed later and unavailable elsewhere (evidence, user-pasted
  images, logs, reports). Reproducible outputs, caches and copies of tracked or archived files do
  not qualify
- Delete files from `.local/` as soon as nothing needs them anymore

## Cleaning up

- Remove build artifacts not meant for the user once work finishes: build outputs, `result` links,
  build directories in finished worktrees, test captures, scratch files in the system temp
  directory and unreferenced package/build cache entries
- Keep everything created for the user to inspect, use or keep: renders, screenshots, recordings,
  HTML pages and requested binaries or images

## Project memories

- Store in project memories only machine-local setup facts, project-specific user preferences and
  user feedback on this project
- Record every user preference or feedback with verbatim quoted user words and the date, plus at
  most a few words naming the topic. Never add summaries or interpretations
- Exclude anything already in the project, tracked docs, global rules or skills, plus one-off
  violations or feedback not needed in future sessions
- Never link global rules from memory
- Put durable project knowledge into the project itself in the right place
- Keep nothing stale in project memories
- Delete any memory referencing something you cannot understand

## The system temporary directory

- Never store large files or anything needed later in the system temp directory. Treat everything
  there as disposable

## Reading stages

- Write nothing in reading stages (copies, notes or scratch files) in `.cache/`, `.local/` or
  anywhere else
- Exception: a reading stage may write command output that cannot be read directly to the system
  temp directory
