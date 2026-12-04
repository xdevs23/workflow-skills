import type { EngineInterface } from 'claude-code'

import { readEntryHeading } from './goals/todoEntry'
import type { TodoEntry } from './goals/todoEntry'
import { EntryState } from './todoEntry'
import type { EntryNumber } from './todoEntry'

const ENTRY_HEADING_MARKS = /^#{3,} /u

/** The line under the heading of an entry that gives the path of its draft. */
const DRAFT_LINE = /^Draft: (?<path>\S.*?)\s*$/u

/** The draft of an entry in TODO.md, by its path relative to the repository. */
export type EntryDraft = { entry: EntryNumber; path: string }

export async function readEntriesInTodoFile(
  $: EngineInterface,
  project: string,
): Promise<TodoEntry[]> {
  return (await readTodoFileLines($, project)).flatMap(line => readHeadingLine(line) ?? [])
}

export async function hasEntryInTodoFile(
  $: EngineInterface,
  project: string,
  entry: EntryNumber,
): Promise<boolean> {
  return (await readEntriesInTodoFile($, project)).some(todo => todo.number === entry)
}

/** The drafts that the `Draft:` lines in TODO.md give, each for the entry it stands under. */
export async function readDraftsInTodoFile(
  $: EngineInterface,
  project: string,
): Promise<EntryDraft[]> {
  const drafts: EntryDraft[] = []
  let entry: EntryNumber | undefined = undefined
  for (const line of await readTodoFileLines($, project)) {
    const path = DRAFT_LINE.exec(line)?.groups?.path
    if (ENTRY_HEADING_MARKS.test(line)) {
      entry = readHeadingLine(line)?.number
    } else if (entry !== undefined && path !== undefined) {
      drafts.push({ entry, path })
    }
  }

  return drafts
}

/** The lines of TODO.md in `project`, none when the project has no such file. */
async function readTodoFileLines($: EngineInterface, project: string): Promise<string[]> {
  const path = `${project}/TODO.md`

  return (await $.fs.exists(path)) ? (await $.fs.read(path)).split('\n') : []
}

/** The entry whose heading `line` is, or undefined for any other line. */
function readHeadingLine(line: string): TodoEntry | undefined {
  return ENTRY_HEADING_MARKS.test(line)
    ? readEntryHeading(removeEntryState(line.replace(ENTRY_HEADING_MARKS, '')))
    : undefined
}

function removeEntryState(heading: string): string {
  const marker = Object.values(EntryState)
    .map(state => ` - ${state}`)
    .find(each => heading.endsWith(each))

  return marker === undefined ? heading : heading.slice(0, -marker.length)
}
