---
name: writing-c-cpp
description: Write or change C or C++ code
---

- Make ownership explicit. Free every allocation in one place, using an RAII type in C++
- Never let a raw pointer own memory. Never return a pointer into the stack frame of a function or
  into memory that the function freed
- Put unchanging data in read-only memory. On microcontrollers, use program memory (`F()`,
  `PROGMEM`)
- Ensure debug output compiles away in release builds
- Use macros only where the language cannot do the job. Write min, max, constants and arity
  overloads as inline functions, `constexpr` and variadic templates
- Keep control flow structured. Use `goto` only as a single forward jump to cleanup at function
  end, as in kernel C
- Model closed sets of domain values as `enum class` in C++ and `enum` in C
- Parse text into a closed set through one function that returns empty when the text matches none
  of the values
- Never cast unchecked input to an enum

## Rules in other skills

- Follow `workflow-skills:writing-code` for rules that apply to every language
