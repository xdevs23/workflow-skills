import type { EngineInterface } from 'claude-code'

import { HintRoastKept, namesOfHintKinds } from '../hintKind'
import type { HintKind, HintKindName } from '../hintKind'
import { hintKindsNamed } from '../hintKinds'
import { deliverHintNote } from '../hintNoteDelivery'
import { writeHintTextsWithEachStepOnce } from '../hintText'
import { runDetached } from '../timedWork'
import {
  handHintRoastsToWait,
  hasHintRoastOfWaitAmong,
  readHintRoastsOfWait,
  removeHintKindsOfWait,
  removeHintRoastsOfWait,
  takeHintRoasts,
} from './hintRoastQueue'
import type { HintRoastRequest } from './hintRoastQueue'
import type { IdleWaitWork } from './idleWait'
import { forkRoast } from './roastActions'
import type { RoastTry } from './roastActions'
import { HintRoastMissingCause, RoastNotWrittenCause } from './roastFailure'
import type { HintRoastMissing } from './roastFailure'
import { attributeRoastWrittenTo, writeHintRoastPrompt } from './roastPromptTexts'
import {
  ADDRESSEE_OF_ROAST_TAKEOVER_OR_NO_POINT,
  RoastTakeoverOrNoPointVerdict,
  readRoastTakeoverOrNoPointReply,
} from './roastReply'
import { RoastShown } from './roastState'
import {
  describeHintRoastDropped,
  describeHintRoastLost,
  describeHintRoastMissing,
} from './roastTexts'

/** The roast on the hints at the end of turns, attributed to the roaster, or why none came. */
type HintRoast =
  | { isWritten: true; roast: string }
  | { isWritten: false; missing: HintRoastMissing }

/**
 * The roast on hints as work of the idle wait: the end of a turn hands the roasts queued in it to
 * the wait, and one fork writes them all once the wait ended.
 */
export function hintRoastAfterIdleWait($: EngineInterface): IdleWaitWork {
  return {
    start: async () => (await handHintRoastsToWait($)).length > 0,
    turnStarted: async () =>
      logHintRoastsDropped($, await removeHintKindsOfWait($, isKeptUntilTurnStart)),
    cancel: async () => logHintRoastsDropped($, await takeHintRoasts($)),
    end: () => roastHintsAfterWait($),
    describeFailure: describeHintRoastLost,
  }
}

function isKeptUntilTurnStart(name: HintKindName): boolean {
  return hintKindsNamed([name]).some(
    kind => kind.roaster.kept === HintRoastKept.UntilTurnStart,
  )
}

function logHintRoastsDropped($: EngineInterface, dropped: readonly HintRoastRequest[]): void {
  for (const { kinds } of dropped) {
    $.ui.log(describeHintRoastDropped(kinds), { to: 'debug' })
  }
}

/**
 * Has one fork write the roast on every roast of the wait, sends the session the roast as
 * `deliverHintRoast` does, and returns whether it sent a note. A turn started meanwhile does not
 * stop the fork. Where the user sent a message or another session runs once the fork returned,
 * the roasts were dropped, and none goes out. A fork that fails drops the roasts it wrote for.
 */
async function roastHintsAfterWait($: EngineInterface): Promise<boolean> {
  const requests = await readHintRoastsOfWait($)
  if (requests.length === 0) {
    return false
  }
  const ids = new Set(requests.map(request => request.id))
  const isStillQueued = () => hasHintRoastOfWaitAmong($, ids)
  const kinds = hintKindsNamed([...new Set(requests.flatMap(request => request.kinds))])
  const prompt = writeHintRoastPrompt({
    replies: requests.map(request => request.reply),
    tasks: kinds.map(kind => kind.roaster.task),
    hints: writeHintTextsWithEachStepOnce(kinds.map(kind => kind.text)),
  })
  const roast = await forkRoast($, prompt, isStillQueued).catch(async (error: unknown) => {
    await removeHintRoastsOfWait($, ids)
    throw error
  })
  if (!(await isStillQueued())) {
    return false
  }
  await removeHintRoastsOfWait($, ids)
  const sent = deliverHintRoast($, await $.session.id(), kinds, readForkedHintRoast(roast))
  if (sent) {
    const roastedKinds = new Set(namesOfHintKinds(kinds))
    await removeHintKindsOfWait($, kind => roastedKinds.has(kind))
  }

  return sent
}

/**
 * Sends the session `sessionId` the note on `roast`, the roast on the hints of `kinds`, as
 * `runDetached` runs work, so a note that fails shows its own toast. Where the roaster did not
 * write a roast, writes to the debug log why, and sends nothing. Returns whether it sends a note.
 */
function deliverHintRoast(
  $: EngineInterface,
  sessionId: string,
  kinds: readonly HintKind[],
  roast: HintRoast,
): boolean {
  if (!roast.isWritten) {
    $.ui.log(describeHintRoastMissing(roast.missing), { to: 'debug' })

    return false
  }
  const note = () => deliverHintNote($, sessionId, namesOfHintKinds(kinds), [[roast.roast]])
  runDetached($, note, describeHintRoastLost)

  return true
}

function readForkedHintRoast(roast: RoastTry): HintRoast {
  switch (roast.shown) {
    case RoastShown.Written:
      return readHintRoastText(roast.text)
    case RoastShown.NotWritten:
      return missing({ cause: HintRoastMissingCause.NotWritten, failure: roast.failure })
    case RoastShown.WritingAgain:
      // forkRoast stops asking again only once the roasts were dropped, and roastHintsAfterWait
      // reads no roast of dropped roasts.
      throw new Error('The roaster was not asked again while the roasts were still queued.')
  }
}

/**
 * The roast in `reply`, the text of the fork, attributed to the roaster as fits whom the fork wrote
 * it to, unless the fork found no point.
 */
function readHintRoastText(reply: string): HintRoast {
  const read = readRoastTakeoverOrNoPointReply(reply)
  if (!read.isRead) {
    return missing({
      cause: HintRoastMissingCause.NotWritten,
      failure: { cause: RoastNotWrittenCause.UnreadableReply, reason: read.reason, reply },
    })
  }
  switch (read.model.verdict) {
    case RoastTakeoverOrNoPointVerdict.Roast:
    case RoastTakeoverOrNoPointVerdict.Takeover:
      return {
        isWritten: true,
        roast: attributeRoastWrittenTo(
          ADDRESSEE_OF_ROAST_TAKEOVER_OR_NO_POINT[read.model.verdict],
          read.model.roast,
        ),
      }
    case RoastTakeoverOrNoPointVerdict.NoPoint:
      return missing({ cause: HintRoastMissingCause.NoPoint })
  }
}

function missing(cause: HintRoastMissing): HintRoast {
  return { isWritten: false, missing: cause }
}
