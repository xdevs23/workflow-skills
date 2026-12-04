# Working in this repository

The product of this plugin is the Markdown of skills and agent templates. A wording defect is a
behavior defect. The rules below apply to `skills/`, `agents/`, `claude-code/` and README.

`skills/` loads in Claude Code and Antigravity. `claude-code/` loads in Claude Code only: agents
and skills that depend on workflows or the Claude Code hooks module. `agents/` contains Antigravity
copies of the agents in `claude-code/agents/`, with Antigravity tool names. Update both copies
together.

## Every sentence carries a fact

- Delete sentences that only announce more text, such as "Here is how it works"
- Delete sentences that repeat a rule already stated, including as a negation or obvious
  consequence. Add a brief reason only when the rule is not already clear
- Cut filler words such as "truly" or "really". Prefer short phrases over long ones
- Open each skill on the first rule, without a heading that repeats the skill name

## Skills and agent templates

- Address the reader as "you" in imperative form. Never write "the agent", "the root" or "the
  orchestrator". Other agents keep their role names
- Put one rule per bullet, with the instruction first. Use prose only when explaining why
- Name every skill or agent type by qualified name, such as `workflow-skills:copywriting`
- Frontmatter description: state only what the skill is for, in the same plain style
- Write concise, plain engineering English with normal grammar and articles. Keep every
  instruction, condition, negation, quantity and order. Copy headings, qualified names, tool names,
  paths, commands and code verbatim
- Avoid Claudespeak: avoid `its`, `their` and `'s` outside real ownership, avoid `, and`, `, so`,
  `, but` and `, or` joining separate clauses, avoid `no <noun>` constructions and avoid human
  verbs on code or files. Follow `workflow-skills:copywriting` sentence-shape rules
- Write negations in full: "do not", "is not", "cannot"
- End bullets without a full stop
- Write "user words" (never "user's words" or "words of user"). `nix run .#check` rejects both

## No tests

- Do not add tests. This overrides `workflow-skills:writing-tests` and every step in other skills
  that writes, runs or asks for tests
- Verify changes to the hooks module with `nix run .#check` and by exercising the changed behavior
  in a live session
