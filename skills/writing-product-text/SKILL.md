---
name: writing-product-text
description: Write product text for screens, marketing pages or translations
---

- Write every string from the written intent for that slot
- Never rewrite or translate invariant data: proper nouns, product names, numerals and identifiers

## Every surface

- Prefer nouns, verbs and numbers over adjectives
- Write in second person, present tense
- Make every button label complete the sentence "I want to ___"
- Cut any word you can remove without losing the fact

## Product screens

- Follow the bullets in `workflow-skills:ux-design` on avoiding product-explaining text and wording
  states

## Marketing pages

- Give each page one clear action
- Make the headline state the **outcome for the reader**
- Test the headline by swapping in a competitor name: if it still fits unchanged, rewrite it
- Place proof for every claim on the same screen as the claim
- Build copy from exact customer words
- Address objections openly instead of hoping nobody raises them

## Sentences

- Give every running-text sentence (outside labels, actions and states) a subject and finite verb,
  8–22 words, alternating lengths across the slot
- Use periods, commas, colons and question marks
- Include **at least one concrete detail** (number, name or observable detail from SOURCE) in each
  marketing-page section
- Respect the slot length limit measured across the whole slot
- Wrap lines where text naturally wraps, never forcing a break at sentence end
- Run a final manual punctuation pass to remove habitual en dashes, semicolons and "not just X,
  it is Y" phrasing

## Voice and source

- Write as the speaker in the situation given by the project voice inputs
- Match the *sentence-length spread* of admired samples without imitating phrases
- Trace every claim to a line in SOURCE. Drop any claim without a source line and say so. Cite the
  source line for each claim

## Required variants

- Provide **structurally distinct variants** when asked for key strings (headline, hero, primary
  call to action), each citing the supporting source line
- Standard five headline angles: outcome, reader question, customer quote, mechanism and number
- Count variants as distinct only when sentence structure differs, never simple rewordings

## Locales

- Write every locale natively from intent. Never translate from a pivot language or another locale,
  because translating from a pivot carries translated register into every locale
- Escape every string-library meta-character (plural/context separators, interpolation delimiters)
- Store strings in normal case and apply uppercase via CSS, because stored case breaks in locales
  with different casing rules

## Rules in other skills

- Follow `workflow-skills:copywriting` for rules that apply to all text
