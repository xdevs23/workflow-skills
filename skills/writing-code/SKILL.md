---
name: writing-code
description: Write or change code in any language, including types, comments, names and strings
---

- Follow the skill for each language you edit, such as `workflow-skills:writing-rust`

## Code style

- Write code that matches the naming and idioms of the surrounding code
- Improve code below a high standard when you change it. Do not rewrite existing code outside your change
- Make what the code does visible at a glance. Use annotations, decorators, delegates, operator
  overloads, data classes and abstractions where they make it easier to read
- Use the idioms of each language listed in the skill for that language
- Express structures that follow a specification or hierarchy as a typed DSL so invalid structures
  fail to build
- Do not write comments. Make unclear code clearer instead. Only exceptions:
  - an unavoidable comment, such as a link to a source of fact or why an external limit was accepted;
  - a safety comment, such as `// SAFETY:` in Rust;
  - an SPDX line or other legal notice
- Leave comments written by another contributor untouched on lines you do not edit, except comments
  that silence a check or warning
- Name things with plain words for what they do
- Start functions that perform an action with a verb for that action, such as
  `findCartsReferencingProduct` or `convertToRgb`
- Do not invent metaphors for names. Do not use grab-bag names like `util`, `misc` or `helper`
- Test each name as you write it by reading only the name and one line using it. Rename it if you
  cannot tell what the value contains or what the code does
- Name each type, value or function by what it is in this domain, specific enough to fit only this
  code. Rename generic words that fit many things or do not indicate what the item records, computes
  or contains
- Test every new name on a stranger by reading it alone, without project context. Rename it if a
  stranger cannot tell what the name refers to
- Name a reason type by the subject and what the subject cannot do. Name each variant by the fact it
  represents
- Wrap any library call whose flags control the output shape (such as a serializer with several
  flags) once in a function or method named for that result, inside the module that defines the type.
  Call that function everywhere that result is needed, even with one caller
- Treat files past about 500 lines as candidates for splitting
- Make implementation types internal or private. Expose only what consumers call
- Make imports of module internals from outside fail the build through the visibility rules of the
  language (tests inside the module are allowed). Where the language cannot hide internals, propose an
  import-boundary check as a separate unit of work, as `workflow-skills:designing-architecture`
  describes for checks
- Name arguments in calls that pass several values of the same type
- Document the caller contract on unsafe and foreign-interface functions
- Make code pass the formatter and linter configuration of the target tree or upstream project,
  with warnings treated as errors
- Never silence a lint check through suppression comments, annotations, excluded paths, baselines
  or lowered settings
- Do not ignore any warning (compiler, linter, type-checker, deprecation, runtime, test or build)
  by leaving it in output or suppress it through mechanisms such as annotations, attributes,
  pragmas, comments that disable checks, flags, baselines, raised warning limits, environment
  variables, runtime filters, raised log levels, output filtering, excluded paths or lowered
  settings
- Do not bypass warnings-as-errors (by removing, weakening or overriding `-Werror` or equivalent
  settings)
- Suppress a warning or bypass warnings-as-errors only when verbatim user words for the current
  change explicitly authorize that exact suppression or bypass (including verbatim user words
  quoted in a brief), never from a paraphrase, an authorization for another change, existing code
  or an autonomy grant
- Investigate and try to fix the cause of every warning first (such as replacing a deprecated API
  or changing the code or build that causes the warning)
- Do not ask the user for a warning suppression or bypass as a way around the problem or treat
  asking as routine
- Ask the user to authorize a suppression or bypass only when a source fix is impossible (effort,
  change size or extra refactoring does not count as impossible). State what you tried and why the
  source fix cannot work
- Under an autonomy grant where asking is disallowed and a source fix is impossible, leave the
  warning unsuppressed and report it as an open blocker
- Remove every silenced lint check in files you edit (including pre-existing ones) and fix the
  underlying problem
- Remove every warning suppression in files you edit (including pre-existing ones) unless verbatim
  user words for the current change explicitly authorize that exact suppression. Fix the
  underlying problem
- Report pre-existing warnings emitted by untouched files outside your change and track fixes
  beyond a small patch as a separate unit per `workflow-skills:todo-md`
- Give new small files, such as configuration files, a one-line SPDX license identifier instead of
  full license boilerplate
- Do not read object fields by raw string keys (such as `doc["key"]` or `item.get("key")`) when a
  typed model is possible. Key constants are still string access
- Refactor existing untyped structures into clean typed structures when in scope
- Do not mutate caller-supplied inputs. Convert them into new values unless mutating the input is
  the stated purpose of the function
- Represent a single resource (device, connection, open file) with one non-copyable object
- Give every concurrent task a scope that awaits or cancels it
- Never read a shared flag across threads
- Run thread-bound code (such as rendering or UI) on the bound thread and assert that thread at entry
- Never let an unordered collection (map, directory listing, unsorted query) determine an outcome.
  When multiple items can match, define which wins or treat ambiguity as an error
- Never drain a queue or channel in a loop just to discard values. Process every item or use a
  single latest-value slot when only the newest matters
- Let streams own the resources they open and release them when the consumer drops
- Stream files and request or response bodies instead of buffering whole payloads
- Prefer async code wherever it fits

## Time

- Never synchronize by time. Wait on an event or readiness state instead of sleep, delay or polling
- Count progress in work units (ticks, frames, samples). Use wall time on a monotonic clock only
  when the intent is real time, such as waiting 200 ms

## Write once

- Write every piece of logic once
- Convert between units through a quantity type from the standard library or project. Do not write
  conversion ratios that such a type already defines
- Define any ratio missing from quantity types once, in the module for that quantity, shared by all
  callers
- Reuse project utilities, patterns, dependencies and code paths. Prior art in the codebase sets
  how new pieces behave
- Never add a carve-out where an existing path already covers the case
- Keep one source of truth for each list of items and derive every other list from it. If a list
  cannot be derived, propose, as a separate unit of work, a check that fails the build when the lists
  disagree
- Keep branches small and few. Replace growing conditionals with indirection, abstraction or a
  structure that makes the case impossible instead of handled
- Never write a hand-rolled parser for an established format
- Never parse structured data as text
- Keep communication structured
- Build output from typed parts instead of string interpolation. A single narrow value such as a
  file name `${date}_${id}.txt` is fine
- Read state directly from the mechanism that already reports it instead of adding a parallel flag,
  sentinel or magic string
- Represent absence explicitly (empty collection, null/optional or error), never with a
  placeholder of the same type
- Never let a caller-supplied value fall back silently to an empty or default value (such as an
  empty request body when the caller did not build one). Make the value required so missing calls fail
- Avoid procedural checks when the constraint can fall out of the design

## Changes that merge in any order

- Shape every change so parallel units can merge in any order without conflicts
- Put new code in new files and edit as few shared files as possible
- Give each concern a dedicated file and each subsystem or variation a dedicated module under the
  concept it plugs into, as `workflow-skills:designing-architecture` describes
- Let modules self-register from a dedicated file through the registration mechanism of the
  project, as `workflow-skills:designing-architecture` describes. Never add a registration line to
  shared code
- Never edit lines in a shared file that another sibling module would also edit. Put that change in
  the module file instead
- Improve shared code outside the lines of your change in a separate unit, as
  `workflow-skills:todo-md` describes for older defects. This rule takes precedence over improving
  code below a high standard

## Typed data and requests

- Type data everywhere. Never look up keys in raw JSON, dispatch on strings or send anonymous
  structures on a bus
- Make illegal states unrepresentable
- Build external requests and read external responses as typed models converted to wire form inside
  the adapter for that system. Outside that adapter, never build request bodies or parts (filters,
  sort orders, paging) as dictionary literals
- Define request models and fixed values for an external system (such as standard sort orders) once
  in a shared module for all callers of that system
- Give request-sending functions one typed parameter per request part (filter, sort order, paging).
  Never merge request parts by combining untyped maps
- Never disguise an untyped structure with a typed-looking alias, such as a type alias for a
  string-to-object map
- Judge every string by purpose. Turn strings that represent a typeable domain value into an enum
  or class. Keep strings whose purpose is text (messages or names fixed by an external format) as
  strings defined in one place

## Closed sets

- Define each closed set of domain values (decision outcomes, job states) once as an enum, using
  the form given in the language skill
- Treat sets extended by modules (message types, providers) as open and put them in a registry
- Define a closed set in the module for the concept it belongs to (such as user roles in the access
  model). Never redefine it in another module or form, including as strings, string collections or
  a separate enum, even in consumers
- Reference values through that definition in edge adapters that map external spellings and in tests
- Express ordering among values of a closed set in the definition as an explicit rank or
  comparison. Never derive order from declaration or list position (such as last entry or ordinals)
- Put the text spelling of a closed-set value only in the set definition. Reference the definition
  everywhere else, including in types that list allowed strings
- Map external spellings (wire or database) in the edge adapter, never inside the set definition
- Put behavior specific to a closed-set value with the set definition instead of branching on
  value text across callers
- Parse incoming text (JSON fields, stored values) into the closed set once at arrival. Treat
  unmatched text as unknown instead of casting or defaulting
- Convert a closed-set value back to text only when it leaves the program
- Persist values by stable identifier (stable enum name or value), never by declaration position
  and never by user-facing display text

## Reading input and conversions

- Read data-defined properties (currency, unit, locale, timezone) from the data and fail if
  missing. When only one value is allowed, validate input against it and use the validated value
- Read input resiliently. Treat malformed fields as unknown while keeping the rest usable
- Accept one form per input. Reject extra tolerance without a technical reason
- Make conversions exact or fail. Never apply implicit conversions that can lose or reinterpret a
  value (narrowing numbers, number to text, negative to unsigned)
- Make unworkable configuration fail at build or startup, never on first use. Check conflicting or
  impossible settings where they are defined
- Allocate memory as data arrives, never up front from a length claimed by the other side

## Tunables and constants

- Treat any value whose right setting depends on hardware, load, data or environment (sizes,
  counts, intervals, thresholds) as a tunable
- Make tunables dynamic. Derive them at runtime from what they depend on (such as image count
  required by a graphics surface) and adapt them to runtime observations
- Moving a tunable still counts as picking one: naming it, letting a caller pass a chosen value,
  computing it from another chosen value or relying on a framework/tool default (such as a test
  runner timeout)
- Replace timeouts with the event or state they wait for
- Write a constant only for a product choice, a universal fact that the program cannot read from any
  source (such as standard gravity in a game that simulates Earth) or an external system limit
  accepted per `workflow-skills:working-with-outside-systems`. Note the decision or definition
  beside the constant
- Count only decisions about the product itself as product choices, never technical or engineering
  choices. Product choices are values chosen for the use case (gravity in a game world, the height
  of every house in a game), colors and branding, nesting depth of product items and storage per
  billing plan
- Prefer leaving products unlimited. Never cap what users build or enter when the product works
  without the cap (such as a build height in an open world)
- Derive even a known fact from the running system when the context changes it (such as gravity
  measured by device sensors)
- Never write a value as a literal when the language, standard library or a dependency defines it
  (such as `i32::MAX` or milliseconds per second). Read calendar facts (day length, daylight saving
  time, leap seconds) from a time library
- Take a value at build time only from the exact target it runs on (such as headers of the kernel a
  module is built for) or from an external source locked to a revision that the program uses only as
  input to program logic (such as keyboard layout data). Derive at runtime every value that must be
  right on a machine the build did not target
- When a value is not available from any runtime source, find it by probing and narrowing down from
  failed attempts, or attempt the operation and return the system refusal as the error
- Read externally specified facts (such as protocol status codes) from an authoritative source
  (published spec data or generated library). If unavailable, copy the fact with a link to the spec
  section and the date checked
- Use single-machine measurements to inform experiments, never to pick constants, defaults,
  thresholds or designs. Derive values from the algorithm or data structure, measure at runtime on
  the target machine or remove the mechanism that needs them

## Results, verdicts and messages

- Never maintain a hand-curated list where judgment is needed. Make mechanical checks strict and
  give callers an explicit override
- Let checks distinguish "the value is wrong" from "could not tell" with an explicit status that
  overrides the exit code
- Use, handle or propagate every returned value, including errors and results of external calls.
  Never discard a value or bind it to a name that is never read
- If part of a return value is never needed, remove that part from the function
- Return a boolean only for yes-or-no questions. Return optional or error when a value may not
  arrive. Return an enum with a variant per cause for multi-cause outcomes
- Return each verdict together with the facts it was based on so each output surface (CLI, UI, API)
  can format a message from the exact state at decision time
- Pass raw facts (operation, acting IDs) to message-formatting code so it builds the whole
  sentence. Never define, return or pass sentence fragments (such as `"for item 42"`) to glue into
  messages

## What the change keeps and touches

- Preserve working behavior for every consumer of shared code
- Ensure code carried over from another version uses only names that exist in the target with the
  same signature and meaning
- Undo only your own edits by applying the inverse edit. Never reset, restore or stash files that
  may contain other uncommitted work
- Update documentation for any external interface (API, command, screen) in the same change as that
  interface
- Create a new document only when the project requires it or an explicit task or goal asks for it
- Never copy rule-breaking code or cite existing violations as prior art to justify writing more
- Rewrite existing code cleanly when in scope. Otherwise integrate your change cleanly and leave the
  rest alone

## Strings in code

- Address strings meant for a model directly to the model
- Keep repository paths out of strings meant for a model

## Rules in other skills

- Follow `workflow-skills:hygiene` for anything that may leave the machine
