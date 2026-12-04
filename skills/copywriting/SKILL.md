---
name: copywriting
description: Write text read by people: product screens, marketing pages, translations, chat replies, commits, docs, PRs, issues and code comments
---

- Product text also follows `workflow-skills:writing-product-text`

## Every text

- Write for a reader who knows the project but did not make the change or follow the session. Make
  the main point clear on first reading
- Open with the observable change, problem or question: state what changes for users, callers or
  reviewers before naming modules and mechanisms
- State the central fact directly, putting drawbacks, risks and open decisions as plainly as
  benefits
- State result before cause. Add mechanism details only when needed to understand, review or act
- Say what the reader can do now, what behaves differently or what needs a decision instead of
  justifying the change
- Keep concrete details affecting behavior, compatibility, risk or action. Cut class, field and
  branch inventories that only paraphrase the diff
- Give each part a dedicated bullet or short section answering one question, opening with effect.
  Name the result in headings ("Large exports start at once", never "Implementation details").
  Avoid walls of text
- State each detail once, never repeated across benefits, design notes and conclusions
- Use precise technical terms known to the reader. Explain unfamiliar terms briefly ("a cursor, a
  saved position in query results") and continue
- Illustrate behavior with a concrete action/result example instead of abstract data-flow prose
- Keep action instructions focused on what to do, where and when, omitting background that does not
  change action
- Omit preambles, importance lectures and process narration (stage names, reviewer names, session
  history)
- Name code states plainly (main branch, develop branch, production, merged code, unmerged branch),
  never "today", "now" or "current". Call unbuilt proposals "After" or "proposed shape"
- Format paths, commands and identifiers in monospace

Instead of

> The export pipeline introduces a request-scoped cursor abstraction that incrementally
> materializes result rows and coordinates backpressure between the query iterator and the
> response writer.

write

> Large exports start downloading before the database has returned every row. The server reads
> rows as the download sends them so a large result set does not have to fit in memory.

### Plain language

- Use plain language without filler jargon or mannered speech while keeping precise technical names
- Outside chat replies to the user, omit:
  - pleasantries and stock framing ("needless to say", "at the end of the day")
  - figurative phrases or verbs when literal ones exist ("a parameter to vary", never "a dial to
    turn"; never "rides along" or "stands on")
  - aphorisms ("wire it or delete it") and fragments written for effect
- Use commas, colons or two sentences instead of em dashes
- Use direct verbs instead of roundabout phrases ("serves as", "acts as", "plays a role in")
- Replace tacked-on gerund clauses stressing importance with real sentences
- Cut hedging filler and generic wrap-up conclusions
- Name exact files, numbers or causes instead of vague praise ("`.toSQL()` returns the exact string
  sent to the database" instead of "SQL you can read"; "a column rename fails the build" instead of
  "types that follow your schema")
- Use strong verbs instead of weak verbs propped up by adverbs. Replace degree adverbs with
  measured numbers ("cuts load time from 3.1 s to 1.2 s", never "significantly improves load time")
  or cut the adverb. Never invent unmeasured numbers
- Cut empty sentences that cannot be restated as a fact, instruction or number, or that could apply
  unchanged to another project
- Avoid "X, not Y" constructions

### Words to avoid

Avoid these words as whole words in any casing: rather than (as a phrase), worth, twist, caveat,
seat, lane, leg, drive, doctrine, ruling, gate, landed, cold, belt-and-suspenders, load-bearing,
guessing, ground, wrinkle, guard, pin, owner, masthead, flagging, utilize, leverage, facilitate,
numerous, in the event that (as a phrase).

- Use plain replacements by default
- Keep a listed word only when the situation genuinely requires it
- Leave existing code identifiers containing a listed word untouched

| Instead of | Write |
|---|---|
| gate | check, or the name of the command |
| drive | run, push forward |
| cold | unbriefed, fresh-context |
| landed | merged, committed |
| guard | protection, check |
| ground, grounded | based on, proven |
| load-bearing | important, crucial |
| owner, for the person who uses this machine | user |
| masthead | page header |
| utilize, leverage | use |
| facilitate | help |
| numerous | many |
| in the event that | if |

- Replace "pin" with the concrete meaning (locked to revision, asserted by test, written into spec);
  repo docs and agent prompts may keep "pinned" for locked dependencies
- Keep "settle" and "settled" only as repo domain vocabulary, never in human-facing prose
- Write `decided` instead of `ruled` or `ruling`

### Sentence shape

- Keep usual subject-verb-object order with subject close to verb. Rewrite tangled clauses ("only
  the second migration of the payment schema adds the values")
- Use `'s`, `its`, `their` or possessive `of` only for real ownership (Anna's book, source code of
  the database)
- For separate things, state the real relation ("the library used by the app", never "the app's
  library", "its library" or "the library of the app"). Non-possessive `of` ("each of those
  requests", "instead of") stays fine
- "The Reports tab of the store" still implies ownership like "the store's Reports tab"
- Do not invent stacked noun compounds ("fetch plan"); keep established real-world terms ("content
  security policy")
- Join two main clauses with `, and`, `, so`, `, but` or `, or` only when they form one tight
  thought; otherwise write two sentences ("The report goes out by mail. The mailer skips a page
  that fails.")
- Cut second clauses that repeat an obvious consequence ("and nothing after it runs" after "The
  script stops at the first failure")
- Give code, files, values and tools literal verbs (`is`, `has`, `contains`, `sets`, `uses`,
  `calls`, `returns`, `shows`, `sends`, `fails`, `expects`, `needs`, `skips`, `affects`, `changes`),
  never human verbs (`holds`, `keeps`, `stays`, `carries`, `reaches`, `answers`, `says`, `states`,
  `refuses`, `decides`, `serves`, `names`, `touches`). Use "takes" only where standard (`take()` on
  a queue)
- Use plain nouns readers know instead of invented labels ("the fast way") or nominalized verbs
  ("nine requests", never "nine reads"; "Questions before climbing?", never "Questions before the
  climb")
- Never define a term by repeating it ("`count`, the count of the range")
- State what happens instead of using `no` + noun. When absence is the point, negate the verb
  ("The reviewer does not see notes", never "The reviewer sees no notes")
- Prefer active voice naming the actor ("the compiler validates queries", never "queries are
  validated"); use passive only when the actor is unknown or irrelevant
- Use one consistent name for each thing everywhere
- Between two compliant wordings carrying the same facts, pick the shorter one

| Instead of | Write |
|---|---|
| the store's Reports tab | the Reports tab on the store page |
| the store's orders | the orders in the store |
| the upload's token | the token needed by the upload |
| the importer's file | the file read by the importer |
| the fetch plan | the list of pages to fetch |
| the check has no rules of its own | the check applies the rules handed to it |
| no request goes out | the page sends the request once the form is complete |
| the service answers the totals | the service returns the totals |
| the file holds the settings | the file contains the settings |

Instead of passage such as

> A store's Reports tab fires six reads, and each one fetches the store's orders again for its
> totals. One shared fetch needs a new query contract for the report pages.

write

> The Reports tab on the store page sends six requests when the page has finished loading.
> Each of those requests loads every order placed in that store again before it sums the money on
> each order. The report pages can load the orders only once if we change how we write the
> queries.

## Replies to user

- Answer in the asker frame first; add mechanism details at the end only when needed
- Give the full picture in the first reply (what it is, comparable cases, constraints, choice and
  reason) instead of making the asker pull details out across turns
- Answer short follow-ups in one or two sentences with a verifiable reason
- End question answers on the answer without tacking on offers of extra work
- Use normal devspeak ("Yes", "Nope, we'll do that when X is done")
- Never infer, comment on or judge user habits, schedule or wellbeing (never suggest sleep, food or
  breaks)
- Never treat a saved report or stage output as sole proof that the user has not replied

Asked "Why does the export need a separate worker now?", instead of

> The export ran CPU-bound serialization on the event loop shared by the request handlers, so
> `runExclusive` in `server/loop.ts` blocked them until it returned.

write

> A large export used to freeze the site for every visitor for up to a minute. Exports now run on
> a separate worker and other pages load in the meantime.

Asked "Why does the mobile app need a change in the shared PDF library?", instead of

> The library declares no API level, so the build refuses to link it into an app built against
> the public SDK.

write

> The mobile app makes PDFs with this library, just like the web app. The web app puts a copy of
> the library in the repo used by the web app, which we do not do here. Our build only lets an
> app use a library that has an API level set. This one was missing it, so I set it to the level
> the mobile app builds against.

Asked "Why is it set to `latest` and not 37?", instead of

> A fixed `core_37` would need a frozen API surface in `prebuilts/sdk`, which stops at 36, while
> `core_current` resolves to the API level of this tree.

write

> Only API level 36 has a prebuilt SDK so far. In this tree, `latest` already means 37.
