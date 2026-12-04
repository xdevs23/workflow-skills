import type { EngineInterface, MatchedHook } from 'claude-code'

import { messageOf } from '../errorMessage'
import { Outcome, openGoalNumbered } from '../goals/board'
import { readBoardOfSession } from '../goals/goalActions'
import { readGoalReferencesIn } from '../goals/goalReference'
import {
  IdeaLinkKind,
  entryScopeOf,
  goalLinkOf,
  goalScopeOf,
  isProjectLink,
  isReadWith,
} from '../ideas/ideaLink'
import type { IdeasScope } from '../ideas/ideaLink'
import { readIdeasOf } from '../ideas/ideaStore'
import type { Idea } from '../ideas/ideaStore'
import { LEAD_AGENT } from '../leadAgent'
import { PLUGIN } from '../names'
import { describeProjectFailure, returningProjectFailure } from '../projectFolder'
import { describeUnreadableRecord } from '../storeFailures'
import { isEntryAtOrUnder, readEntryNumbersIn } from '../todoEntry'
import type { EntryNumber } from '../todoEntry'
import { readDraftsInTodoFile } from '../todoFile'
import type { EntryDraft } from '../todoFile'
import { describeBriefing, describeBriefingNotRead } from './briefingTexts'

/** The agent types of this plugin that work on an entry of TODO.md, a goal or a part of them. */
export const BRIEFED_AGENTS = {
  subagentType: [
    LEAD_AGENT,
    `${PLUGIN}:implementer`,
    `${PLUGIN}:reviewer-scope`,
    `${PLUGIN}:reviewer-layer`,
    `${PLUGIN}:reviewer-prose`,
  ],
} as const

/** What is recorded for the work of an agent about to start. */
type Briefing = { ideas: readonly Idea[]; drafts: readonly EntryDraft[] }

type NotRead = { isRead: false; reason: string }

type ReadBriefing = { isRead: true; briefing: Briefing } | NotRead

/**
 * Appends to the prompt of an agent about to start the words of the user recorded for the entries
 * and goals that its description and prompt name, with the drafts of those entries and of the
 * entries above them, and the project ideas. An agent whose work names no entry and no goal gets
 * the project ideas alone. A recorded idea or a draft path that the prompt already holds is left
 * out. The agent starts whatever the reads find. A failed read of the goals board or of the drafts
 * leaves out only what that read gives, and a failed read of the ideas leaves the prompt as it is,
 * which the debug log tells.
 */
export const briefSpawnedAgent: MatchedHook<'agent.spawn', typeof BRIEFED_AGENTS> = async (
  $,
  e,
  next,
) => {
  const read = await readBriefing($, `${e.description}\n${e.prompt}`).catch(
    (error: unknown): NotRead => ({ isRead: false, reason: messageOf(error) }),
  )
  if (!read.isRead) {
    $.ui.log(describeBriefingNotRead(read.reason), { to: 'debug' })

    return next(e)
  }
  const ideas = read.briefing.ideas.filter(idea => !e.prompt.includes(idea.words))
  const drafts = read.briefing.drafts.filter(draft => !e.prompt.includes(draft.path))

  return ideas.length === 0 && drafts.length === 0
    ? next(e)
    : next({ ...e, prompt: `${e.prompt}\n\n${describeBriefing(ideas, drafts)}` })
}

/** What is recorded for the entries and goals that `text` names, and the project ideas. */
async function readBriefing($: EngineInterface, text: string): Promise<ReadBriefing> {
  const entries = readEntryNumbersIn(text)
  const scopes = await readScopes($, entries, readGoalReferencesIn(text))

  return returningProjectFailure(
    $,
    async (project): Promise<ReadBriefing> => {
      const recorded = await readIdeasOf(
        $,
        link => isProjectLink(link) || scopes.some(scope => isReadWith(link, scope)),
      )
      for (const key of recorded.unreadableKeys) {
        $.ui.log(describeUnreadableRecord(key), { to: 'debug' })
      }
      const drafts =
        entries.length === 0
          ? []
          : (await readDraftsOrNone($, project)).filter(draft =>
              entries.some(entry => isEntryAtOrUnder(entry, draft.entry)),
            )

      return { isRead: true, briefing: { ideas: recorded.ideas, drafts } }
    },
    (failure): NotRead => ({ isRead: false, reason: describeProjectFailure(failure) }),
  )
}

/**
 * The drafts in TODO.md of `project`, or none when TODO.md cannot be read, which the debug log
 * tells.
 */
async function readDraftsOrNone($: EngineInterface, project: string): Promise<EntryDraft[]> {
  return readDraftsInTodoFile($, project).catch((error: unknown) => {
    $.ui.log(describeDraftsNotRead(messageOf(error)), { to: 'debug' })

    return []
  })
}

/**
 * The scopes of the ideas read with `entries` and with the open goals numbered `goals`. A number
 * of a goal that is not open names no scope. When the goals board cannot be read, which the debug
 * log tells, the entries are read without the goals they are attached to, and the goals name no
 * scope.
 */
async function readScopes(
  $: EngineInterface,
  entries: readonly EntryNumber[],
  goals: readonly number[],
): Promise<IdeasScope[]> {
  if (entries.length === 0 && goals.length === 0) {
    return []
  }
  const read = await readBoardOfSession($, await $.session.id())
  if (read.outcome !== Outcome.Read) {
    $.ui.log(describeGoalsNotRead(read.failure), { to: 'debug' })

    return entries.map(entry => ({
      link: { kind: IdeaLinkKind.Entry, entry },
      goalIds: new Set<string>(),
    }))
  }
  const { board } = read
  const goalScopes = goals.flatMap(number => {
    const goal = openGoalNumbered(board, number)

    return goal === undefined ? [] : [goalScopeOf(goalLinkOf(goal))]
  })

  return [
    ...entries.map(entry => entryScopeOf({ kind: IdeaLinkKind.Entry, entry }, board)),
    ...goalScopes,
  ]
}

/** The debug log line for the drafts left out of the prompt of an agent, for `reason`. */
function describeDraftsNotRead(reason: string): string {
  return `The drafts were not added to the prompt of an agent: ${reason}`
}

/** The debug log line for the ideas of goals left out of the prompt of an agent, for `reason`. */
function describeGoalsNotRead(reason: string): string {
  return (
    'The recorded words of the user for goals were not added to the prompt of an agent: ' + reason
  )
}
