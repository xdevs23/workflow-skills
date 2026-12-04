---
name: writing-nix
description: Write or change Nix code
---

- Generate configuration files with `pkgs.formats`
- Build with flakes
- Point a flake input at another input or source with overrides (`inputs.<name>.follows`,
  `--override-input`)
- Pass uncommitted changes to builds via a `path:` reference. Never stage files in git just for Nix
- Declare module traits as typed enum options with enum constants in one types file
- Read trait options with `or null` in consumers and derive defaults with `mkDefault`
- Make trait state printable

## Rules in other skills

- Follow `workflow-skills:writing-code` for rules that apply to every language
