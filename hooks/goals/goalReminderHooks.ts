import type { EngineInterface, MatchedHook } from 'claude-code'

import type { Board } from '../../types'
import type { CompactionNote, CompactionNoteSource } from '../afterCompaction'
import type { EveryEvent } from '../everyEvent'
import { showFailure } from '../failureToast'
import type { WaitingTextSource } from '../pendingTexts'
import {
  PromptOutcome,
  submitToSessionOrRestore,
  submitWithNoteAndLineOrRestore,
} from '../sendToModel'
import type { TextWithLine } from '../sendToModel'
import { Outcome } from './board'
import { listOpenGoals, readBoardToRemind } from './goalReminderBoard'
import {
  describeGoalChangesNotSent,
  describeGoalChangesSent,
  describeOpenGoalsNotSent,
} from './goalReminders'
import { exchangeSeenBoard, readBoardInState, readSeenBoard, restoreSeenBoard } from './goalState'
import { withNotesOnOpenGoals } from './goalToolTexts'

/**
 * The changes from the board `before` the model saw to the board `after`, as `note` sends them,
 * ended by `withNotesOnOpenGoals`.
 */
type GoalChanges = { note: TextWithLine; before: Board | null; after: Board }

/** The open goals and the changes before them, sent to the main conversation after a compaction. */
export function openGoalsAfterCompaction($: EngineInterface): CompactionNoteSource {
  return { takeNote: () => takeOpenGoals($), describeNotSent: describeOpenGoalsNotSent }
}

/**
 * Records the board as seen by the model running the session, and returns the open goals on it with
 * the changes before them, unless there was nothing to send.
 */
async function takeOpenGoals($: EngineInterface): Promise<CompactionNote | undefined> {
  const sessionId = await $.session.id()
  const board = await readBoardToRemind($, sessionId)
  if (board === undefined) {
    return undefined
  }
  const { sent, seenBefore } = await listOpenGoals($, sessionId, board)

  return sent === undefined
    ? undefined
    : { ...sent, restore: () => restoreSeenBoard($, sessionId, seenBefore, board) }
}

/**
 * The changes to the goals made since the model saw the board, as a source of texts that wait for
 * the end of a turn. A change made during a turn goes beside no prompt of that turn, so it goes as
 * a prompt of its own once the session accepts one.
 */
export function goalChangesSource($: EngineInterface): WaitingTextSource {
  return { submit: () => submitGoalChanges($), describeNotSent: describeGoalChangesNotSent }
}

/**
 * Submits the changes to the goals that the model has not seen as a prompt of the plugin. The board
 * counts as seen once taken, so the prompt itself goes without them.
 */
async function submitGoalChanges($: EngineInterface): Promise<void> {
  const sessionId = await $.session.id()
  const changes = await takeGoalChanges($, sessionId)
  if (changes === undefined) {
    return
  }
  // The prompt shows in the transcript itself, so it is sent without a transcript line.
  const submitted = await submitToSessionOrRestore(
    $,
    sessionId,
    { text: changes.note.text },
    () => restoreSeenBoard($, sessionId, changes.before, changes.after),
  )
  if (submitted.outcome === PromptOutcome.Dropped) {
    showFailure($, describeGoalChangesNotSent(submitted.reason))
  }
}

// A command may run without the model, so the note waits for the next prompt that is sent to the
// model. The plugin's own prompts take the note too, since the model reads them as well.
export const submitWithGoalChanges: MatchedHook<'prompt.submit', EveryEvent> = async (
  $,
  e,
  next,
) => {
  const sessionId = await $.session.id()
  const changes = e.command === undefined ? await takeGoalChanges($, sessionId) : undefined
  if (changes === undefined) {
    return next(e)
  }
  const delivery = await submitWithNoteAndLineOrRestore($, e, next, changes.note, () =>
    restoreSeenBoard($, sessionId, changes.before, changes.after),
  )

  return delivery.result
}

/**
 * Records the board in the state as seen by the model running the session `sessionId`, and returns
 * the goals added, edited, unmarked, prioritized, made dependent or cleared by the user since the
 * model saw the board before. A model that has not seen a board yet is given the open goals.
 */
async function takeGoalChanges(
  $: EngineInterface,
  sessionId: string,
): Promise<GoalChanges | undefined> {
  const inState = await readBoardInState($)
  if (inState?.outcome !== Outcome.Read) {
    return undefined
  }
  const { board } = inState
  const readAt = await $.clock.now()
  // With nothing to send, the check writes no text and leaves the board seen as it is.
  if (describeGoalChangesSent(await readSeenBoard($, sessionId), board, readAt) === undefined) {
    return undefined
  }
  const before = await exchangeSeenBoard($, sessionId, board)
  const sent = describeGoalChangesSent(before, board, readAt)

  return sent === undefined
    ? undefined
    : {
        note: { text: withNotesOnOpenGoals(board, sent.text), line: sent.line },
        before,
        after: board,
      }
}
