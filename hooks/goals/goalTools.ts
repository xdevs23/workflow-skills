import type {
  Caught,
  EngineInterface,
  Frozen,
  MatchedHook,
  ToolCallInput,
  ToolCallResult,
  ToolSpec,
} from 'claude-code'

import { isMainConversation } from '../conversation'
import { denyFailedHook, denyFailedUse } from '../hookFailure'
import type { ToolArguments } from '../inputs'
import { logSentLine } from '../sendToModel'
import { Outcome } from './board'
import type {
  AttachRefused,
  Changed,
  DetachRefused,
  MarkRefused,
  Unchanged,
  UnmarkRefused,
} from './board'
import { describeStoreFailure } from './boardStore'
import type { Failed } from './boardStore'
import { MarkRemover } from './doneMark'
import {
  attachTodoInSession,
  detachTodoInSession,
  markGoalDoneInSession,
  readBoardOfSession,
  removeDoneMarkInSession,
} from './goalActions'
import {
  ATTACH_TODO,
  ATTACH_TODO_TOOL,
  DETACH_TODO,
  DETACH_TODO_TOOL,
  LIST_GOALS,
  LIST_GOALS_TOOL,
  MARK_GOAL_DONE,
  MARK_GOAL_DONE_TOOL,
  UNMARK_GOAL_DONE,
  UNMARK_GOAL_DONE_TOOL,
} from './goalNames'
import { describeGoalChangesSent } from './goalReminders'
import { exchangeSeenBoard } from './goalState'
import {
  ATTACH_PROBLEMS,
  ATTACH_TODO_SCHEMA,
  DETACH_PROBLEMS,
  DETACH_TODO_SCHEMA,
  InputOutcome,
  MARK_GOAL_DONE_SCHEMA,
  UNMARK_GOAL_DONE_SCHEMA,
  readGoalInput,
  readMarkInput,
  readTodoInput,
} from './goalToolInputs'
import type { GoalInput, MarkInput, TodoInput, ToolInput } from './goalToolInputs'
import {
  ATTACH_TODO_DESCRIPTION,
  DETACH_TODO_DESCRIPTION,
  GOAL_TOOLS_SUBJECT,
  LIST_GOALS_DESCRIPTION,
  MARK_GOAL_DONE_DESCRIPTION,
  MARK_SUBAGENT_DENIAL,
  SUBAGENT_DENIAL,
  UNMARK_GOAL_DONE_DESCRIPTION,
  describeAttached,
  describeDetached,
  describeGoals,
  describeMarkRemovedForModel,
  describeMarkedDone,
  describeRefusal,
  withNotesOnOpenGoals,
} from './goalToolTexts'
import { readEntryNumber } from '../todoEntry'
import type { EntryNumber } from '../todoEntry'
import { readEntryHeading } from './todoEntry'
import type { TodoEntry } from './todoEntry'

/** The tools by which the model lists the goals, attaches entries to them and marks them done. */
export const GOAL_TOOL_SPECS: readonly ToolSpec[] = [
  { name: LIST_GOALS, description: LIST_GOALS_DESCRIPTION, isDeferred: false },
  {
    name: ATTACH_TODO,
    description: ATTACH_TODO_DESCRIPTION,
    inputSchema: ATTACH_TODO_SCHEMA,
    isDeferred: false,
  },
  {
    name: DETACH_TODO,
    description: DETACH_TODO_DESCRIPTION,
    inputSchema: DETACH_TODO_SCHEMA,
    isDeferred: false,
  },
  {
    name: MARK_GOAL_DONE,
    description: MARK_GOAL_DONE_DESCRIPTION,
    inputSchema: MARK_GOAL_DONE_SCHEMA,
    isDeferred: false,
  },
  {
    name: UNMARK_GOAL_DONE,
    description: UNMARK_GOAL_DONE_DESCRIPTION,
    inputSchema: UNMARK_GOAL_DONE_SCHEMA,
    isDeferred: false,
  },
]

/**
 * How a tool of the main conversation that changes a goal reads its input and describes its
 * change.
 */
type GoalChangeTool<Input> = {
  subagentDenial: string
  readInput: (args: ToolArguments) => ToolInput<Input>
  describeDone: (input: Input) => string
}

/** The outcomes of a change made by a goal tool. */
type ToolChange =
  | Changed
  | Unchanged
  | AttachRefused
  | DetachRefused
  | MarkRefused
  | UnmarkRefused
  | Failed

const ATTACHING: GoalChangeTool<TodoInput<TodoEntry>> = {
  subagentDenial: SUBAGENT_DENIAL,
  readInput: args => readTodoInput(args, readEntryHeading, ATTACH_PROBLEMS),
  describeDone: ({ goal, todo }) => describeAttached(goal, todo),
}

const DETACHING: GoalChangeTool<TodoInput<EntryNumber>> = {
  subagentDenial: SUBAGENT_DENIAL,
  readInput: args => readTodoInput(args, readEntryNumber, DETACH_PROBLEMS),
  describeDone: ({ goal, todo }) => describeDetached(goal, todo),
}

const MARKING: GoalChangeTool<MarkInput> = {
  subagentDenial: MARK_SUBAGENT_DENIAL,
  readInput: readMarkInput,
  describeDone: ({ goal }) => describeMarkedDone(goal),
}

const UNMARKING: GoalChangeTool<GoalInput> = {
  subagentDenial: MARK_SUBAGENT_DENIAL,
  readInput: readGoalInput,
  describeDone: ({ goal }) => describeMarkRemovedForModel(goal),
}

// A subagent reads the goals too, so it can check its work against them. It works on a task of its
// own, so only the main conversation gets the notes on open goals and counts the board as seen.
// Seen here, the board is not sent again as a prompt of its own at the end of the turn.
export const listGoals: MatchedHook<'tool.call', { tool: typeof LIST_GOALS_TOOL }> = async (
  $,
  e,
) => {
  const sessionId = await $.session.id()
  const read = await readBoardOfSession($, sessionId)
  if (read.outcome !== Outcome.Read) {
    return denyFailedUse($, GOAL_TOOLS_SUBJECT, read.failure)
  }
  const { board } = read
  const readAt = await $.clock.now()
  const listed = describeGoals(board, readAt)
  if (!isMainConversation(e)) {
    return { result: listed }
  }
  const result = withNotesOnOpenGoals(board, listed)
  const seenBefore = await exchangeSeenBoard($, sessionId, board)
  // A model that saw no board before is told of no change, since the list holds every open goal.
  const changes =
    seenBefore === null ? undefined : describeGoalChangesSent(seenBefore, board, readAt)
  if (changes === undefined) {
    return { result }
  }
  logSentLine($, changes.line)

  return { result, context: [changes.text] }
}

export const attachTodo: MatchedHook<'tool.call', { tool: typeof ATTACH_TODO_TOOL }> = ($, e) =>
  changeGoalByTool($, e, ATTACHING, (sessionId, { goal, todo }) =>
    attachTodoInSession($, sessionId, goal, todo),
  )

export const detachTodo: MatchedHook<'tool.call', { tool: typeof DETACH_TODO_TOOL }> = ($, e) =>
  changeGoalByTool($, e, DETACHING, (sessionId, { goal, todo }) =>
    detachTodoInSession($, sessionId, goal, todo),
  )

export const markGoalDone: MatchedHook<'tool.call', { tool: typeof MARK_GOAL_DONE_TOOL }> = (
  $,
  e,
) =>
  changeGoalByTool($, e, MARKING, (sessionId, { goal, evidence }) =>
    markGoalDoneInSession($, sessionId, goal, evidence),
  )

export const unmarkGoalDone: MatchedHook<'tool.call', { tool: typeof UNMARK_GOAL_DONE_TOOL }> = (
  $,
  e,
) =>
  changeGoalByTool($, e, UNMARKING, (sessionId, { goal }) =>
    removeDoneMarkInSession($, sessionId, goal, { removedBy: MarkRemover.Model }),
  )

/** Denies the call of a goal tool whose hook failed, such as by running out of time. */
export function denyGoalToolFailure(
  $: EngineInterface,
  _e: Frozen<ToolCallInput>,
  next: Caught,
): ToolCallResult {
  return denyFailedHook($, GOAL_TOOLS_SUBJECT, next.error)
}

/**
 * Changes a goal with `change` for a call of the main conversation whose input `tool` reads, and
 * returns what the model is told of the outcome.
 */
async function changeGoalByTool<Input>(
  $: EngineInterface,
  e: Frozen<ToolCallInput>,
  tool: GoalChangeTool<Input>,
  change: (sessionId: string, input: Input) => Promise<ToolChange>,
): Promise<ToolCallResult> {
  if (!isMainConversation(e)) {
    return { deny: tool.subagentDenial }
  }
  const read = tool.readInput(e)
  if (read.outcome !== InputOutcome.Valid) {
    return { deny: read.problem }
  }
  const changed = await change(await $.session.id(), read.input)
  switch (changed.outcome) {
    case Outcome.Changed:
    case Outcome.Unchanged:
      return { result: withNotesOnOpenGoals(changed.board, tool.describeDone(read.input)) }
    case Outcome.Refused:
      return { deny: describeRefusal(changed) }
    case Outcome.Failed:
      return denyFailedUse($, GOAL_TOOLS_SUBJECT, describeStoreFailure(changed))
  }
}
