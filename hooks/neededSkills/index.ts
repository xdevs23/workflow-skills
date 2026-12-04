import type { On } from 'claude-code'

import { EVERY_EVENT } from '../everyEvent'
import { SKILL_TOOL } from '../names'
import {
  forgetCompactedLoads,
  forgetEndedAgent,
  measureContext,
  recordCommandLoad,
  recordSkillLoad,
} from './ledgerHooks'
import { addMissingSkillsToToolResult } from './missingSkills'

/**
 * Registers the hooks that record a ledger of the loads for each loop in the session, and the hook
 * that adds to the result of a tool call the skills the call needs and its loop has not loaded.
 */
export function registerNeededSkills(on: On): void {
  on('turn.step', EVERY_EVENT, measureContext)
  on('tool.call', { tool: SKILL_TOOL }, recordSkillLoad)
  on('prompt.submit', EVERY_EVENT, recordCommandLoad)
  on('tool.call', EVERY_EVENT, addMissingSkillsToToolResult)
  on('turn.complete', EVERY_EVENT, forgetEndedAgent)
  on('session.compact', EVERY_EVENT, forgetCompactedLoads)
}
