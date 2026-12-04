/** A goal named by G and its number, such as G18. */
const GOAL_REFERENCE = /^G(?<number>[1-9]\d*)$/u

/** A goal named inside a text, as G and its number or as the word goal and its number. */
const GOAL_REFERENCE_IN_TEXT = /\b(?:G|[Gg]oal\s+)(?<number>[1-9]\d*)\b/gu

/** How a goal is named after a command, for argument hints. */
export const GOAL_REFERENCE_PLACEHOLDER = 'G<goal>'

/** The number of the goal that `text` names as G and its number, or undefined for other text. */
export function readGoalReference(text: string): number | undefined {
  const number = GOAL_REFERENCE.exec(text)?.groups?.number

  return number === undefined ? undefined : Number(number)
}

/**
 * The numbers of the goals that `text` names as G and its number, such as G5, or as the word goal
 * and its number, such as Goal 5, each once, in the order they first appear.
 */
export function readGoalReferencesIn(text: string): number[] {
  const numbers = [...text.matchAll(GOAL_REFERENCE_IN_TEXT)].flatMap(({ groups }) =>
    groups?.number === undefined ? [] : [Number(groups.number)],
  )

  return [...new Set(numbers)]
}
