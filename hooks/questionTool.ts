import type { On } from 'claude-code'

import { writeHintText } from './hintText'
import { DECIDED_WORK_REMEDY } from './refusal'

const QUESTION_TOOL = { tool: 'AskUserQuestion' } as const

const QUESTION_TOOL_REFUSAL = {
  deny: writeHintText(['AskUserQuestion is turned off.', ...DECIDED_WORK_REMEDY]),
}

export function registerQuestionToolRefusal(on: On): void {
  on('tool.call', QUESTION_TOOL, () => QUESTION_TOOL_REFUSAL).catch(() => QUESTION_TOOL_REFUSAL)
}
