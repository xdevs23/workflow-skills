import type { On } from 'claude-code'

import { readAgentModeInState } from './agentMode/agentModeState'
import { AgentMode } from './agentMode/agentModeNames'
import { isMainConversation } from './conversation'
import { writeHintText } from './hintText'
import { DECIDED_WORK_REMEDY } from './refusal'

const QUESTION_TOOL = { tool: 'AskUserQuestion' } as const

const QUESTION_TOOL_REFUSAL = {
  deny: writeHintText(['AskUserQuestion is turned off.', ...DECIDED_WORK_REMEDY]),
}

/** Whether the main conversation may ask the user with AskUserQuestion in each agent mode. */
const ALLOWS_QUESTION_TOOL: Record<AgentMode, boolean> = {
  [AgentMode.Single]: true,
  [AgentMode.Orchestrator]: false,
  [AgentMode.Swarm]: false,
}

export function registerQuestionToolRefusal(on: On): void {
  on('tool.call', QUESTION_TOOL, async ($, e, next) =>
    isMainConversation(e) && ALLOWS_QUESTION_TOOL[await readAgentModeInState($)]
      ? next(e)
      : QUESTION_TOOL_REFUSAL,
  ).catch(() => QUESTION_TOOL_REFUSAL)
}
