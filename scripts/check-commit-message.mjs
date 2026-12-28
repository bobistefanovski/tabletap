// Checks that a commit message follows our convention. Husky runs it on every commit, see .husky/commit-msg.
import { readFileSync } from 'node:fs'

const TYPES = ['feat', 'fix', 'docs', 'chore']

// Git saves the message in a file and gives us its path. Only the first line has to follow the convention.
const [firstLine] = readFileSync(process.argv[2], 'utf8').split('\n')

const followsConvention = new RegExp(`^(${TYPES.join('|')}): \\S`).test(firstLine)
// Git writes these messages itself when you merge or revert.
const isWrittenByGit = /^(Merge|Revert) /.test(firstLine)

if (!followsConvention && !isWrittenByGit) {
  console.error(`
This commit message does not follow our convention:
  ${firstLine}

Start it with a type, a colon and a space, for example:
  feat: add the menu page
  fix: show the right price

Types: ${TYPES.join(', ')}. The README explains them under "Team workflow".
`)
  process.exit(1)
}
