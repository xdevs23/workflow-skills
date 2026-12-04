---
name: writing-go
description: Write or change Go code
---

- Assert interface conformance at compile time: `var _ Message = (*Request)(nil)`
- Wrap every error with the attempted operation:
  `fmt.Errorf("could not store the session: %w", err)`
- Run storage operations inside a single transaction closure: `db.Update(func(tx) error { … })`
- Release each resource in the function that acquires it with `defer` directly after checking the
  acquisition error: `defer resp.Body.Close()` or `defer c.Close()` for any `io.Closer`
- Use `recover` only at boundaries (request handlers, top of a goroutine, foreign interfaces),
  never as a library error-return mechanism
- Ensure any deferred handler calling `recover` cannot panic itself
- Put codecs behind small interfaces (`Encoder`, `Decoder`)
- Give each handler method dedicated typed request and response structs
- Use a pointer receiver on any method that mutates the receiver
- Use generics and interfaces instead of switching on type names
- Model closed sets of domain values as a struct with one unexported field and package-level
  values (`type Outcome struct{ name string }`, `var OutcomeRun = Outcome{"run"}`) so outside code
  cannot construct arbitrary values or pass bare strings
- Parse text into a closed set with one parse function that returns an error for unmatched text
- Serialize closed-set values through a `MarshalText` method

## Rules in other skills

- Follow `workflow-skills:writing-code` for rules that apply to every language
