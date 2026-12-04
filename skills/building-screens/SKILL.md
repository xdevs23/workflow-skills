---
name: building-screens
description: Build or change a user interface
---

- Display backend decisions on screen instead of recomputing them in UI code. Avoid optimistic
  state and duplicate copies of backend data
- Let the frontend submit changes without reading updated state back from the write response.
  Reload data (fully or partially where supported) through the same path as a full reload or
  restart, preferring live updates (WebSocket, SSE or long polling)
- Build entity creation and editing on one shared form (never in a dialog) so create and edit never
  diverge
- Prefer creating an entity by requesting a new inactive entity from the server (disabled,
  unpublished or disarmed) and opening the shared form on it via the normal load path
- Store open overlay state (dialogs, sheets, sidebars) in the URL instead of memory alone so a
  reload restores the exact view in every URL-routed app (SPA or server-rendered)

## Theme

- Support both dark and light themes on every screen
- Provide a control on every page to switch between dark, light and system themes

## Styles

- Prefer Tailwind for styling
- With Tailwind, write raw CSS only for token definitions and `@theme` configuration
- With Tailwind, write `@keyframes` only for motion utilities cannot express, after trying utilities
  first. Place them beside theme animation tokens with any needed `@property` registrations
- With Tailwind, pass runtime-varying values through CSS variables: classes declare and read the
  variable while scripts update only the variable value
- Never write `dark:` variants in markup

## Hosting

- Serve every stylesheet, script and font from the product host itself, never a third-party host,
  unless the user explicitly names that host (third-party requests leak visitor IP addresses)

## Rules in other skills

- Follow `workflow-skills:design` when drawing or building screens
