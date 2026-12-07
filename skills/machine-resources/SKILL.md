---
name: machine-resources
description: Decide how much work to run at once on a machine: builds, tests, agents and workflows
---

- Before starting heavy work, read the current memory use and memory pressure on the machine with
  the tools available on it
- Decide from that reading how much work to start for this launch only
- Never turn one reading into a standing rule or threshold (such as one build at a time, or
  starting work only above a fixed amount of free memory)
- Handle work that runs out of memory as `workflow-skills:debugging` describes
