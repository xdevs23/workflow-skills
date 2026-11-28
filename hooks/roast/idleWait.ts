import { atom, read, update } from 'claude-code'
import type { EngineInterface, MatchedHook, Timer } from 'claude-code'

import { isMainConversation } from '../conversation'
import { messageOf } from '../errorMessage'
import type { EveryEvent } from '../everyEvent'
import { showFailure } from '../failureToast'
import { ofRunningSession } from '../sessionBoundState'
import { readSessionAcceptsPluginPrompts } from '../sessionState'
import { runAfter } from '../timedWork'
import { runAfterEarlierRoasts } from './backgroundRoasts'
import { IDLE_WAIT_MILLISECONDS } from './roastNames'

/** Why the wait of the running session was cancelled. */
export enum IdleWaitCancel {
  /** The user typed a message to the main conversation. */
  UserMessage = 'user message',
  /** Another session runs, after /clear, /resume or a fork. */
  SessionSwitched = 'session switched',
}

/**
 * Work done once the wait after a turn of the main conversation ends. Its functions close over the
 * `$` of the hook that made the work, since the engine passes `$` only to a function named at the
 * call.
 */
export type IdleWaitWork = {
  /** Handles the start of a wait, and returns whether this work runs at its end. */
  start: () => Promise<boolean>
  /** Handles the start of a turn of the main conversation without cancelling the wait. */
  turnStarted?: () => Promise<void>
  /** Handles the cancel of the wait for `cause`. */
  cancel: (cause: IdleWaitCancel) => Promise<void>
  /**
   * Runs at the end of the wait while `isWaitOfSession`, and returns whether it sent the session
   * anything.
   */
  end: (isWaitOfSession: () => boolean) => Promise<boolean>
  /** The toast for a failure of `end` with the message `message`. */
  describeFailure: (message: string) => string
}

/** The works of the wait, in the order in which they run at its end. */
export type IdleWaitWorks = readonly [IdleWaitWork, ...IdleWaitWork[]]

/** When the wait of the session `sessionId` ends. */
export type IdleWaitEnd = { sessionId: string; endsAt: number }

// The end of the wait, stored so the start of the session after a reload of the plugin waits for
// the time left.
const idleWaitEnd = atom({ plugin: 'workflow-skills', key: 'idleWaitEnd' } as const, null)

enum WaitPhase {
  Idle = 'idle',
  Waiting = 'waiting',
  Running = 'running',
  RunningWithRestartQueued = 'running with restart queued',
}

// The number of the wait of the running session, raised by each cancel of the wait and kept across
// turns that do not cancel it, so the works of a wait run until the user types a message or another
// session runs.
let waitNumber = 0

// The timer of the end of the wait of the running session, until it fires.
let pendingEnd: Timer | undefined = undefined

let waitPhase: WaitPhase = WaitPhase.Idle

// When the main conversation last sent a model request, since the prompt cache that a fork reads
// lasts from that request on.
let lastRequestSentAt: number | undefined = undefined

/** Records the time of each model request of the main conversation as the engine sends it. */
export const recordRequestSent: MatchedHook<'turn.step', EveryEvent> = async function* (
  $,
  e,
  next,
) {
  if (isMainConversation(e)) {
    lastRequestSentAt = await $.clock.now()
  }

  return yield* next(e)
}

/**
 * Hands the end of a turn of the main conversation to `works`, and starts a wait where a work of
 * `works` runs at its end and no wait is active. Keeps an active wait running so background turns
 * do not reset the timer or start overlapping roasts.
 */
export async function startIdleWait($: EngineInterface, works: IdleWaitWorks): Promise<void> {
  const isWaitOfSession = checkOfRunningWait()
  const runsAtEnd = await Promise.all(works.map(work => work.start()))
  if (!runsAtEnd.includes(true) || !isWaitOfSession()) {
    return
  }
  await startOrQueueWait($, isWaitOfSession, works)
}

async function startOrQueueWait(
  $: EngineInterface,
  isWaitOfSession: () => boolean,
  works: IdleWaitWorks,
): Promise<void> {
  switch (waitPhase) {
    case WaitPhase.Running:
      waitPhase = WaitPhase.RunningWithRestartQueued
      break
    case WaitPhase.RunningWithRestartQueued:
    case WaitPhase.Waiting:
      break
    case WaitPhase.Idle:
      await endWaitAfter($, isWaitOfSession, works)
      break
  }
}

/**
 * Tells each work of `works` that a turn of the main conversation started, without cancelling the
 * running wait.
 */
export async function notifyTurnStarted(works: IdleWaitWorks): Promise<void> {
  for (const work of works) {
    await work.turnStarted?.()
  }
}

/**
 * The time left until IDLE_WAIT_SECONDS passed since the main conversation last sent a model
 * request, or the whole wait where no request was sent since this module loaded.
 */
async function millisecondsLeftOfWait($: EngineInterface): Promise<number> {
  const now = await $.clock.now()

  return Math.max(IDLE_WAIT_MILLISECONDS - (now - (lastRequestSentAt ?? now)), 0)
}

/**
 * Cancels the wait of the running session for `cause`, and has each work of `works` handle the
 * cancel, in their order.
 */
export async function cancelIdleWait(
  $: EngineInterface,
  cause: IdleWaitCancel,
  works: IdleWaitWorks,
): Promise<void> {
  stopRunningWait()
  if ((await read($, idleWaitEnd)) !== null) {
    await update($, idleWaitEnd, () => null)
  }
  for (const work of works) {
    await work.cancel(cause)
  }
}

/**
 * Has the wait of the running session end as millisecondsLeftOfWait describes, unless a wait is
 * already active, or a turn runs, whose end starts the wait.
 */
export async function restartIdleWait($: EngineInterface, works: IdleWaitWorks): Promise<void> {
  const isWaitOfSession = checkOfRunningWait()
  if (waitPhase === WaitPhase.Running) {
    waitPhase = WaitPhase.RunningWithRestartQueued

    return
  }
  if (
    waitPhase === WaitPhase.Idle &&
    (await readSessionAcceptsPluginPrompts($)) &&
    isWaitOfSession()
  ) {
    await startOrQueueWait($, isWaitOfSession, works)
  }
}

/**
 * Has the wait stored for the running session end at its time, once a reload of the plugin dropped
 * the timer of the wait, where that time is still to come.
 */
export async function resumeIdleWait($: EngineInterface, works: IdleWaitWorks): Promise<void> {
  const isWaitOfSession = checkOfRunningWait()
  const stored = await ofRunningSession($, await read($, idleWaitEnd))
  const now = await $.clock.now()
  if (stored !== null && stored.endsAt > now && waitPhase === WaitPhase.Idle && isWaitOfSession()) {
    waitPhase = WaitPhase.Waiting
    runWorksAfter($, stored.endsAt - now, isWaitOfSession, works)
  }
}

function stopRunningWait(): void {
  waitNumber += 1
  pendingEnd?.cancel()
  pendingEnd = undefined
  waitPhase = WaitPhase.Idle
}

/** Whether the wait of the session is still the wait that ran when this function was called. */
function checkOfRunningWait(): () => boolean {
  const number = waitNumber

  return () => waitNumber === number
}

/**
 * Stores the end of the wait after the remaining wait from lastRequestSentAt, and runs `works` at
 * it, as runWorksAfter describes, while `isWaitOfSession`. A cancel or another caller may have run
 * during the reads before this call.
 */
async function endWaitAfter(
  $: EngineInterface,
  isWaitOfSession: () => boolean,
  works: IdleWaitWorks,
): Promise<void> {
  if (waitPhase !== WaitPhase.Idle || !isWaitOfSession()) {
    return
  }
  waitPhase = WaitPhase.Waiting
  let hasStarted = false
  try {
    const milliseconds = await millisecondsLeftOfWait($)
    const end: IdleWaitEnd = {
      sessionId: await $.session.id(),
      endsAt: (await $.clock.now()) + milliseconds,
    }
    if (isWaitOfSession()) {
      await update($, idleWaitEnd, () => end)
      if (isWaitOfSession()) {
        runWorksAfter($, milliseconds, isWaitOfSession, works)
        hasStarted = true
      }
    }
  } finally {
    if (!hasStarted && isWaitOfSession()) {
      waitPhase = WaitPhase.Idle
    }
  }
}

/**
 * Runs `works` in their order once `milliseconds` passed and every background roast started
 * before ended, as endWaitWith describes.
 */
function runWorksAfter(
  $: EngineInterface,
  milliseconds: number,
  isWaitOfSession: () => boolean,
  works: IdleWaitWorks,
): void {
  pendingEnd?.cancel()
  pendingEnd = runAfter(
    $,
    milliseconds,
    async () => {
      pendingEnd = undefined
      waitPhase = WaitPhase.Running
      let shouldRestart = false
      try {
        if (isWaitOfSession() && (await read($, idleWaitEnd)) !== null) {
          await update($, idleWaitEnd, () => null)
        }
        await runAfterEarlierRoasts(async () => {
          const hasSent = await endWaitWith($, isWaitOfSession, works)
          shouldRestart = !hasSent && waitPhase === WaitPhase.RunningWithRestartQueued
        })
      } finally {
        if (isWaitOfSession()) {
          waitPhase = WaitPhase.Idle
        }
      }
      if (shouldRestart && isWaitOfSession()) {
        await startIdleWait($, works)
      }
    },
    works[0].describeFailure,
  )
}

/**
 * Runs the end of each work of `works` in their order while `isWaitOfSession`, until one sent the
 * session something or failed, and returns whether any work did.
 */
async function endWaitWith(
  $: EngineInterface,
  isWaitOfSession: () => boolean,
  works: readonly IdleWaitWork[],
): Promise<boolean> {
  for (const work of works) {
    if (!isWaitOfSession()) {
      return false
    }
    if (await endWork($, work, isWaitOfSession)) {
      return true
    }
  }

  return false
}

/**
 * Runs the end of `work`, and returns whether it sent the session something. A failure shows with
 * the toast of `work` and counts as sent, so the works after it do not run.
 */
function endWork(
  $: EngineInterface,
  work: IdleWaitWork,
  isWaitOfSession: () => boolean,
): Promise<boolean> {
  return work.end(isWaitOfSession).catch((error: unknown) => {
    showFailure($, work.describeFailure(messageOf(error)))

    return true
  })
}
