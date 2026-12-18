---
name: domain-isolation
description: Review a change for leaks between domain core and infrastructure
---

Review the change for domain leakage only: code crossing the boundary between the domain core and
surrounding infrastructure (HTTP, databases, queues, UI, third-party SDKs).

- Report domain logic that depends on delivery details: business rules referencing HTTP status codes,
  ORM entities, request or response shapes or SQL
- Report infrastructure vocabulary inside core: DTOs, database rows or wire formats used as domain
  models, or persistence annotations on domain types
- Report reverse leaks: infrastructure encoding domain business rules, such as validation or policy
  inside a controller, repository or serializer
- Report data-store queries run outside the component that owns the store (such as in a mapping,
  provider, worker, route or feature-local class, even when that class is the only caller). State
  where the project runs queries and report any store handle passed out to such code
- Report third-party or framework types crossing into core instead of being adapted at the edge
- State in every finding which direction leaks across which boundary
