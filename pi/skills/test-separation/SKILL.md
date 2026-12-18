---
name: test-separation
description: Review a change for test code in production code and production code shaped for tests
---

Review the change for test leakage only: code crossing the boundary between production code and
tests.

- Report test code in production code: test-only conditions, features, flags, constructors or hooks
  outside test-only modules and packages
- Report production code changed to fit a test: wider visibility, extra parameters, seams or
  branches that only tests use
- Report production code depending on test support modules or packages
- Report test-only dependencies in production manifests, including optional ones
- Report functions that tests call and that are unreachable from production entry points. Trace
  each new or changed function up to production entry points
- State in every finding whether to delete the code, move it into a test-only module or test
  through the production API instead
