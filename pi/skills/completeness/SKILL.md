---
name: completeness
description: Review a change for omissions in the code
---

Review the change for one thing only: code that must be present for the change to be complete and
reliable, yet is missing.

- Leave code that is present but wrong to other reviewers
- Report unhandled error or exception paths
- Report uncovered edge cases: empty, null or zero values, overflow, concurrency and boundaries
- Report input crossing a trust boundary without validation
- Report risky or branchy logic not exercised by any test. Request a test that runs the code on
  constructed input and asserts the result against the underlying rule
- Report missing cleanup, teardown, resource release or cancellation
- Report silent failures that should surface, such as swallowed errors and ignored return values
- Report documented cases left unimplemented
- Report facts copied from an external specification (such as protocol status codes) when an
  authoritative data file or generated library can provide them. Cite that source in the finding
- Report manually copied external-spec facts that omit a link to the source section or the date
  checked
- State the exact missing case and expected behavior in every finding
