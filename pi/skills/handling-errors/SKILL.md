---
name: handling-errors
description: "Define system behavior on operation failure: returned errors, retries, fallbacks and messages for people or agents"
---

- Never let a transient failure discard a good value
- Fail loud. Any condition that must be handled raises an error when unhandled
- Return errors as typed values naming what failed and wrapping the underlying cause so callers can
  match on them
- Convert an error to text only where it is displayed or logged
- Report success only from a confirmed result. Every fallible step returns an outcome that drives
  the next step and user message
- Pass failures across language or process boundaries as data, never as panics or exceptions
  unwinding across the boundary
- Tear down a peer, child process or remote resource only on a lifecycle or fatal signal (process
  exit, closed transport, dropped handle or invalid protocol stream), never because it is slow
- Show an error to a person or agent only when the system cannot recover automatically and human
  action is needed (the viewer, someone they can reach or developers). Otherwise let the system
  recover by retrying temporary failures or continuing without the failed part
- Give every displayed error a next step drawn from one central source, never a one-off hint.
  "Image processing failed." is incomplete. Telling the user to do what the system should do
  itself ("Image processing failed. Try again later.") is also incomplete:
  - When the user can fix the cause, show how: "Image could not be processed because the metadata is
    invalid. Upload an image with valid metadata or convert it to another format first."
  - When the cause is internal, show what to try meanwhile: "Image failed to process due to a
    server error. We have recorded the failure and will work on a fix. In the meantime, try a
    smaller resolution or another format."
  - When nothing else can be tried, show where to check on the recorded failure later
- Log every internal system failure, including every failed retry attempt. State plainly in the
  displayed error that the failure was recorded
- Always return failures to the waiting caller instead of only logging them on the other side
- Automatically retry failures known to be temporary (such as busy responses or network errors)
  when the operation is safe to repeat (read-only or carrying a durable idempotency key)
- Never auto-retry failures not known to be temporary (validation refusals or unclassified errors).
  Display them as errors with a next step
- Show an active retry as progress with attempt count ("Image processing failed, retrying (3
  attempts)…"), never as an error
- Wait between retries for the duration given by the remote system (such as `Retry-After`).
  Otherwise use a randomized backoff up to the longest acceptable wait for the operation
- Retry until the operation succeeds or stops being needed, never up to an arbitrary internal retry
  count or timeout. Do not retry operations that would require an arbitrary cap
- Treat persistently failing retries as a code bug to diagnose in logs and fix
- Give any person waiting on a retry a way to cancel it
- Give every unwatched retry a condition that stops it once the result is no longer needed
- After repeated retry failures, show beside progress (as info, never as an error) that the problem
  is recorded and where to check later: "We are having trouble processing this request and have
  recorded the incident. Come back later to check status."
- Give callers waiting on work the same status information as the response
- When an external system rejects an optional request part, degrade instead of failing: send a
  fallback request without that part and show a visible note that it was omitted
- Retry temporary failures on fallbacks like any other request. Show fallback refusals as errors
