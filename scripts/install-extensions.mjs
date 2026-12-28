// Installs the VS Code extensions listed in .vscode/extensions.json. Run it with `yarn install-extensions`.
import { spawnSync } from 'node:child_process'
import { readFileSync } from 'node:fs'

const file = new URL('../.vscode/extensions.json', import.meta.url)
const { recommendations } = JSON.parse(readFileSync(file, 'utf8'))

for (const extension of recommendations) {
  // `code` is the terminal command of VS Code. On Windows it is a .cmd file, which only runs through a shell.
  const result = spawnSync(`code --install-extension ${extension}`, { shell: true, stdio: 'inherit' })

  if (result.status !== 0) {
    console.error(
      `\nCould not install ${extension}. If the "code" command was not found, open VS Code, press Cmd/Ctrl + Shift + P,` +
        '\nrun "Shell Command: Install \'code\' command in PATH" (macOS), open a new terminal and try again.' +
        '\nOr install the extensions in VS Code: open the Extensions panel and search for @recommended.',
    )
    process.exit(1)
  }
}
