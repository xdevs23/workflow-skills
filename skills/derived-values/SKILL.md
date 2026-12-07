---
name: derived-values
description: Review a change for values fixed in advance instead of derived from the running system
---

Review the change for hardcoded values only.

- Report literals and constants whose right value depends on hardware, load, data or environment:
  pool, cache, buffer, thread and queue sizes, intervals, thresholds, timeouts and memory limits
- Report literals for values that the language, standard library or a dependency defines (such as
  an integer maximum or milliseconds per second)
- Report environment variables, configuration keys and parameters that only move a tunable to the
  caller
- Report values taken at build time that must be right on a machine the build did not target (such
  as `PATH_MAX` from headers on the build machine)
- Report constants copied from a measurement on one machine
- Report fixed safety margins and reserves of memory or other capacity
- Report technical values (sizes, limits, intervals) presented as product choices
- Accept product choices, universal facts that the program cannot read from any source and external
  limits accepted per `workflow-skills:working-with-outside-systems`. `workflow-skills:writing-code`
  defines all three
- State in every finding where the value comes from instead: the running system, the language or a
  library, a probe or a system refusal
