---
name: writing-python
description: Write or change Python code
---

- Use Python idioms: comprehensions, context managers, dataclasses, generators and the walrus
  operator
- Model closed sets of domain values as `enum.Enum`. Never use string `Literal` or a `str` mixin
  (`enum.StrEnum`, `class Outcome(str, Enum)`) whose members compare equal to plain strings
- Parse incoming text into a closed set with `Outcome(text)` at arrival. Treat `ValueError` for
  unmatched text as unknown
- Define typed request and response models as dataclasses or models using the validation library
  already in the project
- Treat `dict` or `Mapping` without type arguments (`list[dict]`) or with `Any` or `object` values
  as untyped. Any alias (`type`, `TypeAlias` or assignment) for one is also untyped
- Never write `value or {}`, `value or []` or similar fallbacks for caller-supplied values
- Keep all imports at the top of the file

## Rules in other skills

- Follow `workflow-skills:writing-code` for rules that apply to every language
