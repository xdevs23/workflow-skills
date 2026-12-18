# workflow-skills for Pi

Skills and agent templates with rules for code, architecture, design, text, reviews, commits and
pull requests.

## Install

```text
pi install git:github.com/xdevs23/workflow-skills
```

For a local checkout, run `pi install .` in the repository root.

## What loads

- `pi/skills`: one directory per skill
- `pi/agents`: agent templates with Pi tool names, run by the subagent extension
- `pi/extensions/subagent`: fork of the subagent example shipped with Pi, described in
  `pi/extensions/subagent/README.md`

The `pi` key in `package.json` lists `pi/skills` and the subagent extension. The extension loads
`pi/agents`. Pi loads only the listed paths. The skills built on Claude Code workflows, such as
`implement` and `orchestrate`, are outside them.

## Keeping the copies in sync with the sources

- Every skill in `pi/skills` except `running-reviews` is a copy of the skill with the same name in
  `skills/`. Every agent in `pi/agents` is a copy of the agent with the same name in
  `claude-code/agents/`
- `verifying-work` contains the rules from `skills/machine-resources/SKILL.md`. Change it together
  with that file
- Change the copy in the same change as the source, then run
  `bun tools/check-pi.ts --record` to record the new source hashes in `tools/pi-sources.json`
- Name skills and agents without the `workflow-skills:` prefix in the copies (`writing-code`,
  `reviewer-prose`). Pi lists them without a package prefix
- Quote a frontmatter description that contains `: `, because the YAML parser used by Pi fails on
  it
- `tools/check-pi.ts` runs in `nix run .#check`. It fails when:
  - a skill directory does not contain `SKILL.md`;
  - a Pi skill other than `running-reviews`, or a Pi agent, lacks a source with the same name;
  - a skill in `skills/` or an agent in `claude-code/agents/` is neither copied nor listed in
    `SKILLS_LEFT_OUT` or `AGENTS_LEFT_OUT` in `tools/check-pi.ts`;
  - a declared name differs from the directory or file name, is invalid for Pi or is too long;
  - frontmatter is invalid YAML, or a description is missing or too long;
  - an agent lists a tool name with characters other than lowercase letters, digits, `_`, `*`
    and `-`;
  - a file in the `visual-verification` implementation guide differs from the source;
  - a copy contains `workflow-skills:` or `mcp__workflow-skills__`;
  - a copy contains the backticked name of a skill or agent in this repository that the Pi
    package lacks, or writes such a hyphenated name without backticks;
  - a source changed after its copies were synced, or a copy is not listed in
    `tools/pi-sources.json`;
  - the version in `package.json` differs from the plugin manifests;
  - the `pi` key in `package.json` lists paths other than `./pi/skills` and
    `./pi/extensions/subagent/index.ts`

## Agents

- `reviewer-scope`, `reviewer-layer` and `reviewer-prose` review a committed change
- `implementer` writes a change in an assigned directory
- `designer` draws one screen or page
- The tools listed in an agent restrict the built-in tools and the tools that extensions register.
  An MCP tool is not declared to the agent unless the list names it with an `mcp__` entry
- `AGENTS_LEFT_OUT` in `tools/check-pi.ts` lists the agents that the package leaves out

## What differs from the Claude Code plugin

- The Pi package does not include the hooks module. Pi therefore does not add rules to tool
  results, does not review finished work on its own and does not track goals, ideas, autonomy
  grants and agent modes
- Run reviews per `running-reviews`. The skill lists what each reviewer subagent receives
