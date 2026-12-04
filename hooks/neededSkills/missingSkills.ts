import type { EngineInterface, MatchedHook } from 'claude-code'

import { isMadeByModel } from '../conversation'
import { messageOf } from '../errorMessage'
import type { EveryEvent } from '../everyEvent'
import type { QualifiedSkill } from '../names'
import { changeLoop, readLoop } from './ledgerState'
import { skillsMissingFrom, withLoad } from './loadLedger'
import { skillsNeededBy } from './skillsNeededBy'
import { readSkillText } from './skillText'

/** A skill and its text as the model reads it with a tool result. */
type SkillText = { skill: QualifiedSkill; text: string }

/**
 * Runs the tool call `e`, and appends to its result the text of each skill the call needs and the
 * loop that made the call has not loaded, in the main conversation and in every subagent alike.
 * Only a call made by the model and not denied gets them. A skill whose file cannot be read is left
 * out, and the debug log tells why, so the call goes on as it ran.
 */
export const addMissingSkillsToToolResult: MatchedHook<'tool.call', EveryEvent> = async (
  $,
  e,
  next,
) => {
  const ran = await next(e)
  if (ran.deny !== undefined || !isMadeByModel(next.origin)) {
    return ran
  }
  const call = { tool: e.tool, input: e, isReadOnly: ran.isReadOnly === true }
  const needed = skillsNeededBy({ call, projectRoot: await $.session.root() })
  if (needed.length === 0) {
    return ran
  }
  const sessionId = await $.session.id()
  const missing = skillsMissingFrom(await readLoop($, sessionId, e.agentId), needed)
  if (missing.length === 0) {
    return ran
  }
  const read = await Promise.all(missing.map(skill => readSkillTextOrLog($, skill)))
  const loaded = await recordLoads(
    $,
    sessionId,
    e.agentId,
    read.filter(each => each !== undefined),
  )

  return loaded.length === 0
    ? ran
    : { ...ran, context: [...(ran.context ?? []), ...loaded.map(each => each.text)] }
}

/** The text of `skill`, or undefined when its file cannot be read, which the debug log tells. */
async function readSkillTextOrLog(
  $: EngineInterface,
  skill: QualifiedSkill,
): Promise<SkillText | undefined> {
  try {
    return { skill, text: await readSkillText($, skill) }
  } catch (error: unknown) {
    $.ui.log(`The rules of ${skill} were not added to a tool result: ${messageOf(error)}`, {
      to: 'debug',
    })

    return undefined
  }
}

/**
 * Records the load of each skill of `texts` still missing from the loop of the agent `agentId`, or
 * of the main conversation, and returns those texts. One update does both, so of parallel calls
 * that need a skill only one adds its text.
 */
async function recordLoads(
  $: EngineInterface,
  sessionId: string,
  agentId: string | undefined,
  texts: readonly SkillText[],
): Promise<readonly SkillText[]> {
  let loaded: readonly SkillText[] = []
  await changeLoop($, sessionId, agentId, loop => {
    const missing = skillsMissingFrom(
      loop,
      texts.map(each => each.skill),
    )
    // A retried write runs this again, and its last run decides.
    loaded = texts.filter(each => missing.includes(each.skill))

    return loaded.reduce((changed, each) => withLoad(changed, each.skill), loop)
  })

  return loaded
}
