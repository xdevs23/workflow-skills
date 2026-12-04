import { describeIdeasUnderLinks } from '../ideas/ideaTexts'
import type { Idea } from '../ideas/ideaStore'
import type { EntryDraft } from '../todoFile'

const IDEAS_HEADING = 'Verbatim user words recorded for this task and the project:'

const DRAFTS_HEADING = 'Drafts for this task (paths relative to the repository):'

/** The text appended to the prompt of an agent, with `ideas` and `drafts`, not both empty. */
export function describeBriefing(ideas: readonly Idea[], drafts: readonly EntryDraft[]): string {
  const ideaParts = ideas.length === 0 ? [] : [IDEAS_HEADING, describeIdeasUnderLinks(ideas)]
  const draftLines = drafts.map(({ entry, path }) => `- ${entry}: ${path}`)
  const draftParts = drafts.length === 0 ? [] : [DRAFTS_HEADING, draftLines.join('\n')]

  return [...ideaParts, ...draftParts].join('\n\n')
}

/** The debug log line for a prompt of an agent left as it was, for `reason`. */
export function describeBriefingNotRead(reason: string): string {
  return (
    'The recorded words of the user and the drafts were not added to the prompt of an agent: ' +
    reason
  )
}
