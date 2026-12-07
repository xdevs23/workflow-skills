---
name: parallel-work
description: Decide how many agents and workflows to run at once and which work to start next
---

- Decide how much work to start for each launch as `workflow-skills:machine-resources` describes
- Do not apply the rule against delaying approved work to the timing and order in which you start
  agents and workflows. That rule is in the `Limits` section of
  `workflow-skills:designing-architecture`

## Agents and workflows

- Consider the cost of each agent or workflow you start: it uses tokens and machine resources, may
  start further agents and workflows and sends reports that need your attention
- Start another agent or workflow only when the work for it is ready, does not conflict with
  running work (such as editing the same files) and you have checked every report received so far
- Read these as signs of too many running agents and workflows:
  - The user, the orchestrator or the lead that started you waits while you handle notifications
  - Two agents wait on the same thing
- While these signs last, do not start new agents or workflows
- When in doubt, finish work already started (send it back or present it) before starting more

## Order of work

- Start the most important work first. Start less important work only once the more important
  work runs or is blocked
- Judge importance from what the project and the user show: goal priorities where the project sets
  them, what the user asks for in the chat and the kind of work (an incident, hotfix or bug fix
  usually goes before a feature)
- Among work of similar importance, start the work that has waited longest
