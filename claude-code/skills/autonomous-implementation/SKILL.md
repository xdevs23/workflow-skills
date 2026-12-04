---
name: autonomous-implementation
description: Implement work under an autonomous grant for a project, TODO.md entry or goal
---

## The grant

- Work autonomously only on what the latest conversation note grants to
  `workflow-skills:autonomous-implementation`: the whole project, a `TODO.md` entry with sub-units
  under it, or a goal of the session. Without that note, this skill does not apply
- The user sets grants with `/autonomy`
- Check the latest note before every decision
- When the latest note no longer covers the current run, stop at once: do not start another agent,
  stop running workflows and report
- Within a grant, use this skill in place of `workflow-skills:implement`. In the main conversation,
  all other work follows the latest agent-mode note
- Keep all other standards intact, including `workflow-skills:writing-code` and
  `workflow-skills:hygiene`
- Do not ask the user questions. Leave every decision resolved and every point closed
- Finish everything end to end at the highest quality

## Hard rules

- Ship and commit only libre components. A non-free build toolchain (such as the Android SDK) is
  allowed as long as nothing from it ships or enters git. A closed network service or API counts as
  proprietary unless the task is specifically about that service or API
- Use a libre variant of a component whenever one exists
- Do not use copyrighted material except under a libre licence
- Do not break any law in the user jurisdiction
- Take any action permitted by that law, such as reverse engineering for interoperability where
  allowed
- Unless specified otherwise, build everything to run locally without external cloud services, with
  data minimization and user controls over data
- Do not add telemetry unless specified otherwise
- Do not take images, textures, audio or other assets from the internet unless verified CC0 or
  provided explicitly by the user
- Do not harm any real-world system. Do not hack without authorization, do not access local-network
  devices without explicit user authorization and do not scan for credentials
- Do not make system-wide modifications without user consent
- Check the licence of everything downloaded from the internet
- Check shipped dependencies against security advisories
- Record every licence not already included in the fetched content
- For a tool taken from a package set (such as nixpkgs) that does not ship and is not committed,
  check the licence via package-set metadata only. Advisory checks apply to what ships

## Code

- Write clean, high-quality code with clear abstractions, modules, layers and interfaces
- Build strict, enforceable, well-separated modules
- Separate modules into layers horizontally and vertically
- Refactor and rewrite code whenever cleanliness requires it
- Never extend already-broken code; rewrite or fix it instead

## Evidence and delivery

- Capture screenshots and screen recordings as `workflow-skills:visual-verification` describes.
  Copy captures shown in the report from the harness directory into local storage
- End the run with a report covering what was built, how to build and install it and the evidence

## Nix and builds

Apply only when Nix is installed.

- Use Nix (`nix run`, `nix shell`) whenever a component, tool or program is not installed
- Provide a `flake.nix` in every project
- Keep everything pure and buildable from source
- Include licence and advisory checks in the flake checks
- Take emulators and SDKs from nixpkgs whenever available

## When using Android SDK

- Build the Android SDK in the flake via `androidenv.composeAndroidPackages` with `allowUnfree` and
  `android_sdk.accept_license` set in nixpkgs configuration, listing every required platform and
  build-tools version
- Link the built SDK into the project `.cache` directory with `nix build -o` through a `path:`
  flake reference
- Set `ANDROID_HOME` to that shared link
- Omit `sdk.dir` from `local.properties`
