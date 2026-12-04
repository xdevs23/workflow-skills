import { readTextArgument } from './matcher'
import type { Matcher, ToolCall } from './matcher'
import { regExpLiteralOf } from '../regExpLiteral'

/**
 * The options that may precede a subcommand of git: `-C <path>`, `-c <key=value>` and
 * `--<name>[=<value>]`.
 */
const GIT_GLOBAL_OPTIONS = String.raw`(?:\s+(?:-[Cc]\s+\S+|--[\w-]+(?:=\S+)?))*`

/** What may stand before a command anywhere in a text: anything but a character of a word. */
const ANY_POSITION = String.raw`(?<![\w-])`

/**
 * Where the shell starts a command: at the start of the text or after an operator such as `&&`,
 * `;`, `|` or `$(`, then after assignments of variables, as in `GIT_PAGER=cat git diff`. \x60 is
 * the backtick, which a template literal cannot hold unescaped.
 */
const COMMAND_POSITION = String.raw`(?:^|[;&|({\n\x60])\s*(?:\w+=\S*\s+)*`

/**
 * Matches a Bash call whose command text runs one of `commands`, each given as its words, such as
 * `git commit`. Any white space separates the words, and the command may follow another, as in
 * `cd app && git commit`, but a word may not run on, as `commit` does in `git commit-tree`. Options
 * of git may precede its subcommand, as in `git -C app commit`. A call that its tool reports as
 * read-only, such as `grep -rn "git commit" skills`, does not run a command.
 */
export function runsCommand(...commands: readonly string[]): Matcher {
  const expressions = commands.map(command => commandExpressionOf(command, ANY_POSITION))

  return ({ call }) => !call.isReadOnly && isCommandIn(call, expressions)
}

/**
 * Matches a Bash call whose command text runs one of `commands` as `runsCommand` reads them, also
 * where the tool reports the call as read-only, such as `git status`. The command stands where the
 * shell starts one, so `grep -rn "git status" skills` does not run it.
 */
export function runsInspectionCommand(...commands: readonly string[]): Matcher {
  const expressions = commands.map(command => commandExpressionOf(command, COMMAND_POSITION))

  return ({ call }) => isCommandIn(call, expressions)
}

/** Whether `call` is a Bash call whose command text one of `expressions` matches. */
function isCommandIn(call: ToolCall, expressions: readonly RegExp[]): boolean {
  const command = readTextArgument(call, ['Bash'], 'command')

  return command !== undefined && expressions.some(expression => expression.test(command))
}

/** The expression of `command`, given as its words, standing where `position` allows. */
function commandExpressionOf(command: string, position: string): RegExp {
  const words = command
    .split(' ')
    .map(word => regExpLiteralOf(word) + (word === 'git' ? GIT_GLOBAL_OPTIONS : ''))
    .join(String.raw`\s+`)

  return new RegExp(String.raw`${position}${words}(?![\w-])`, 'u')
}
