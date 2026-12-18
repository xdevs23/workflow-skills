---
name: design-drafts
description: Draw multiple design drafts for the user to choose from
---

## Drafts

- Draw as many drafts as the user requests (three by default)
- Match the target screen: layout, theme colors, fonts, icon set, resolution and display density
- Draw only the app screen, omitting OS status bars, taskbars and device frames unless the drafts
  change the shell itself
- When the screen does not have code yet, take resolution and fonts from user words. Pick a
  resolution yourself if unspecified
- Store drafts in the drafts folder inside project cache per `local-cache`
- Write each draft as a standalone HTML file with all CSS inline (raw CSS or Tailwind classes)
- Support dark and light themes following the system setting in app-screen drafts
- Copy product fonts and images into the drafts folder and reference them locally
- Load nothing from the network
- Use one realistic sample across every draft (realistic names, text and values, including at least
  one long value where length matters)

## Directions

- Make each draft a distinct concept (such as glass overlay panel, shrinking solid panel or
  floating island). Variations differing only in color, spacing or radius count as one direction
- Name each direction in 1 to 3 words capturing the idea
- Give each draft a one-line description: view shown, static or animated and resolution
- Draw every element present on the screen in each draft
- Animate drafts when the target screen animates
- Draw layout-changing states as separate drafts (smaller viewport, missing source values,
  overflowing text)
- Omit open questions from drafts

## A whole screen

- Draw each whole-screen draft (web page, dashboard, main view) at full shipping size without
  scaling to fit the window
- Lay out at target width. Let the page scroll at full length only if the product scrolls; keep
  fixed-size screens at exact target dimensions
- Write a dark-mode overview page listing each draft with name, one-line description and link,
  titled with the change name and a one-line subtitle. Keep individual draft pages screen-only
- Draw all drafts and the overview in one pass

## A part of a screen

- Draw partial-screen drafts (keyboard, panel, mode toggle) on one dark-mode page titled with the
  change name, one numbered section per direction
- Show each direction inside the real surrounding screen labeled by name
- End with a compact side-by-side comparison grid: one column per direction, one row per state and
  a short caption noting the main property of each direction

## Finished page

- Verify at target dimensions: zero text overflow, zero edge clipping, long sample values fit or
  truncate like the product and viewport-height sections match real viewport height

## After the choice

- Whole screen: draw refinements of the chosen direction as new drafts listed on the overview,
  keeping each earlier version beside the new one labeled "Earlier draft"
- Part of screen: add refinements as new sections on the same page, placing each changed detail
  beside the prior version labeled "Earlier draft" and "After"

## Showing the drafts

- Give the user the path of the overview or draft page
- Keep the chat message to the overview path and one line per direction
