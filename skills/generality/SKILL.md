---
name: generality
description: Review a change for specific cases leaking into general code, rules or documents
---

Review the change for smearing only.

- Report generic, base or utility units that type-check, downcast, branch on or special-case a
  concrete type (such as `isinstance`, `instanceof` or tag switches in generic code)
- Report general code referencing a specific case by value: module, provider, route, screen,
  config key, feature, customer, tenant or domain term (such as `if (route === '/invoices')` in a
  shared list component)
- Report as `CRITICAL` any module defining a closed set belonging to another concept in any form
  (such as `ROLES = ("user", "editor", "admin")` in a pricing module), even if the module uses that
  concept. Point to the concept module as the sole definition per `workflow-skills:writing-code`
- Report general rules, skills or docs referencing a single language, tool or product when that
  detail belongs in a dedicated file or section
- Report specific domain objects passed through layers meant to be type-agnostic
- Report generic parameters used with only one concrete type while code implicitly relies on fields
  or methods of that type
- Report knowledge of one concrete case spread across general units instead of behind an abstraction
- Ignore units built to wire specific cases (registry entries, adapters, composition roots, config
  files, routing tables, tests). Report general units that depend on them instead
- Identify both the smeared case and the general unit in every finding
- Specify where the knowledge belongs instead: polymorphism, a method on the type, a registry
  entry, an interface or a dedicated module, file or section
