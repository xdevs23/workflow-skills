---
name: abstraction-quality
description: Review whether abstractions in a change are justified
---

Review the change for one thing only: whether every abstraction is justified by how the code uses
it.

- Report leaky abstractions: interfaces that require callers to understand internal implementation
- Report shallow modules: large interfaces hiding little behavior (callers must make several calls
  for one operation, or options expose internal steps). Fix by moving steps behind one call
- Report premature or speculative abstractions: indirection, generics, plugin points or
  configuration knobs with a single caller and without a clear second use. Accept a single-caller
  abstraction only when user words or the approved draft require it
- Report wrappers (a class or function whose body is one fixed expression calling other parts) when
  the wrapper name is less clear than the expression inside, such as `TrackedQueue()` for
  `Counter(Listeners())`. Fix by removing the wrapper
- Report passthrough layers whose methods forward identical arguments without converting data or
  adding policy, regardless of the layer name
- Accept wrappers that create a distinct value type (such as a Kotlin value class), even with one
  caller
- Accept wrappers whose name is clearer than the wrapped code (such as a complex call or a library
  call whose flags control the result shape), even with one caller
- Report wrong boundaries drawn where they create friction instead of where the domain divides
- Report missing abstractions: repeated shapes that need a name
- Report parallel mechanisms or per-feature rule tables where one simpler general mechanism on the
  existing model handles the same cases with less code
- State in every finding whether the fix is to add, remove, unify or move the abstraction
