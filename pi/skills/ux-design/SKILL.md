---
name: ux-design
description: "Screen behavior for users: input, layout, saving, state, errors and product-screen text"
---

- Show errors only on the failing UI part. Show a loading indicator for loading states
- Show progress during saves and disable controls that could resubmit the same save
- Save edited fields on blur
- Never add a save button to a form
- Also save fields after a typing pause when that works better than waiting for blur
- Show field-save progress directly on that field without disabling other controls
- Leave the view unchanged when an optional feature does not apply
- Give the center and most space on app screens to the primary work area. Move secondary tools to
  an edge bar (on phones, open full screen only on request)
- Open detailed items on click/tap: sidebar on desktop, dialog on tablet, full screen with top-right
  close button on phone. Use a bottom sheet for compact content and inline row expansion only for
  brief details
- Make product screens self-evident through labels, controls and layout. Never add text explaining
  how to use the product
- When behavior seems unclear without explanatory text, fix the label, grouping or control instead
- Word data or action states by what happened and what the user can do next, including where to
  check later
- Write every product-screen string as a label, action or actionable state
- Label buttons with a plain domain verb + object. Never invent terms or use words that read as
  both noun and verb
- Add a section heading only when it adds information the screen does not already show
- Give every time- or location-bounded list a control to change that range

## Choices

- Let users pick the outcome they want in plain terms, never internal business steps

## App screens

- Follow familiar layout conventions for the app category (lists, detail, toolbar, tabs, primary
  action)
- Design phone apps to platform conventions (top app bar, bottom tab bar, native controls), never
  as shrunken web pages
- Draw the app alone without OS status bars, system bars or device frames
- Adapt layouts properly to every viewport width; never stretch a phone layout across a wide window
- Align app screens to one grid and keep fields for one task together in task order
- Place all actions for an object in one bar beside that object
- Provide every view and action expected for the app category (range switches, create, edit, move,
  delete)
- Show thumbnails beside visually selected items (dishes, drinks, products) instead of text-only
  lists
- Show only primary-task controls upfront; keep secondary views and actions one step away on the
  relevant item
- Allow every real-world edit in every item state; block edits only when reality forbids them
- Open status-mark details in place beside the item instead of navigating away
- Make Back (in app and browser) return to the parent view (or jump origin after cross-branch
  jumps), never replaying ping-pong history in reverse
- Sync dual views of the same content bidirectionally (clicking a transcript moves the playhead;
  moving the playhead scrolls the transcript) with a toggle to unlink
- Display sensitive personal data (addresses, balances, owed amounts) at body text size with a
  one-click hide control (such as an eye icon)
- Scroll each list inside a dedicated pane while keeping the outer screen fixed so item details
  stay beside the selected row

## Order

- Show repeated short facts as icons with accessible names, adding a 1–2 word label beside the icon
  where space permits (never hover-only meaning)
- Draw icon-only controls when a standard icon makes the action clear, with accessible name and
  hover tooltip (omit text labels)

## Motion and input

- Allow moving every physically movable element via pointer, touch and keyboard
- Communicate affordance directly through the object (slight grab shift on hover/focus) instead of
  written instructions
- Support fling momentum on spinnable or slidable parts starting at rest, decelerating naturally
- Verify interactive objects in the browser against real-world behavior for every input before
  showing the page
- Ensure keyboard support, at least 44 px touch targets and accessible names on every control
- Close menus and dropdowns when clicking the trigger control again
- Keep scrolling, zoom, trackpad, touch and keyboard behavior native
