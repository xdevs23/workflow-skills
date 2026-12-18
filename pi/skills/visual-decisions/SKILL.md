---
name: visual-decisions
description: Draw visual HTML pages for drafts, product decisions, plans and explanations
---

## When it applies

- While discussing back and forth with the user about what to build or decide, wait to draw drafts,
  decisions, plans or design pages until you reach agreement. Diagrams explaining code paths,
  problems or trade-offs remain allowed
- Draw a page when a change sets visible behavior, product scope or stored data, showing overall
  shape, direction, architecture and design
- Draw a page for substantial plans, designs or complex code-path/trade-off explanations and give
  the user the path instead of dumping text in chat
- Before drawing a decision, trace every settled choice back to user words in this conversation or
  to the approved drafts and commits that record an earlier decision
- Keep choices not in user words only when rules, instructions, project facts or engineering
  judgment dictate them; undo everything else along with code built on it
- Recommend one option for every remaining open decision. In "What this draft builds", name the
  part of the change that depends on each open decision

## Content

- Draw every implemented state from actual code at that commit or working tree (only an unbuilt
  After may be prospective)
- Use one realistic sample across the whole page (real-looking names, text and values, including a
  long value where length matters)

## The page

- Write one standalone dark-mode HTML file with inline CSS and zero external resources (app-screen
  drafts follow `design-drafts`)
- Store the file in project cache per `local-cache`. Upload or publish elsewhere
  only on explicit user approval
- Open with the change title and a one-line subtitle stating purpose and shown states
- Below the subtitle, place a box titled "What this is about, in plain words": up to 4 bullets of
  at most 14 words each for someone who never saw the code (one concrete example, current problem,
  what After does and what After intentionally leaves unchanged)
- Below that, place two side-by-side lists: "What this draft builds" (naming the scope) and "What
  this draft doesn't build" (naming deferred items and items left to other changes in at most 3
  words each)
- Add a legend below using only markers present on the page:
  - "After: added" (green) for added parts;
  - "After: changed" (cyan) for modified existing parts;
  - earlier state (red) for parts removed in After;
  - dashed box for untouched files;
  - Updated (purple) for parts changed since the last user reply;
  - short numeric bar (green within limit, red over limit) for decision numbers
- Fit every page inside a `1920×960` viewport
- If a draft gets cramped, hard to read or spans multiple pull requests, split it into separate
  drafts, each covering a part that can be built and reviewed alone (never multi-page drafts)
- Split crowded product decisions into separate sequential pages, drawing the next after the user
  replies
- Organize into numbered sections with titles of at most 8 words
- Title After sections with the visible outcome ("Every open request survives a restart")
- Use the picture formats below for each section, naming the sample in one line under the first
  section that uses it
- Place state pictures side by side labeled with the state (branch commits, release or After),
  earlier states left and After right
- Show state transitions as before/after pictures of the same state joined by an arrow (label ≤ 4
  words); do not color the pre-step picture red
- On each draft made by a split, omit sections that repeat decisions already approved on the
  original draft
- Put a caption of at most 15 words under each picture
- Highlight changed parts in the matching legend color so differences jump out first
- Never draw stamps, torn paper, scribbles or cartoon icons; show refused or broken states with
  legend colors and plain labels
- Limit page text to labels, titles, captions and marks (never paragraphs, prose tables or case
  lists inside pictures, except diffs marked Updated)
- Reuse identical pictures and sample values across the drafts made by one split
- Make pages visual so the user grasps the outcome and feel at a glance

## Pictures

- Draw visible UI changes as faithful screen mockups (or real screenshots when cheap) at true size
  with surroundings; scale down only if needed to fit the viewport
- Show problems directly where they happen, colored by state
- Place decision-critical numbers as legend-named bars above each decision picture
- Show time-based behavior on a shared timeline comparing earlier state and After with event counts
- Show repeated work as one mark per run side by side so counts compare at a glance
- Note beside every measured number what was measured, how often and under what conditions
- Show physical quantities as proportional fills on the object
- Show multi-step checks as a matrix (rows = samples, columns = steps, cells = outcomes, showing
  real output where a sample stops)
- Show role- or location-dependent rules as a table (rows = rules, columns = sample actors/places,
  cells = outcomes)
- Draw technical structures (migrations, models, schemas) as diagrams or graphs
- Show added/changed data as side-by-side field trees (earlier vs After), marking added fields and
  explaining each field in plain words in an adjacent column
- Show single-source shared values as a graph from definition to every consumer
- Show internal decision flows as boxes and arrows showing calls and passed data per state, using
  real setting/service/file/hardware names at endpoints and ≤ 3-word After labels under each box
- Never paste raw code, diffs or test lists into drafts (except diffs marked Updated) because
  approving the draft would implicitly approve that code
- Show code only as brief high-level snippets under component/path headers with a plain-words
  explanation column beside each line
- When the user explicitly requests code, place files side by side on a separate dark-mode page
  stored beside the draft. Give the user the path instead of pasting in chat

## Choices

- Decide every point left open by user words yourself (including product choices) and draw it in
  After so the user can adjust what they dislike
- Draw one recommended After per section
- Omit questions and open points from the page
- Never ask in chat whether a draft fits. Give the user the path

## Updating the page

- When the user asks for changes, edit the HTML file in place (redrawing from scratch hides diffs)
- If the user rejects the overall shape, draw a new page per `designing-architecture`
  saved beside the rejected one with a round number, noting the rejection in the subtitle
- Highlight newly changed elements with a purple outline and `UPDATED` badge, clearing earlier
  round badges and circling only the exact changed element
- Show code changes inside Updated parts (including skill/agent Markdown) as unified word-level
  diffs from the previous round using `python3 <package root>/tools/diff-table.py <old> <new>
  --title <name>` (Python 3.10+), captioned with red = last round and green = this round.
  `<package root>` is the parent of the `pi` directory that contains this skill
- Show non-code Updated text (plain-words boxes, captions, labels) as current plain text
- When clearing an earlier Updated badge, replace the diff with current code shown per `Pictures`
- Update the subtitle to state what changed since the last reply, and refresh plain-words boxes and
  titles whenever After changes
- Give the user the path again after every update

## Showing the page

- Give the user the path of one draft at a time, waiting for approval before showing the next since
  decisions cascade
- When the user cannot open HTML pages, save a PNG screenshot of the page beside it and give the
  user that path

## Answers

- Follow user replies literally: approving After with one edit means build that After with that edit

## Images from the chat

- Copy user-pasted chat images into local storage per `local-cache` and display
  them on the draft with the file path
