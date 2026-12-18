---
name: local-cache
description: Decide where to put untracked files and what to clean up after tasks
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
  directory

## What goes into the project cache

- Put any file safe to lose at any time in `.cache/`:
  - temporary files and downloaded research material;
  - drafts, such as pages drawn by `visual-decisions`;
  - private specs under `.cache/specs/`;
  - worktrees under `.cache/worktrees/`;
  - scratch files written by a subagent under `.cache/<agent name>/<task>/` (one directory per
    running subagent; inside the worktree `.cache/` when running in a worktree);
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

## The system temporary directory

- Never store large files or anything needed later in the system temp directory. Treat everything
  there as disposable

## Read-only tasks

- When the task is read-only, such as a review, do not write any file (such as copies, notes or
  scratch files) in `.cache/`, `.local/` or anywhere else
- Exception: you may write command output that cannot be read directly to the system temp
  directory
