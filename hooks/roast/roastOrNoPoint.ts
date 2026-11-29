import type { EngineInterface } from 'claude-code'

import type { JsonTextRead } from '../jsonText'
import type { RoastTry } from './roastActions'
import { RoastNotWrittenCause } from './roastFailure'
import { showRoastFailure } from './roastFailureNotice'
import type { RoastNotWrittenTexts } from './roastFailureNotice'
import {
  ADDRESSEE_OF_ROAST_TAKEOVER_OR_NO_POINT,
  RoastOrNoPointVerdict,
  RoastTakeoverOrNoPointVerdict,
  readRoastOrNoPointReply,
  readRoastTakeoverOrNoPointReply,
} from './roastReply'
import type { RoastAddressee } from './roastReply'
import { RoastShown } from './roastState'
import type { RoastProgressOf } from './roastState'

/**
 * The texts of one kind of roast whose prompt offers RoastOrNoPointVerdict or
 * RoastTakeoverOrNoPointVerdict.
 */
export type RoastOrNoPointTexts = RoastNotWrittenTexts & {
  readonly foundNoPoint: string
  readonly describeNotAskedAgain: (roast: RoastProgressOf<RoastShown.WritingAgain>) => string
}

/**
 * Sends the roast in `roast` with `send`, unless the model found no point, or shows with `texts`
 * why none was written.
 */
export async function useRoastOrNoPoint(
  $: EngineInterface,
  roast: RoastTry,
  texts: RoastOrNoPointTexts,
  send: (text: string) => Promise<void>,
): Promise<void> {
  await useRoastReply($, roast, texts, reply => sendRoastOrNoPointReply($, reply, texts, send))
}

/**
 * Sends the roast in `roast` with `send`, with whom the model wrote it to, unless the model found
 * no point, or shows with `texts` why none was written.
 */
export async function useRoastTakeoverOrNoPoint(
  $: EngineInterface,
  roast: RoastTry,
  texts: RoastOrNoPointTexts,
  send: (text: string, addressee: RoastAddressee) => Promise<void>,
): Promise<void> {
  await useRoastReply($, roast, texts, reply =>
    useReadReply($, reply, readRoastTakeoverOrNoPointReply, texts, async model => {
      switch (model.verdict) {
        case RoastTakeoverOrNoPointVerdict.Roast:
        case RoastTakeoverOrNoPointVerdict.Takeover:
          await send(model.roast, ADDRESSEE_OF_ROAST_TAKEOVER_OR_NO_POINT[model.verdict])
          break
        case RoastTakeoverOrNoPointVerdict.NoPoint:
          $.ui.log(texts.foundNoPoint, { to: 'debug' })
          break
      }
    }),
  )
}

/** Hands the reply in `roast` to `useReply`, or shows with `texts` why the model wrote none. */
async function useRoastReply(
  $: EngineInterface,
  roast: RoastTry,
  texts: RoastOrNoPointTexts,
  useReply: (reply: string) => Promise<void>,
): Promise<void> {
  switch (roast.shown) {
    case RoastShown.Written:
      await useReply(roast.text)
      break
    case RoastShown.WritingAgain:
      $.ui.log(texts.describeNotAskedAgain(roast), { to: 'debug' })
      break
    case RoastShown.NotWritten:
      showRoastFailure($, roast.failure, texts)
      break
  }
}

/**
 * Sends the roast in `reply`, unless it says the model found no point, or shows why it is
 * unreadable.
 */
export async function sendRoastOrNoPointReply(
  $: EngineInterface,
  reply: string,
  texts: RoastOrNoPointTexts,
  send: (text: string) => Promise<void>,
): Promise<void> {
  await useReadReply($, reply, readRoastOrNoPointReply, texts, async model => {
    switch (model.verdict) {
      case RoastOrNoPointVerdict.Roast:
        await send(model.roast)
        break
      case RoastOrNoPointVerdict.NoPoint:
        $.ui.log(texts.foundNoPoint, { to: 'debug' })
        break
    }
  })
}

/** Hands the model that `read` reads from `reply` to `use`, or shows why `reply` is unreadable. */
async function useReadReply<Model>(
  $: EngineInterface,
  reply: string,
  read: (reply: string) => JsonTextRead<Model>,
  texts: RoastNotWrittenTexts,
  use: (model: Model) => Promise<void>,
): Promise<void> {
  const replyRead = read(reply)
  if (!replyRead.isRead) {
    showRoastFailure(
      $,
      { cause: RoastNotWrittenCause.UnreadableReply, reason: replyRead.reason, reply },
      texts,
    )

    return
  }
  await use(replyRead.model)
}
