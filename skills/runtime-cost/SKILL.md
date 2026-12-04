---
name: runtime-cost
description: Review a change for added work that scales with data on per-call, per-item or per-row paths
---

Review the change for runtime cost only: how work added or moved by the change scales with data on
the paths that execute it.

- Trace every added or moved loop, scan, query, remote call or repeated computation up through
  callers to entry points (request handlers, page or list loads, worker ticks, startup)
- At each entry point, state how cost grows (once per call, per item or per row) and with which
  collection
- Report full-collection scans inside per-item or per-row calls on those paths
- Report queries or remote calls inside loops when a single batched call can do the same work
- Report work repeated on every call when one pass or a call-scoped cache would compute it once
- Report cost scaling with unbounded data on frequent paths
- Identify the entry point and call chain in every finding
- State the scaling factor (such as attachments times history length per rendered page) and the
  change needed to compute it once
