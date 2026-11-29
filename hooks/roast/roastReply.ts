import { readJsonText } from '../jsonText'
import type { JsonTextRead } from '../jsonText'
import { isRecord } from '../pluginStore'

/** The verdicts that the prompt of /roast offers its fork. */
export enum RoastVerdict {
  Roast = 'roast',
  /** The complaint typed by the user is unfounded, so the fork wrote no roast. */
  Refused = 'refused',
}

/** The JSON object that the prompt of /roast asks its fork to reply with. */
export type RoastReply =
  | { verdict: RoastVerdict.Roast; roast: string }
  | { verdict: RoastVerdict.Refused; reason: string }

/** Whom the roaster writes a roast to. */
export enum RoastAddressee {
  /** The assistant that did the work, as "you". */
  Assistant = 'assistant',
  /** An assistant that takes over the task, about the work of "the previous assistant". */
  AssistantTakingOver = 'assistant-taking-over',
}

/** The verdicts that the prompt of the idle roast offers its fork. */
export enum IdleRoastVerdict {
  Roast = 'roast',
  /**
   * The assistant drifted off course, so the fork wrote the roast about the previous assistant,
   * for an assistant that takes over the task.
   */
  Takeover = 'takeover',
  /** No point blocks the work, so the fork wrote no roast. */
  NoBlockingPoint = 'no-blocking-point',
}

/** The verdicts of the idle roast that come with a roast. */
type IdleRoastVerdictWithRoast = IdleRoastVerdict.Roast | IdleRoastVerdict.Takeover

/** The JSON object that the prompt of the idle roast asks its fork to reply with. */
export type IdleRoastReply =
  | { verdict: IdleRoastVerdictWithRoast; roast: string }
  | { verdict: IdleRoastVerdict.NoBlockingPoint }

/** Whom the fork of the idle roast wrote the roast to, by its verdict. */
export const ADDRESSEE_OF_IDLE_ROAST: Record<IdleRoastVerdictWithRoast, RoastAddressee> = {
  [IdleRoastVerdict.Roast]: RoastAddressee.Assistant,
  [IdleRoastVerdict.Takeover]: RoastAddressee.AssistantTakingOver,
}

/**
 * The verdicts that the prompts of the compaction roast and the roast of a subagent offer the
 * model.
 */
export enum RoastOrNoPointVerdict {
  Roast = 'roast',
  /** The transcript proves no point, so the model wrote no roast. */
  NoPoint = 'no-point',
}

/** The JSON object that a prompt offering RoastOrNoPointVerdict asks the model to reply with. */
export type RoastOrNoPointReply =
  | { verdict: RoastOrNoPointVerdict.Roast; roast: string }
  | { verdict: RoastOrNoPointVerdict.NoPoint }

/** The verdicts that the prompts of the roast on hints and the self-check offer the model. */
export enum RoastTakeoverOrNoPointVerdict {
  Roast = 'roast',
  /**
   * The assistant drifted off course, so the model wrote the roast about the previous assistant,
   * for an assistant that takes over the task.
   */
  Takeover = 'takeover',
  /** The transcript proves no point, so the model wrote no roast. */
  NoPoint = 'no-point',
}

/** The verdicts of RoastTakeoverOrNoPointVerdict that come with a roast. */
type RoastTakeoverOrNoPointVerdictWithRoast =
  | RoastTakeoverOrNoPointVerdict.Roast
  | RoastTakeoverOrNoPointVerdict.Takeover

/**
 * The JSON object that a prompt offering RoastTakeoverOrNoPointVerdict asks the model to reply
 * with.
 */
export type RoastTakeoverOrNoPointReply =
  | { verdict: RoastTakeoverOrNoPointVerdictWithRoast; roast: string }
  | { verdict: RoastTakeoverOrNoPointVerdict.NoPoint }

/** Whom the model wrote the roast to, by its verdict. */
export const ADDRESSEE_OF_ROAST_TAKEOVER_OR_NO_POINT: Record<
  RoastTakeoverOrNoPointVerdictWithRoast,
  RoastAddressee
> = {
  [RoastTakeoverOrNoPointVerdict.Roast]: RoastAddressee.Assistant,
  [RoastTakeoverOrNoPointVerdict.Takeover]: RoastAddressee.AssistantTakingOver,
}

export function readRoastReply(text: string): JsonTextRead<RoastReply> {
  return readJsonText(text, toRoastReply)
}

export function readIdleRoastReply(text: string): JsonTextRead<IdleRoastReply> {
  return readJsonText(text, value =>
    toRoastOrNoneReply(
      value,
      [IdleRoastVerdict.Roast, IdleRoastVerdict.Takeover],
      IdleRoastVerdict.NoBlockingPoint,
    ),
  )
}

export function readRoastOrNoPointReply(text: string): JsonTextRead<RoastOrNoPointReply> {
  return readJsonText(text, value =>
    toRoastOrNoneReply(value, [RoastOrNoPointVerdict.Roast], RoastOrNoPointVerdict.NoPoint),
  )
}

export function readRoastTakeoverOrNoPointReply(
  text: string,
): JsonTextRead<RoastTakeoverOrNoPointReply> {
  return readJsonText(text, value =>
    toRoastOrNoneReply(
      value,
      [RoastTakeoverOrNoPointVerdict.Roast, RoastTakeoverOrNoPointVerdict.Takeover],
      RoastTakeoverOrNoPointVerdict.NoPoint,
    ),
  )
}

/** `value` as a reply to /roast, or undefined for a value of another shape or with empty text. */
function toRoastReply(value: unknown): RoastReply | undefined {
  if (!isRecord(value)) {
    return undefined
  }
  const roast = readWrittenText(value.roast)
  const reason = readWrittenText(value.reason)
  if (value.verdict === RoastVerdict.Roast && roast !== undefined) {
    return { verdict: value.verdict, roast }
  }
  if (value.verdict === RoastVerdict.Refused && reason !== undefined) {
    return { verdict: value.verdict, reason }
  }

  return undefined
}

/**
 * `value` as a reply with one of `roastVerdicts` and a roast, or with the verdict `noneVerdict`
 * alone, or undefined for a value of another shape.
 */
function toRoastOrNoneReply<RoastVerdictOf extends string, NoneVerdictOf extends string>(
  value: unknown,
  roastVerdicts: readonly RoastVerdictOf[],
  noneVerdict: NoneVerdictOf,
): { verdict: RoastVerdictOf; roast: string } | { verdict: NoneVerdictOf } | undefined {
  if (!isRecord(value)) {
    return undefined
  }
  const roast = readWrittenText(value.roast)
  const roastVerdict = roastVerdicts.find(verdict => verdict === value.verdict)
  if (roastVerdict !== undefined && roast !== undefined) {
    return { verdict: roastVerdict, roast }
  }
  if (value.verdict === noneVerdict) {
    return { verdict: noneVerdict }
  }

  return undefined
}

/** The trimmed text in `value`, or undefined for a value that is not text or has only spaces. */
function readWrittenText(value: unknown): string | undefined {
  if (typeof value !== 'string') {
    return undefined
  }
  const text = value.trim()

  return text === '' ? undefined : text
}
