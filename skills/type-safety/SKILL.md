---
name: type-safety
description: Review a change for strict typing
---

Review the change for type safety only.

- Follow every rule in letter and spirit. Achieving a forbidden outcome via an indirect route
  (casts hidden in helpers, widened types, redefined terms) breaks the rule just like the direct
  form. If a rule blocks the task, report that explicitly
- Leave unrelated concerns to other reviewers
- Report type-system escapes (`any`, `unknown`, `as`, unchecked casts, `@ts-ignore`,
  `# type: ignore`, unsafe downcasts) along with what each one can break
- Report stringly-typed data: strings or integers encoding meaning that belongs in an enum, sum
  type or branded type
- Report hardcoded domain values: closed-set values written as text outside the set definition (in
  returns, arguments, keys, comparisons or string-union types) per `workflow-skills:writing-code`.
  Specify the tighter type from the language skill. Ignore text strings defined in one place
- Report code deriving meaning from closed-set position in a list or declaration (such as
  `ROLES[-1]`, index/ordinal comparisons, tier slices or list-order sorting). Specify the language
  enum type and explicit rank or comparison per `workflow-skills:writing-code`
- Report nullable or optional values passed to code that assumes presence
- Report types that allow domain-illegal states. Usually fix by making invalid states
  unconstructable
- Report stored records built or read as dictionaries or by key lookup instead of a typed model
  converted at the store boundary
- Report external requests, responses or request parts (filters, sort orders, paging) built or read
  as dictionaries outside the adapter conversion instead of typed models
- Report external request models or fixed values (such as standard sort orders) defined in callers
  instead of a shared module for that system
- Report request functions taking one untyped body or merging untyped maps instead of typed
  parameters per request part
- Report parameters, return types or fields annotated with untyped containers (such as `list[dict]`
  or bare `dict`). Specify the typed item model
- Report type aliases that disguise untyped structures as typed (such as an alias for
  `Mapping[str, object]` or `dict[str, Any]`)
- Report caller-supplied values falling back silently to empty or default values (such as
  `body or {}`) instead of required parameters
- Report sentence fragments defined, returned or passed as values (such as `"for item 42"`) to glue
  into messages instead of passing operation facts
- Report validation at the wrong boundary: untrusted input typed as already validated
- State the tighter type that makes the bug unrepresentable in every finding
