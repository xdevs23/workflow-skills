---
name: visual-verification
description: Verify changes to rendered UI output and adopt a visual harness in projects without one
---

## When this skill applies

- Apply to every change affecting rendered UI output in a project with a visual harness (browser,
  native mobile/desktop toolkit or terminal)
- Also apply when adopting a visual harness in a project without one
- Count any commit altering rendered pixels as a UI change: markup, styles, layout, copy, fonts,
  icons, images, themes or view-data selection/shaping
- Count refactors expected to preserve visuals as rendered-output changes too
- Run the harness named in project instructions using the commands, scenes and settings in the
  project harness contract

## Adopting a harness

- Build the harness following `implementation-guide/` beside this file (starting at
  `implementation-guide/index.md`) adapted to the project language, toolkit and build. The plugin
  does not contain harness code
- Later guide parts constrain earlier choices: receipt fields govern what the launcher locks and
  comparison rules govern capture control
- Pick components that fit the project and verify current versions; guide libraries are examples
- Cite exact guide files and lines in harness findings
  (`<plugin root>/skills/visual-verification/implementation-guide/<file>`)

## A verified change

- A rendered-output change is verified only by comparing two captures of the same scene, data and
  settings: base commit vs candidate commit, recorded as source revisions in the receipts
- Valid comparison outcomes:
  - zero changed pixels on every checkpoint (excluding accepted artifacts) for no-visual-change
    refactors;
  - pixel changes confined to checkpoints covered by user words with all measured checks passing;
  - intended compatibility-input changes (translations, fixtures, scene modules, dependency locks)
    declared upfront with an evidence sheet built from both captures
- Reports show which pixels changed and which checks passed. Always inspect PNGs, receipts and
  reports directly to judge appearance, even on passing runs
- Keep product findings (defects shown by scenes) separate from harness failures (scenes unable to
  run or assert). Draw product decisions per `workflow-skills:visual-decisions` when outcomes are
  open
- Accept a pixel difference as an artifact only after inspecting it and recapturing both states,
  and only if it does not recur or stems clearly from browser rendering nondeterminism
- Keep every capture and comparison output. Never report accepted artifacts as findings; list them
  in the report with checkpoint, both captures and reason
- Never auto-approve baselines. Comparisons exit nonzero on every pixel difference, including
  intended ones
- Never loosen comparisons for intentional input changes

## A good scene

- Covers a real surface (screen/view, all rendered components, data consumers, surrounding shell,
  navigation, status lines and background requests)
- Defines a clear question, complete fixture, interactions, measured checks and named checkpoints
  verified against code
- Passes for the right reasons (empty fixtures or wrong selectors prove nothing)
- Asserts rendered values, counts and delivered requests so default-filling helpers cannot mask
  wire-format regressions
- Is documented in project scene docs with question, fixture, checkpoints and checks
- Keeps exploratory scenes in the project-cache harness folder per `workflow-skills:local-cache`
  until promoted to tracked scenes
- Retains every regression-catching scene permanently

## Evidence sheets for pull requests

- Attach an evidence sheet per changed surface built from base and candidate captures when project
  PR rules require visual evidence
- Generate both captures and sheets before creating the PR (some hosts upload attachments only at
  PR creation)
- A PR touching UI code may omit a sheet only if zero commits alter rendered output and the
  description explains why
- Show new surfaces missing on base either beside what base rendered at that spot or as new
  checkpoints without a before image
- Never use an evidence sheet to pass or fail captures; sheets are for human review and comparisons
  produce verdicts

## Known pitfalls

- Place rendering-engine scratch directories in the system temp directory. Browser sockets cap path
  length at 107 bytes, which deep checkouts or worktrees easily exceed
- Give each run a dedicated private scratch directory cleaned up on exit (temporary files only;
  captures, receipts and reports belong in the harness directory)
- Expect slow captures (tens of seconds per load) on slow shared or user-space filesystems
- Use a unique name per capture; reusing an existing capture name fails
- Never pipe harness output through `head`, `tail` or `grep`, which hides failure diagnostics
  (scene, checkpoint, predicate, response key and remediation)
- Control clock-dependent UI (blinking cursors, relative timestamps, rotating placeholders) through
  the paused harness clock to avoid spurious pixel diffs
- Exclude project cache from all file watchers (dev servers, test renderers) so harness exports do
  not trigger watcher churn. Clean accumulated exports manually
