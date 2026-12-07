---
name: writing-rust
description: Write or change Rust code
---

- Use Rust idioms: iterators, pattern matching, `Result` and `Option` combinators and trait
  implementations
- Define capabilities as traits in a platform-neutral definitions crate
- Give each implementation crate a `register` function. Let a build script generate the calls to
  every `register` function from the Cargo dependencies of the composing crate
- Give each layer a type-keyed store for the implementations in that layer and fetch them by trait
- Implement late initialization as a set-once container where readers wait until the producer sets a
  value, split into consumer and producer handles (`Deferred` and `DeferredHandle`)
- Pass data between subsystems over rendezvous channels instead of shared mutable state
- Let actors reply through a completable future carried in the message
- Give each trait one required method doing the core work (such as handing out a writer) and build
  convenience methods as default methods on top
- Pass locked resources into a closure so the lock releases on return. Keep the closure short:
  never acquire another lock or call back into the same resource inside it
- Give any type stored in a `static` (such as a singleton machine device) a `const fn` empty
  constructor filled after startup via a late-initialization container. Pass all other
  collaborators in
- Restore state that must reset on exit inside a `Drop` implementation
- Use `#[cfg_attr(..., path = ...)]` at module declaration only to select implementations that
  cannot build for the target (such as Wayland code on AOSP). Select hardware variants at runtime
- Keep platform modules private
- Construct platform types through crate free functions returning `impl Trait` so adding a platform
  edits only that crate
- Export a single type alias (such as `pub type ArchSerial = arch::Serial;`) only where callers
  must name the concrete type (such as `static` or associated functions)
- Declare platform-specific dependencies only under `[target.'cfg(...)'.dependencies]` matching the
  platform module cfg (such as `target_arch`). For Cargo-feature modules, make the dependency
  optional and enable it from that feature
- Represent hardware ports or registers as zero-sized types with direction-split traits so a
  write-only register exposes only writes
- Keep reactivity fine-grained: signals record which code reads them and rerun only that code on
  change
- Bring external changes into a reactive system through an externally set signal
- At foreign-function boundaries:
  - Catch panics before they cross the boundary
  - Return errors as data
  - Provide a matching free function for every returned allocation
- Deny clippy `all`, `pedantic`, `undocumented_unsafe_blocks` and `unsafe_op_in_unsafe_fn` in
  workspace lints, with warnings failing checks
- Enable `unused_results` and clippy `let_underscore_must_use`, `unwrap_used` and `expect_used` in
  workspace lints so unused values, underscore discards and panicking unwraps fail checks
- Never discard values with `let _ =` or underscore-prefixed bindings (`let _queue_full =`). Handle
  every value and error: propagate with `?`, wrap with `map_err`, log or count failures, assert in
  tests or return unit when callers need nothing
- Never handle errors with `.unwrap()` or `.expect()`. Design crate error types so `?` and
  `map_err` propagate and wrap errors cleanly
- Inherit workspace lints in every member crate with `[lints] workspace = true`
- Add `#![forbid(unsafe_code)]` at the root of every crate that does not need unsafe code
- Write `unsafe` only when unavoidable (impossible safely, or safe code costs too much time or
  memory to justify skipping a tiny `unsafe` block)
- Keep every `unsafe` block minimal (ideally a few lines) and verify it rigorously
- Never write `#[allow]` or `#[expect]` for `unsafe_code`
- Place a `// SAFETY:` comment directly above every `unsafe` block and `unsafe impl` explaining why
  it is unavoidable, how that was verified (safe form tried or cost measured) and why every safety
  precondition holds
- Add a `# Safety` doc section to every `unsafe fn` and `unsafe trait` specifying what callers or
  implementers must guarantee
- Declare every external dependency once in `[workspace.dependencies]` with an exact `=` version
  (`spin = "=0.9.8"`) and every workspace crate as a `path` entry
- Set version and edition once in `[workspace.package]` and inherit them and dependencies in member
  crates with `.workspace = true`
- Enable test-only features of dependencies only in `[dev-dependencies]` so they never compile into
  consumers
- Write `cfg(test)` only on `#[cfg(test)] mod` declarations. Never write `cfg(test)`,
  `cfg_attr(test, ...)` or `cfg!(test)` elsewhere in non-test code
- Never add Cargo features for tests to a non-test crate
- Mark crates of test support code as test crates in `[package.metadata]` and list them only in
  `[dev-dependencies]`
- Build the reachability check required by `workflow-skills:writing-tests` as a rustc driver that
  reads MIR. The check then counts trait calls and calls through `dyn`
- Model closed sets of domain values as `enum`
- Give every fallible crate an error `enum` whose variants identify failing operations and wrap the
  underlying cause, implementing `std::error::Error` with that cause as `source()`
- Implement `From` for a dependency error only when it has one unambiguous meaning in the crate.
  Otherwise wrap with `map_err` into the specific operation variant
- Never store or return errors as `String` or `Box<dyn Error>`, or flatten them into `String`
  inside error variants via `.to_string()` or `format!()`. Convert errors to text only when
  displaying, logging or formatting strings
- Parse incoming text into a closed set with `FromStr` at arrival, treating parse errors as unknown
  so the remaining input stays usable

## Rules in other skills

- Follow `workflow-skills:writing-code` for rules that apply to every language
