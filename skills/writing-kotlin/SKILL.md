---
name: writing-kotlin
description: Write or change Kotlin code
---

- Use Kotlin idioms: scope functions, collection operators, coroutines, channels, flows, extension
  functions, sealed classes with exhaustive `when`, delegated properties, reified type parameters,
  infix and inline functions and DSLs with `@DslMarker` scopes
- Keep data typed until rendered. Convert data to text only inside the smallest rendering functions
  that draw a single element
- Turn every constraint that can be a type into a type
- Keep runtime checks at system boundaries
- Put general extension functions under the package path of the extended type, such as
  `extensions/androidx/compose/ui/graphics/Color.kt`
- Make call sites read like the domain using operators, infix functions, extension properties and
  DSL builders
- Let each component declare what it consumes, what it produces and how it converts one into the
  other
- Let each component build one part of a composed result from input context alone. Only the
  compositor sees every part
- Ensure adding another entry of a kind (variant or handler) takes the same number of lines whether
  it is the third entry or the fiftieth
- Represent domain quantities as value types with operators and constructor extensions (`120.dp`,
  `width + padding * 2`)
- Never pass raw numbers across an API boundary
- Model closed sets of domain values as enums with a property for the serialized form. Never use
  string constants or `when` over raw strings
- Parse incoming text into a closed set at arrival through one lookup by serialized form
- Make records immutable data classes constructed with named arguments and updated with `copy()`
- Validate invariants in `init` with `require` so invalid instances cannot exist
- Model finite state sets as sealed classes, exposed as `StateFlow` when observed. Derive helper
  properties from the current state value
- Type errors as `@Serializable` enums. Decode API errors into structured records
- Convert errors into the shared application error type with an extension function instead of
  scattered catch blocks
- Split capabilities into small interfaces so components implement only what they support and
  consumers request the exact capability needed
- Let implementations declare what they handle via annotations or properties, and match data via a
  registry instead of `when` dispatch
- Pass capabilities as context parameters so calls missing a required capability fail to compile
- Split operations into data, context and code: uniform data structure and one code path across all
  variants
- Give domain entities readable methods as extension functions that require the needed capability
  in context
- Introduce each capability once at the outermost call needing it (such as
  `invoice.country.context { }`), nesting further context blocks inside for additional capabilities
- Introduce context via an extension function on the variant-selecting data value that looks up the
  registry implementation and places both into block context
- Give data access three layers: a suspend-function interface, a swappable implementation and
  serializable models
- Never let business code call a client library directly. Provide a mock implementation for every
  interface
- Decode every database or RPC result into a typed data class
- Type RPC parameters as `@Serializable` classes, never `buildJsonObject`
- Give builders receiver lambdas (`T.() -> Unit`) under `@DslMarker`
- Use unary `+` for accumulating builders
- Write scoped state as one block that saves the old value, applies the new value, runs the block
  and restores the old value
- Let the companion object represent the identity value of a type so chains start from it
  (`Matrix4.translated(position)` equals the identity matrix translated by `position`)
- Give single-action classes `operator fun invoke()` so callers invoke them like functions
- Give view classes a constructor accepting an initializer lambda with the view as receiver
  (`class Button(init: Button.() -> Unit)`)
- Give container views `operator fun invoke` for child blocks, keeping layout config separate from
  children
- Draw custom views in `paint(canvas)` with the canvas as receiver using typed primitives in domain
  units
- Resolve settings from explicit values first, then named default bundles in declared order through
  a typed chain
- Build generated output from typed combinators (`.spaced`, `.prefixed("| ")`), never string
  interpolation inside generators
- Express invariants as property delegates: write-once properties (throwing on second write or read
  before write), lazy initialization, animated values and values preserved across frames with
  `remember` inside render loops
- Write layer conversions as extension functions with exhaustive `when` (`TextAlign.toTreeTextAlign()`)
- Mark implementations `internal` and items needed by inline functions `@PublishedApi internal`
- Prefer default arguments and secondary constructors over overload sets
- Log through a reified extension function behind an inline debug check so release builds strip
  debug logs, tagging each line with the receiver class name at the call site
- Pass data between screens as one typed, serialized object
- Run work needing an open resource inside a block that opens and closes it (`database.transaction { }`)
- Give single-row tables a generic single-entry DAO with a default value, `get` and `save`
- Skip one element inside an inline lambda like `forEach` with `return@forEach`, or use a `for`
  loop. Bare `return` exits the enclosing function; since Kotlin 2.2, bare `break` or `continue`
  acts on the enclosing loop
- Never delegate to a property on a replaceable object (`by obj::prop` binds the object once at
  initialization)
- Override `hashCode` to match whenever a type overrides `equals`, ensuring neither throws
- Never use `@Suppress("DEPRECATION")` or `@file:Suppress("DEPRECATION")` (strictly forbidden
  except under an explicit user bypass per `workflow-skills:writing-code`)
- Never hide a deprecated call behind `@Deprecated`, reflection or a Java wrapper
- Apply the warning and warnings-as-errors rules in `workflow-skills:writing-code` to every Kotlin
  suppression form (such as `@Suppress`, `@file:Suppress`, `//noinspection`,
  `suppressWarnings = true`, `allWarningsAsErrors = false` and `-nowarn`)

## Rules in other skills

- Follow `workflow-skills:writing-code` for rules that apply to every language
