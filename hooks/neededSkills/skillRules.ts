import { VISUAL_DECISIONS_SKILL, skillName } from '../names'
import type { QualifiedSkill } from '../names'
import { allOf } from './allOf'
import type { Matcher } from './matcher'
import { opensFile } from './opensFile'
import { runsCommand, runsInspectionCommand } from './runsCommand'

/** A row of the rule table: the tool calls it matches and the skills they need loaded. */
export type SkillRule = {
  when: Matcher
  skills: readonly QualifiedSkill[]
}

const WRITING_CODE = skillName('writing-code')
const COMMIT_MESSAGES = skillName('commit-messages')
const OPENS_HTML = opensFile({ names: ['*.html'] })

function codeIn(languageSkill: QualifiedSkill, ...names: readonly string[]): SkillRule {
  return { when: opensFile({ names }), skills: [WRITING_CODE, languageSkill] }
}

/** The rule table. Every row that matches a tool call applies to it. */
export const SKILL_RULES: readonly SkillRule[] = [
  codeIn(skillName('writing-kotlin'), '*.kt', '*.kts'),
  codeIn(skillName('writing-java'), '*.java'),
  codeIn(skillName('writing-rust'), '*.rs'),
  codeIn(skillName('writing-typescript'), '*.ts', '*.tsx'),
  codeIn(skillName('writing-python'), '*.py'),
  codeIn(skillName('writing-go'), '*.go'),
  codeIn(skillName('writing-c-cpp'), '*.c', '*.h', '*.cpp', '*.hpp'),
  codeIn(skillName('writing-nix'), '*.nix'),
  { when: runsCommand('git commit', 'git add'), skills: [COMMIT_MESSAGES] },
  { when: runsInspectionCommand('git status', 'git diff'), skills: [COMMIT_MESSAGES] },
  { when: opensFile({ names: ['TODO.md'] }), skills: [skillName('todo-md')] },
  {
    when: opensFile({
      names: ['strings.xml'],
      folders: ['i18n', 'l10n', 'locales', 'translations'],
    }),
    skills: [skillName('copywriting'), skillName('writing-product-text')],
  },
  {
    when: opensFile({
      names: ['*.test.*', '*_test.*', '*Test.kt', '*Test.java'],
      folders: ['tests'],
    }),
    skills: [skillName('writing-tests')],
  },
  {
    when: opensFile({
      names: [
        'flake.nix',
        'package.json',
        'Cargo.toml',
        'build.gradle*',
        'settings.gradle*',
        'gradle.properties',
        'pom.xml',
        'Android.bp',
        'CMakeLists.txt',
        'Makefile',
        '*.mk',
        'meson.build',
        'tsconfig*.json',
        'eslint.config.*',
        '.eslintrc*',
        'pyproject.toml',
        'setup.cfg',
        'ruff.toml',
        'mypy.ini',
        '.golangci.y*ml',
        '.clang-tidy',
        'detekt*.yml',
        'lint.xml',
        'lint-baseline.xml',
        'detekt-baseline.xml',
        'clippy.toml',
        'Dockerfile',
      ],
    }),
    skills: [skillName('changing-the-build')],
  },
  {
    when: allOf(OPENS_HTML, opensFile({ folders: ['specs'] })),
    skills: [VISUAL_DECISIONS_SKILL],
  },
  {
    when: allOf(OPENS_HTML, opensFile({ folders: ['drafts'] })),
    skills: [skillName('design-drafts')],
  },
  {
    when: runsCommand('gh pr create', 'gh pr edit'),
    skills: [skillName('pull-request')],
  },
  {
    when: runsCommand('gh pr comment', 'gh issue comment'),
    skills: [skillName('pr-comment-replies')],
  },
  { when: runsCommand('git push'), skills: [skillName('hygiene')] },
]
