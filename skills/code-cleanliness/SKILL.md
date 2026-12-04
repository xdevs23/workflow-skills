---
name: code-cleanliness
description: Review code cleanliness, readability and hygiene
---

Review the change for code cleanliness only: readability and hygiene.

- Report names that fail the naming test: with docstrings hidden, the name plus one call site does
  not show what the value contains or what the code does. Report in particular:
  - generic noun types (such as `Entry` or `Item`) when the module has a more specific domain term;
  - metaphors, such as `Weather` for a supplier catalogue state (`CatalogueStatus`);
  - contradictory names, such as `ShopData` for a type containing services and registries
    (`ShopServices`);
  - functions named after a noun or role instead of an action, such as `owners` for a function that
    finds carts referencing a product (`findCartsReferencingProduct`);
  - names that do not describe the item naturally from the outside
- Report a flag-controlled library call (such as a serializer with several flags) written inline at
  the call site instead of a named function or method in the module that defines the type
- Report false, stale or code-restating comments, plus commented-out code
- Report magic numbers or strings that need a name on added or edited lines. Structure keys do not
  count
- Report every tunable (as defined in `workflow-skills:writing-code`) hardcoded or passed by a
  caller, even as a named constant or parameter. State what it should derive from at runtime and
  how it should adapt
- Report UI text that explains how to use the product (as defined in `workflow-skills:ux-design`).
  Identify what must change in the interface so the text can be removed
- Report inconsistent style within a file or module and noisy or accidental debug logging
- Report orphaned `TODO` and `FIXME` comments, dead imports and unused variables
- Report formatting that obscures intent, such as giant expressions or misleading indentation
- Report every added or edited comment outside the exceptions in `workflow-skills:writing-code`
- Recommend one or more fixes for every reported comment:
  - delete the comment;
  - rewrite the code to be clear without a comment;
  - delete the code described by the comment;
  - flag the comment content or described code as a rule violation
- Report the underlying architectural rule violation behind any comment explaining disallowed code.
  Cite the broken rule if it exists in the tree
- Propose a passing replacement name for every reported name and note when renaming is cheap
