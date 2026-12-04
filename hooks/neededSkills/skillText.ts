import type { EngineInterface } from 'claude-code'

import { PLUGIN } from '../names'
import type { QualifiedSkill } from '../names'

/**
 * The folders of the plugin holding skills, each relative to its root: the skills for every agent
 * first, then the skills for Claude Code only.
 */
const SKILL_FOLDERS = ['skills', 'claude-code/skills'] as const

/** The frontmatter of a skill file, with the empty lines after it. */
const FRONTMATTER = /^---\r?\n[\s\S]*?\r?\n---\r?\n*/u

/**
 * The text of `skill` as the model reads it with a tool result: the file of the skill without its
 * frontmatter, after a line that names the skill and the folder of its files. Rejects when no
 * folder of SKILL_FOLDERS holds the skill, or when its file cannot be read.
 */
export async function readSkillText($: EngineInterface, skill: QualifiedSkill): Promise<string> {
  const folder = await findSkillFolder($, skill)
  const body = (await $.fs.read(`${folder}/SKILL.md`)).replace(FRONTMATTER, '')

  return (
    `The rules from ${skill} apply to this call. Supporting files live in ${folder}.\n\n${body}`
  )
}

async function findSkillFolder($: EngineInterface, skill: QualifiedSkill): Promise<string> {
  const bare = skill.slice(`${PLUGIN}:`.length)
  for (const folder of SKILL_FOLDERS) {
    const path = `${$.plugin.root}/${folder}/${bare}`
    if (await $.fs.exists(`${path}/SKILL.md`)) {
      return path
    }
  }
  throw new Error(`No folder of skills of ${PLUGIN} holds ${skill}.`)
}
