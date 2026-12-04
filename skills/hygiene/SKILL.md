---
name: hygiene
description: Control what may enter anything that leaves the machine or goes to someone else
---

- Apply these rules to everything leaving the machine: commits, commit messages, pushed branches,
  PRs, issues, comments, published docs/packages and external messages. Project-specific rules add
  on top

## Tracked files and their history

- Keep private conversation content, user words, setup facts, machine internals, local absolute
  paths, model names, session facts, personal data and secrets out of every tracked file and commit
  message (code, comments, docs, `CLAUDE.md`, tests, scripts and assets alike)
- Write every tracked file and commit message to be technical, focused and clean for an external
  reader who never saw the session
- Rewrite only unpushed history while preserving commit authors. Never rewrite pushed history or
  delete refs unless the user explicitly asks

## The user words

- Store verbatim user words only in untracked ignored records (such as local memory per
  `workflow-skills:local-cache`)
- Treat a general instruction to "commit everything" as excluding private records, private specs,
  prompts containing private text, scratch files and `TODO.md`

## Setup facts

- Keep machine and local-setup facts in local memory or ignored files only

## Commit messages

- Describe only the technical change in commit messages. Omit process vocabulary, session
  narration, reviewer/stage names and actor labels (user, owner, founder, admin)
- Never add `Co-Authored-By` lines
- Describe checks in `Test:` lines in words whenever a literal command would expose local setup

## Public posts

- Open every post made under a person account (issues, comments, PRs) with the note alert defined
  in `workflow-skills:pr-comment-replies`
- Write posts in your own voice
- Cite technical evidence (commits, PRs and issues by number)
- Exclude local paths, host names, local account names, session transcripts, process narration and
  user words from public posts
- Never edit or delete a comment written by a person
- Post a new comment to correct an earlier comment you posted

## Secrets and personal data

- Never put secrets in chat messages, command arguments, logs, error messages or screenshots
- Keep secrets only in protected storage readable solely by the owning account and read them at
  runtime
- Pass secrets to helper processes only as JSON over stdin/stdout (CLI arguments and environment
  variables are visible to other processes)
- Strip credentials from any output that would expose them (such as remote URLs containing tokens)
- Discard single-operation passwords immediately once the operation completes
- Treat remote server configurations as potentially secret
- Inspect received files for credentials and embedded host names before using, copying or
  forwarding them
- Never read files containing personal data or credentials into the conversation
- Keep tools that log sensitive data outside every project directory

## Before a repository goes public

- Audit the entire history and working tree before making a repo public: every branch, ref,
  reachable blob, commit message, asset, script, test and comment

## Identity

- Never pass user names or identities to agents or outputs that do not need them
- Never put personal names into package roots
- Never pass git identity flags (`-c user.name=…`, `--author`) unless the user asks

## Third-party material

- Never commit proprietary upstream code or proprietary prompt text into a public repository
- Add third-party shipping assets (including fonts) only with user approval per
  `workflow-skills:changing-the-build`
- Preserve all licences, notices and author attributions on adopted third-party code
- Never silently relicense adopted code or put third-party trademarks under the project licence
- Store downloaded research material in project cache per `workflow-skills:local-cache` and never
  ship it

## Rules in other skills

- Follow `workflow-skills:local-cache` for project cache and local storage
- Follow `workflow-skills:todo-md` for todo tracking
- Follow `workflow-skills:implement` for change drafts
- Follow `workflow-skills:visual-verification` for visual harness captures and samples
