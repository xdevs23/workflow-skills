---
name: babysit-pr
description: Watch an open pull request and act on comments, failed checks and merge conflicts
---

## Start and watch

- Watch pull requests with `watch-prs`, the Python watcher in the plugin `tools` directory (in this
  repo or the installed plugin cache)
- Run with `python3`, passing `--state <path>` and the pull request last: `owner/repo#number`,
  `owner/repo@branch` (head branch in the repo) or `owner/repo@account:branch` (head branch in a
  fork)
- Store the state file in project cache per `workflow-skills:local-cache`
- Run the watcher through the Monitor tool if available since each output line is one event.
  Otherwise run in a shell logged into `gh` and read line by line
- Handle every unhandled event. Each event is one JSON line. The first poll emits existing
  comments, reviews, thread replies, failed check runs, failed commit statuses on the head commit
  and merge conflicts against the base branch
- Subsequent polls emit new comments, reviews, thread replies, new failed check runs or commit
  statuses on head, merge conflicts and PR close or merge events
- Unchanged pages cost zero GitHub rate-limit quota because the watcher revalidates with the last
  ETag. The watcher budgets requests across the remaining rate-limit window based on observed share
  of account traffic, polling slower when other activity uses the login
- Restarted watchers emit only new and edited events because the state file tracks seen event IDs
  and body digests (an event printed right before shutdown may appear once more)
- Post comments only when they add value
- Ignore your own replies, identified by the mandatory prefix at the start
- If the watcher exits with an error (`login-lost`, branch without an open PR or branch with
  multiple PRs), restart it only after fixing the reported cause
- `login-lost` prints as the final line when `gh` lacks an accepted login or has a rejected token
- The watcher stops after `login-lost` without extra requests so GitHub does not lock out the
  account
- Tell the user that `gh` login was lost and that `gh auth login` restores it

## Comments and reviews

- Act on every comment and review without waiting to be asked (bots and humans alike, on any commit)
- Edited comments, reviews or thread replies reprint with `edited: true`, the new body and the same
  `url`. Act on the updated body
- Implement valid changes or decline findings disproved by the code
- Reply in both cases per `workflow-skills:pr-comment-replies`
- Keep the PR description and images current on every push per `workflow-skills:pull-request`

## Failed checks

- Separate repository defects from infrastructure failures
- Fix repository defects
- Handle `status-failed` like `check-failed` (commit status API failures from CI)
- Skip `check-failed` or `status-failed` events for commits older than the latest push

## Merge conflicts

- Resolve conflicts reported by `conflict` events against the branch in `base` and push. GitHub
  does not run `pull_request` workflows while a PR has conflicts
- Expect one `conflict` event per head commit. Pushing a resolution advances head
