---
name: report-plugin-issues
description: Report a workflow-skills skill, script, agent template or tool that fails, contradicts itself or blocks work
---

- File any bug in the plugin itself as a GitHub issue on `xdevs23/workflow-skills`: failing or
  misjudging shipped scripts, undocumented blocking checks, contradictory rules, skills or
  templates out of sync with code, or missing referenced tools/commands
- Never silently patch plugin scripts to get past a problem
- In a read-only stage (such as a reviewer), include the plugin bug in your output so the parent
  session files the issue

## An issue that already exists

- If an open issue already covers the problem, comment on it instead of opening a duplicate:
  `gh issue list --repo xdevs23/workflow-skills --search "<words>"`
  `gh issue comment <number> --repo xdevs23/workflow-skills --body-file <file>`

## Contents of the issue

- Title the issue with the problem in plain words
- Report one problem per issue
- Include the plugin version from the manifest
- Name the affected skill, script, template or tool
- Describe what you did, what happened, what the plugin text specifies and quote the error message

## What to keep out

- Exclude everything about the project you were working on: project name, paths, code, data,
  decisions and people involved
- Follow `workflow-skills:hygiene` for public posts
- Replace every example and quoted error with a synthetic equivalent of the same shape before
  posting

## Filing

- File the issue with
  `gh issue create --repo xdevs23/workflow-skills --title "<title>" --body-file <file>`, storing
  the body file in project cache per `workflow-skills:local-cache`
- Tell the user the posted issue or comment number
