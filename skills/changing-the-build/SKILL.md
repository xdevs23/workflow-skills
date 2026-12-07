---
name: changing-the-build
description: Change how a project builds, configures or releases artifacts
---

- Build critical paths (boot, init, deployment) on robust declarative mechanisms instead of fragile
  shell scripts
- Keep builds reproducible. Lock every dependency to an exact version verified by checksum. Run
  every build (including releases) from a clean checkout with one command and zero manual steps
- Build every declared supported configuration on every change
- Remove any configuration that is not built
- Expose nothing for debugging in release builds. Let build configuration select the build kind
  instead of editing a constant in source
- Put only generator output into generated artifacts, never diagnostics
- Apply the warning and warnings-as-errors rules in `workflow-skills:writing-code` to every build
  and lint configuration (such as removing or overriding `-Werror`, adding warning-disabling flags,
  setting `warningsAsErrors = false` or `abortOnError = false`, raising warning limits or adding
  lint baselines)
- Before adding a dependency, picking a version or writing against an API: check the current
  release and docs online, check for known compromises and record the check with date
- Never download files (assets, fonts, files from other repos) into the repository. Add them as
  package dependencies or fetch them at build time through the project build system
- Draw a decision per `workflow-skills:visual-decisions` before deciding where a dependency is
  fetched from (registry or git repo) and before vendoring a binary
