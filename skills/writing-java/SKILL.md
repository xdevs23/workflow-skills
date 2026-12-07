---
name: writing-java
description: Write or change Java code
---

- Never use `@SuppressWarnings("deprecation")` or `@SuppressWarnings("all")` (strictly forbidden
  except under an explicit user bypass per `workflow-skills:writing-code`)
- Never hide a deprecated call behind `@Deprecated` or reflection
- Apply the warning and warnings-as-errors rules in `workflow-skills:writing-code` to every Java
  suppression form (such as `@SuppressWarnings`, `//noinspection`, `-Xlint:-deprecation`,
  `-Xlint:none`, `-nowarn` and removing `-Werror` from compiler arguments)

## Rules in other skills

- Follow `workflow-skills:writing-code` for rules that apply to every language
