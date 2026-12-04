---
name: running-copy-phase
description: Manage product text: copy contract, written strings and verification checks
---

- Give even a single string an intent, writing system and cited source line
- Agents: `workflow-skills:copywriter` writes, `workflow-skills:copy-source-verify` verifies facts
  and `workflow-skills:copy-critic` audits text

## The two-layer contract

- Split the copy contract into two documents: an intent catalog and a writing system

### Intent catalog: per increment, the WHAT

- Write one intent catalog per increment
- Give every visible string a key and a goal-level intent specifying:
  - **what the string must communicate**: the claim, leaving phrasing open;
  - **where the reader is**: the reader context on seeing the string and what they need next;
  - **constraints**: interpolation parameters, casing rules and a **length limit**;
  - **data shape**: line breaks, interpolation positions and plural forms;
  - **key kind**: copy key or invariant data per `workflow-skills:writing-product-text`;
  - **surface**: product screen (using the product, including onboarding and errors) or marketing
    page (deciding whether to use the product)
- For a product-screen slot, describe what the reader sees or does in that slot
- **Never put designer example prose or imagery into an intent.** Prescribing imagery turns the
  writer into a translator instead of writing from the goal

### Writing system: global, the HOW

- Write the writing system as one project document for rules beyond
  `workflow-skills:writing-product-text` (product terminology and slot structure)
- Phrase every rule **positively with a pass/fail check** naming the replacement, because naming a
  bad habit alone does not specify what to write

## Specify the SENTENCE instead of the vibe

A writer can execute sentence structure rules, not mood words.

**Texture adjectives in prompts ("punchy", "snappy", "bold", "crisp") directly trigger the
three-fragment pattern ("Verified. Ready. Go.").** Because texture words do not specify sentence
structure, models default to that cliché.

- Apply the same rule to length: **set the length limit for the whole SLOT, never per line.**
  Per-line limits cause one-fragment-per-line staccato output

## Voice and tone are INPUTS, never hardcoded

- Supply voice and tone per project via three inputs copied VERBATIM to every writer:
  1. **One sentence naming speaker and situation** (such as "a knowledgeable friend explaining this
     across a table"), which is verifiable unlike "warm but professional"
  2. **2–3 admired samples** so the writer matches *sentence-length spread*
  3. **A SOURCE block**: the project facts document

## Required variants

- Request **structurally distinct variants** for the key strings named in
  `workflow-skills:writing-product-text`
- Pick the shipping variant yourself against slot intent, SOURCE and the writing system

## Multilingual (only if the product ships more than one locale)

- Ban unescaped string-library meta-characters (plural/context separators, interpolation
  delimiters) because one unescaped character can silently truncate rendered text
- Require identical key sets across all locales so visitors never see raw key paths

## What the finished copy passes

- **One-command committed mechanical check** recomputing everything from disk: locale key parity,
  slot length limits, syntax rules, forbidden literals and leaked source text (a value matching the
  pivot language is suspect unless empty)
- Every factual claim matches both the facts document *and* the live artifact in every locale, with
  proof for every superlative. **Only observed text counts:** fetch, transcribe and label real
  artifact wording as "observed"
- Every sentence cites a source line, has a subject and finite verb and avoids machine-written
  patterns
- Nothing from the scope list is missing

## The forbidden-literals manifest

- When replacing design-draft placeholder text, list **distinctive draft phrases** (including all
  locales and calques) in the mechanical check ban list
- Exempt generic UI labels like "Sign in" or "Learn more"

## Laws

- **Write copy first and build implementation only with finished strings.** Never commit
  placeholder copy
- **Create every key empty** so the copywriter fills it. Placeholder text looks finished to later
  readers and ships by accident
- **Show the user every slot flagged for redesign by the copywriter** alongside the named screen
  part, separate from unwritten slots
- Do not implement a screen with a flagged slot until the redesigned slot has copy

## Rules in other skills

- Follow `workflow-skills:writing-product-text` for rules on text written during the copy phase
