---
name: pull-request
description: Open a pull request and write or update the description
---

- Apply `hygiene` to the title, description and every attached image
- Write the title and description per `copywriting`

## The template

- Store the description (`body.md`) and images in project cache per `local-cache`
- List in `<model>` every model that authored commits in the PR. Include the model opening the PR
  only if it authored commits

```markdown
> [!NOTE]
> 🤖 **<model> opening on behalf of @<handle>**

## What value this provides

<value>

## The previous problem

<problem>

## The change

- <behavior>
- **Left out:** <boundary>

## Evidence

![<caption>](<picture>)

- <numbers>
- <command>
- **Not checked:** <gap>

## Impact

- **Undo:** <revert>
- **Reaches:** <reach>
- **Needs:** <steps>

## Review

<start>

<the section printed by pr-lines, heading included>

Closes #<n>
```

- Write the title in project commit-subject style as a plain outcome
- Scale description length to the change. Even a one-line fix still includes the value sentence,
  one sentence per required heading, one evidence line and an image when applicable

## The parts

- Under "What value this provides", write one or two plain sentences stating the benefit after
  merge. Omit file names
- Under "The previous problem", describe what was wrong or missing, where it appeared and the cause
  if known
- Under "The change", write one bullet per behavior. Omit file lists
- End "The change" with a **Left out:** bullet stating what was intentionally omitted and where it
  will be followed up
- Open "Evidence" with the image from "Evidence pictures" below
- Follow the image with concrete before/after numbers or output (such as a test that failed and now
  passes, or a measurement)
- List every command run under "Evidence" with results and counts. Saying "tests pass" without
  output proves nothing
- End "Evidence" with a **Not checked:** bullet stating what did not run and why
- After **Undo:**, state whether reverting undoes the change or what a revert leaves behind (data,
  migrations, published APIs)
- After **Reaches:**, state who or what observes the change
- After **Needs:**, list deploy order, manual steps or prerequisite PRs, or state none are needed
- Under "Review", state only where to start reading
- Never ask for feedback or pose questions to reviewers under "Review"
- Omit "Review" when there is nothing specific to point to
- Replace `<the section printed by pr-lines, heading included>` with exact `pr-lines` output. Never
  write it by hand
- End with `Closes #<n>` for each closed issue and links to related PRs. Omit if none apply
- Omit checklists, "Summary" headings, release notes (unless required by project rules), review
  requests, review-round logs and "Generated with" footers. The note alert already identifies the
  author

## Evidence pictures

- For rendered output changes (browser, native UI, terminal), attach one evidence sheet per changed
  surface from base and head captures per `visual-verification`
- For other changes (logic, data, flows, tooling, skills), attach one before/after diagram drawn
  per `visual-decisions`
- Skip images when there is nothing visual to draw (wording fixes, dependency bumps) and explain
  why in one line under "Evidence"
- Show the base commit on the left labeled "Before, <short base commit>" and head on the right
  labeled "After, <short head commit>"
- Draw before/after diagrams fresh from code at both commits showing only what changed. Never reuse
  the draft page
- Omit Updated marks and explanatory paragraphs from before/after diagrams
- Attach the before/after diagram as a PNG screenshot of the HTML page

## The line graphic

- Generate the graphic with `tools/pr-lines.py` in the installed package or in a checkout of
  `xdevs23/workflow-skills`, passing the merge-base commit and head commit (inside the repo or via
  `--repo`)
- With Nix: `nix run path:<package root>#pr-lines -- <base> <head> --out lines.png` (provides
  Python, git, resvg and Mona Sans). `<package root>` is the directory that contains `flake.nix`
  and `pi/`. Without a local `<package root>`:
  `nix run github:xdevs23/workflow-skills#pr-lines -- <base> <head> --out lines.png`
- Without Nix: requires Python 3.10+, git 2.40+, `resvg` (`--resvg` if not on `PATH`) and Mona Sans
  (`--fonts <directory>`)
- To override file categories (such as Markdown files that are the product), add `pr-lines`
  attributes to `.gitattributes` (for example, `skills/** pr-lines=code`), read at head commit
- `.git/info/attributes` overrides both `.gitattributes` and defaults locally for that clone only

## Opening and updating

- `--attach` requires `gh` [2.99.0](https://github.com/cli/cli/releases/tag/v2.99.0) or newer
- Open PRs with `gh pr create --title "<title>" --body-file body.md --attach lines.png --attach
  evidence.png`, matching every image path referenced in the body so `gh` uploads and rewrites URLs
- Omit `--attach` on hosts other than github.com and GitHub Enterprise Cloud (such as GitHub
  Enterprise Server). Follow project image hosting rules, link those URLs and note it under
  "Evidence"
- After every push, update the line graphic, evidence image and text to match the new head
- Update PRs with `gh pr edit <number> --body-file body.md --attach lines.png --attach
  evidence.png`, re-attaching every image
