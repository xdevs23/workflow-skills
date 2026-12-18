---
name: ui-design
description: Visual design of screens and pages
---

## Choices

- Make deliberate choices along every visual axis for each screen
- Defaulting to the safe middle or quiet end of an axis makes screens look generic
- Match playfulness to how serious the subject is for the reader. Serious subjects need calm, exact
  interfaces with realistic controls
- Make it clear within two seconds what the screen is and what the reader can do on it
- Finish every panel, list and control on an app screen to the same standard as the focal element

## App screens

- Never turn an app screen into a metaphor or scene of objects. Include at most one rendered object,
  only when it is the core app content
- Present app data plainly (lists, tables, charts, timelines) instead of encoding it as a picture
  the reader must decode
- Focus each app screen on one primary task; keep secondary parts few, quiet and out of the way
- Make app screens attractive through typography, color, spacing, surfaces and control finish
- Match visual weight to audience and frequency of use. Daily multi-hour tools need calm, neutral,
  fast-scanning layouts instead of thematic material textures

## Width and overlap

- Fill the full browser width at every viewport including mobile. Never lock a page to a fixed width
- Design layouts for every width from phone to wide desktop. Narrowing windows must reflow or
  shrink elements without sliding them over text or controls
- Distribute content across the viewport at every width without leaving dead space around a single
  clustered corner
- Avoid gaps that an adjacent element could fill. Never leave a single element stranded in a row or
  column
- Keep sequentially scanned items close together instead of stretching a single line across a wide
  window
- Never let graphics cover text or let labels, numbers or captions collide with text, chart lines
  or shapes, even after user interaction
- Never let one component overlap controls, text or labels of another, even after user interaction

## Order

- Keep each table row uniform (text or one mark type). Never mix mismatched colored chips, bars and
  captions in one row
- Give each text role a distinct size, weight and color (including lists, sidebars and rows), with
  neighboring roles differing in at least two properties
- Show numbers, states, schedules or contrasts visually when faster to scan than prose, then cut
  the redundant sentence
- Make each graphic answer one question at a glance. Split graphics that require study
- Design charts to read cleanly at zero (baseline, scale and zero-state label) instead of looking
  broken
- Take icon, scale and mark forms from the screen domain. Borrowed forms from unrelated domains
  mislead
- Never style buttons as full pills. Derive button shape from the page design
- Draw objects and people in true real-world proportions without stretching or squashing to fit rows
- Draw maps with true geometry, collision-free labels, one symbol per place kind and sparse labels
- Omit legends for self-explanatory marks
- Place each mark directly beside the matching label or value
- Align text drawn on ruled or squared surfaces to the lines
- Vary element size and rhythm so neighboring parts feel distinct
- Make gaps between separate groups wider than gaps inside a group
- Align repeated vertical controls to shared edges at equal width
- Align the first control of a row with the label edge above and neighboring fields. Never indent a
  control row (such as dates between arrows)
- Put group headings inside the card containing that group
- Display each fact once per screen. Merge duplicate displays and never repeat the same name list
- Center control text vertically, and horizontally when standalone. Align mixed sizes in one
  control to one baseline
- Set Latin text horizontally wherever meant to be read. Rotate only redundant labels
- Give primary width to main content and keep side facts from stealing width
- Keep few parts visible at once with one clear focal point
- Keep most sections calm so key scenes stand out. Never give every section a separate effect
- Keep typography and components compact: readable body size with headings a few steps larger
- Keep readable structures (tables, lists, charts, controls) compact enough to scan without
  scrolling eye travel. Only backgrounds and non-reading visuals may expand freely
- Give the primary action the most room and keep unrelated elements away from it
- Fit every interactive unit as a whole inside one viewport height
- Keep tables small enough to scan at a glance. Split larger tables or let readers pick rows/columns
- Keep table columns close so labels and values stay in one glance
- Separate table rows and cells with subtle background shifts, never lines. Never split a table
  between columns
- Format every row in a column to match the column header. Move different value types to a separate
  column

## Text

- Follow `copywriting` for every screen string
- Never use eyebrows (small kicker lines above headings)
- Include text only for facts needed to choose or act that numbers, labels or visuals do not show.
  Cut captions describing adjacent pictures, redundant legends, self-evident choice descriptions,
  filler timestamps/locations, repetitive sentences and empty quotes or stats
- Put service or process explanations into an FAQ or the exact step where needed
- Show prices, values and conditions as table rows or label/value pairs, never prose
- Show numeric rules visually. Show parallel facts as bullets or labeled icons, never prose
- Cut sentences telling readers what they already know
- Show absent prerequisites as a short "No …" label (the only allowed `no <noun>` shape)
- Write short single-statement sentences with subject before verb. Split multi-condition sentences
- Never join two statements with `, so` or `, and`. Use two sentences
- Make headlines short titles for what the section offers, never story sentences or detail lists
- Read every headline in isolation. Rewrite if a stranger cannot tell what the section offers
- Omit leading "the" or "a" in headlines, buttons and links ("Keeper's house", "Hear note A")
  unless dropping it breaks grammar
- End headlines on a meaningful word, never a single letter, note name or abbreviation
- Add a sentence under a headline only when needed to act. Keep adjacent sentences directly related
- Replace empty sentences with a visual, control, number or nothing
- State words shared across list items once or omit them instead of repeating the opener on each
- Style headline examples distinctly and cycle multiple examples with transitions
- Cut words already implied by the named object
- State each fact in the fewest words without repeating qualifiers in the same or next sentence
- Never detach a word from a required object or clause
- Use each noun at most once per viewport height across headings, buttons and cards
- Use reader vocabulary instead of jargon. Translate trade rules into user impact or drop them
- Give objects only literal verbs for what they do or undergo, never human actions
- Phrase questions as readers ask them (what they can do, get or learn)
- Write lines as complete sentences (subject + finite verb) or labels, never three-fragment strings
- Apply dual-style emphasis to one headline word only when the page concept calls for it; keep all
  other headings plain

## Surfaces

- Use depth, light, glass, gradients, texture and ornament only when they serve the screen concept
- Use stronger effects more sparingly
- Keep shadows, glows and blurs contained inside the emitting element
- Draw shadows as wide soft spreads, never hard edges, bands or tight dark halos
- When placing text over shifting backgrounds, patterns or similar-tone textures, add a clean
  backing mask, backdrop blur, soft shadow or safe zone only where contrast falls short without it
- Keep gradients and color blends smooth without banding or visible seams
- Finish every edge, control and empty state
- Give each control one border/frame, never double outlines
- Run single-side borders straight to the clipped rounded corner without bending around the curve
- Render floating controls over dynamic backdrops as frosted glass with a subtle specular rim that
  contrasts with or adapts to the backdrop

## Colour and type

- Write every color in `oklch()`, including palettes from a `frontend-design` skill installed
  outside this package
- Define colors as CSS custom properties: private `oklch()` lightness ladders (numbered in
  thousandths) mapped to surface-named semantic tokens
- Let components consume semantic tokens only, never raw ladder steps or ad-hoc colors
- Toggle dark/light theme via one root class or attribute that overrides semantic token values only
- Build cohesive palettes from a few related hues with even lightness and chroma steps
- Match fields, cards and controls to the palette of the surface beneath (navy card on navy), never
  unrelated white or brown on tinted pages
- Separate app-screen regions with clear lightness or hue steps so each reads immediately
- Set elevated objects in a hue from the same family
- Use full chroma on large surfaces only when filled by an object or texture; keep other large
  surfaces calm
- Give page sections contrast in hue, surface or density so the page never reads flat
- Balance palettes: calm close-value tones for large areas and strong color on small accents only.
  Never butt a large saturated field directly against a pale one
- Leave breathing room between text and container edges (controls, tabs, cards)
- Ensure at least 3:1 text contrast at 32 px and up, and 4.5:1 below 32 px
- Put a plain backing surface behind text that barely clears contrast
- Set reading text on clearly light or clearly dark surfaces, never mid-tones
- Reserve accent color for actions, states and findable marks, never decorative rules or lines
- Measure contrast in every theme against every background under text
- Pick characterful display fonts (from project or user-approved fonts) paired with a plain body
  face
- Pick calm, finished faces for app UI. Never set app UI in casual, handwritten or quirky axes
  (such as Recursive casual)
- Pick faces with stroke weight readable at target size; never use hairline strokes for body text
- Use tabular (fixed-width) digits in columns and lists
- Size dynamic-label controls (percentages, counters) to the widest label so controls never jitter
- Use monospace only for code, backtick text or fixed-width distinction (and numbers only when
  digit misreading is costly). Elsewhere use tabular digits with slashed zero in the plain face
- Set line-by-line values and reading text in plain body type at reading size, never display faces,
  outlines, perspective or device-style letterforms

## Motion and input

- Use motion to show arrival, state change or pointer/touch feedback
- Let every animation settle and stop; only in-progress indicators loop until finished
- Animate only what changed. Never replay entrance animations for already-visible content
- Give each screen one signature motion applied consistently
- Write base styles in the final settled state
- Respect `prefers-reduced-motion`
- Prefer pointer-driven interaction over autoplay animation
- Start time-of-day scenes at the current local time and update live
- Never use native browser `<select>`. Build custom pickers matching the page, grouping or
  visualizing large choice sets instead of long lists

## 3D

- Model 3D objects completely from every visible angle with attached parts and zero holes, floating
  pieces or dark artifacts
- Position 3D objects without interpenetration; objects stand apart or touch at surfaces naturally
- Match real-world depth: recessed where hollow, raised where raised, checked against real photos
- Render 3D at device pixel ratio with antialiasing and clean alpha-blended cutout edges without
  stair steps, specks or slivers zoomed in
- Light metals with broad soft highlights and fine brushed streaks instead of hard stripes
- Render gems and glass with transparency, refraction and inner glints

## Speed

- Reuse one `AudioContext` and prebuilt sounds. Cap simultaneous voices and fade out the oldest on
  overflow so rapid sweeps stay clean
- Keep pages smooth on ordinary laptops and phones: render 3D only while visible at sustainable
  resolution/frame rate and pause rendering when static
- Always render a visible object on load; fall back to a static image on WebGL failure or context
  loss instead of a blank box

## Finished page

- At real size in desktop (`1920×960`) and phone (`390×844`) viewports: zero covered controls or
  text, zero double frames, zero edge clipping, zero broken objects and zero off-center labels in
  wide buttons
