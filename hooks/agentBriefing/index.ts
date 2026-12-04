import type { On } from 'claude-code'

import { BRIEFED_AGENTS, briefSpawnedAgent } from './briefing'

/**
 * Registers the hook that appends to the prompt of an agent of this plugin about to start what is
 * recorded for its work.
 */
export function registerAgentBriefing(on: On): void {
  on('agent.spawn', BRIEFED_AGENTS, briefSpawnedAgent)
}
