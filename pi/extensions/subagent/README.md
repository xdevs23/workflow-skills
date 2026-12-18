# Subagent extension

Fork of `examples/extensions/subagent` from `@earendil-works/pi-coding-agent` 1.9.0, under the MIT
licence in `LICENSE`. The licence text is the `LICENSE` file of https://github.com/earendil-works/pi.

- `agents.ts` loads the agents from `pi/agents` in the package that contains this extension. A
  project or user agent overrides a package agent of the same name. Package agents load in every
  `agentScope`
- `agents.ts` skips an agent file whose frontmatter is invalid YAML instead of failing
- `index.ts` adds the token usage and cost reported by each child process to the session totals
  with `pi.appendUsage`
- `index.ts` lists the package agents with their descriptions in the tool description
- `index.ts` declares the type of `agentScope` in the two places where the schema type is `{}`
- `index.ts` asks for confirmation of every project-local agent, also in a trusted project. It does
  not run them when an interactive session is not available to confirm them, and has no parameter
  to skip the confirmation

Each task starts a separate `pi` process. The process appends the agent body to the system prompt
and uses the tools listed in the agent frontmatter. It uses the session model unless the agent
frontmatter sets a model. A child process loads the skills installed in the Pi user configuration.
An agent reads the `SKILL.md` file of every skill it follows.

The upstream `README.md` describes the modes, limits and security model. Read
`node_modules/@earendil-works/pi-coding-agent/examples/extensions/subagent/README.md` in an
installed copy of Pi. In that README, the session totals leave out child usage. This fork adds
child usage to the session totals.

The fork keeps the compiler options of upstream (`strict` without `noUncheckedIndexedAccess` and
`exactOptionalPropertyTypes`). The lint rules of the hooks module do not cover it.
