---
name: designing-architecture
description: Design the structure of a change or system: modules, layers, interfaces, data ownership and scope
---

## The hollow lattice

- Design architecture as a hollow lattice where new modules plug in without editing core. Core code
  containing details of plugged-in modules is defective
- Add new kinds of components (message types, providers, modules) by registering them in a
  registry, never by editing a shared switch or enum
- Dispatch data to handlers using an explicit identifier declared in the data (such as a type
  field), never by matching names or probing keys out of payloads
- Let data flow express intent. Before adding an imperative step ("ensure first", "start turn"),
  check whether the data flow already produces that outcome or would after a small adjustment
- Never name a concrete case in shared code. Keep module types, provider shapes and domain terms
  out of generic code
- Design and name each platform concept independently of the first consumer. Plug consumers in as
  subsystems under that concept
- Unify parallel mechanisms into one simpler general primitive when they differ only in input
  source, cadence or scope
- Prefer one general rule on the shared model over a separate per-feature rule table
- Express narrow cases as values of one general type with an unrestricted default (such as an empty
  filter or an omitted limit) instead of separate modes, redundant mode enum variants or paired
  controls (such as a toggle beside a filter)
- Never pass data across a layer boundary unchanged. Convert incoming data into typed fields
  defined by the receiving layer without leaking details from the other layer. Convert back on
  return
- Map every field from the other layer or drop unused fields explicitly
- Send metadata describing the representation (such as format, encoding or units) explicitly across
  process or network boundaries instead of assuming an implicit default
- Inject collaborators instead of fetching them from a global registry
- Give each value source and dependency builder one dedicated unit so changing a source edits only
  that unit and the composition root
- Put only members shared by every implementation into a base interface
- Connect two subsystems that must talk through one named bridge so neither knows internal details
  of the other
- Keep contracts small: one or two required members, with the rest optional or derived
- Hide substantial behavior behind a small interface so callers complete one operation in one call
  without options exposing internal steps
- Do not confuse a deep call chain with a deep module. Call chains scatter one operation across
  layers while a deep module hides it behind one interface
- Discover interfaces from the inside out based on what implementing code actually needs, one piece
  at a time
- Refactor a wrong foundation and delete machinery compensating for it
- Preserve useful abstractions
- Choose structures that make intent obvious
- Separate input adapters, output adapters, core logic and UI from renderers into distinct modules
  and layers

## Modules that plug in

- Give each project one registration mechanism and register every module through it
- Generate the registry at build time from declarative files (such as package manifests). Never
  write code that lists implementations
- Where the build system does not discover modules, build a generator for the registry once
  instead of adding a hand-written registration line
- Make deleting the line for an implementation in the declarative file the only edit needed to
  remove that implementation. The build must still pass after that deletion
- Give each layer a small registry for the few modules in that layer and let the layer pass work to
  them. Never put every module of the project into one registry
- Compile every implementation in. Let each implementation check at runtime whether it can run on
  the machine (such as by PCI vendor ID, CPU feature, loaded kernel module or supported syscall)
  and let the layer use the implementations that can run
- Leave the selection mechanism (such as ranks or probes) to the project
- Group implementations by family: one package per family (such as one crate for RDNA and one for
  GCN) with one module per generation or chip inside
- Never let sibling implementations reference each other
- Choose the layers and the order in which they stack for each project from what the project does
- Add a check that fails the build only for a rule that a small tool can verify without judgment,
  such as:
  - a core package depending on an implementation package, directly or through other packages;
  - an implementation package without a registration;
  - a package below the top of the stack depending on an implementation package
- Leave every rule that needs judgment to review with the review lens for that rule
- Build checks, test harnesses and dependencies for checks only as a separate unit of work that the
  user approved. Propose that unit to the user for a project that lacks a check

## Separation and ownership

- Keep data, logic and presentation in separate layers
- Place each part of a new feature in the existing project layer for that kind (models in models,
  queries in services, handlers in routes). A feature folder bundling multiple layers is not a
  layer, even with separate files inside
- Give each component one job and place each check in the component responsible for what it checks
- Partition modules by owned knowledge, never by execution order (load, validate, transform, save).
  Code running at different times belongs together when it protects the same decisions
- Boundaries (endpoints, command handlers) only forward caller inputs to business logic
- Shells and adapters only package the application
- Write business-logic decisions as pure functions without side effects. Let the state-owning
  entity apply the result only if the read data is unchanged (transaction or version check),
  keeping I/O at the edges
- Let each entity own state and lifecycle. Avoid god objects, bags of loose state and global
  mutable state behind locks
- Enforce containment at an enclosing boundary without implicitly altering a resource created by an
  inner component; leave internal format, scale or layout to the component that creates it
- Prefer asking another entity through a contract over reading stored state directly
- Keep task-shared state inside one task and communicate with it via messages
- Never let a shared component (web server, database, message bus) wait for or depend on consumer
  service setup

## Truth, state and decisions

- Make each decision in one place, record it once and let all other code read that record. Delete
  duplicate checks that re-derive the same decision
- Define once any value on which two programs or languages must agree
- Keep truth in durable state (such as a database). Events only signal change with IDs and flags,
  never payload content; receivers fetch current data by ID and recover from crashes from stored
  data
- Act in handlers on the source identified in the event, never on an ambient "current" instance
- Derive state instead of storing it beside source data. This overrides preferring contracts: read
  stored state of another entity directly before duplicating derived data
- Never treat a cache, shortcut or optimization as truth. Everything must still work without it,
  only slower
- Make derived forms (consumer projections, display formats) rebuildable from source data and never
  read them back as source data
- Design durable identity and links so display keys, order and hierarchy derive on read, avoiding
  stored counters, renumbering and collisions (for example, derive `#21` from row ID and `#10.3`
  from parent ID plus sibling order so un-nesting clears the parent link cleanly)
- Make optimizations, caches and jitter buffers pluggable so each can be disabled and tested
  without
- Compute expensive derived values (layout, text measurements) once per input change via events,
  observers or subscriptions
- Keep state deterministic and reloadable. Correctness must never depend on ephemeral client state
- Let mutations return only success or failure
- Trigger side effects from data-change notifications instead of running them inside mutations
- Use subscriptions (WebSockets, long polling, event streams) wherever supported
- Prefer reactive, event-driven and data-driven designs over imperative chains where each step
  invokes the next
- Make work demand-driven with backpressure: fetch, read or compute only when the next stage can
  accept it
- Add a queue, buffer or cache only when the design explicitly justifies the purpose
- Design data structures first and trace every main read and write through them. If a trace needs a
  map or index, build it into the structure from the start (caches remain pluggable optimizations)
- Make work idempotent at the stated granularity, verified against durable state
- Derive external correlation IDs from durable positions (stored row ID or log offset)
- Persist the target record before executing an action so crash recovery can replay from it
- Never compute first and insert later. Never predict future IDs

## No hacks

- Fix hazards structurally, never with hacks, band-aids, workarounds, defensive checks or
  compensating transforms; rely on existing structural guarantees (such as type rules) instead of
  re-checking them at runtime
- Redesign any shape that keeps accumulating protective checks
- Fix issues (from review or otherwise) by deleting, rewriting or refactoring instead of bolting on
  conditionals or catch blocks
- Instead of adding another `if`, `try`/`catch`, `switch`, error message or edge-case handler,
  rework the architecture, rewrite the code or delete the problematic lines when that achieves the
  same result
- Less code means fewer lines, not lower quality: files should shrink while improving

## Limits

- Never invent limits, quotas, throttling or quality degradation yourself. Machine resources and
  operating system or external refusals are the only limits unless user words ask for a product
  limit
- Treat machine, environment and setup as fixed. Never suggest upgrading memory, disks, mounts or
  hardware to fit code
- Make code fit when it hits machine limits: profile time and memory, reorder and parallelize work,
  size memory adaptively and derive tunables at runtime
- Detect memory and other capacity at runtime whenever code sizes pools, buffers, threads or
  working sets
- Watch memory usage and pressure continuously in workloads that maintain caches or growing working
  sets
- Evict caches, shrink working sets, make consumers wait or move data to slower storage under
  pressure in those workloads so the program does not run out of memory
- Derive any safety margin from observed usage and growth rate, never from a fixed reserve
- Never serialize, queue or delay approved independent work behind unrelated work, locks, time of
  day or self-imposed core caps
- Never add fixed or configurable caps or bottlenecks below hardware capacity (single-file choke
  points, scans growing with total count, fixed-size tables)

## Settled work and invariants

- Never roll back a settled migration, revive a retired pattern or reopen settled approved work
- Never force a requirement that conflicts with the architecture. Explain why and refactor until it
  fits cleanly
- Never relax an invariant for a single change

## Scope and size

- Build only what the task requires. Delete unused, unasked or overbuilt code, files, assets and
  docs
- Match deliverables to human reviewers: kits, reports and file sets should contain only what a
  person can realistically inspect and choose from
- Pick the cleanest small solution (a one-line filter beats an unnecessary subsystem)
- Never add speculative abstractions (hooks, generics or configuration options built for
  hypothetical callers)
- Ship changes across every affected layer in the same pass
- Leave undefined parts as empty stubs until defined
- Never ship stubs, placeholder text, skeleton pages or dead links in a finished unit
- Never add code or requirements to the current change for future planned items beyond choosing a
  simpler general primitive that already shrinks it

## A rejected draft

- When the user rejects the overall shape of a draft (beyond labels or colors), stop editing that
  draft
- Draw the next draft directly from verbatim user words plus every rejection and approval so far
- Quote each prior rejection beside the choice made for it on the new draft
- If a choice goes against an earlier rejection, note the rejection and why it no longer applies
- Do not add a new mechanism when an existing call in the codebase already does the job

## Decisions

- Prototyping a design in scratch space (such as a throwaway worktree) is fine. Never merge scratch
  work
- Record every architectural decision with verifiable acceptance criteria in the commit message or
  pull request

## Rules in other skills

- Follow `workflow-skills:implement` for taking a change from user words to user review
