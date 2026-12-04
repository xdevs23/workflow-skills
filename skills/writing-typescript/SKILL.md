---
name: writing-typescript
description: Write or change TypeScript code
---

- Use TypeScript idioms: discriminated unions, `as const` assertions and template literal types
- Model closed sets of domain values as string enums (`enum Outcome { Run = 'run', Refused = 'refused' }`)
  so the type checker rejects bare `'refused'` where `Outcome` is expected
- In codebases restricted to erasable syntax (`erasableSyntaxOnly` or Node type stripping), use a
  const-asserted object with the same members and reference members everywhere, since bare strings
  are not rejected there
- Type discriminated-union tags over closed sets using enum members (`kind: Outcome.Run`)
- Keep closed-set behavior in a `Record<Outcome, …>` beside the enum so missing values fail to
  compile
- Parse incoming text into a closed set by checking against `Object.values(Outcome)`
- Never write `any`, type assertions other than `as const` or non-null assertions (`!`). Narrow
  values with type guards (`instanceof`) or the project validation schema
- Restrict `unknown` to system boundaries where external data enters, converting it there into a
  typed model. Never allow `unknown` in other parameters, fields or return types (`Promise<unknown>`)
- Identify library errors with `instanceof` against the library error class
- Catch only errors you know by name, convert each into a typed error return and rethrow every
  other error. Never return `undefined` or a default on failure. Logging (`console.error`) does not
  count as handling
- Return `undefined` only for an absent value. For functions with multiple failure causes (missing
  response, unexpected status, unreadable body), return a discriminated union identifying each
  cause
- Enable `strict`, `noUncheckedIndexedAccess` and `exactOptionalPropertyTypes` in `tsconfig.json`.
  Enable typescript-eslint `no-explicit-any`, all `no-unsafe-*` rules, `consistent-type-assertions`
  with `assertionStyle: 'never'` and `no-non-null-assertion`, with warnings failing checks

## Rules in other skills

- Follow `workflow-skills:writing-code` for rules that apply to every language
