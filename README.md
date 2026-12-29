# TableTap

TableTap helps restaurants take orders without paper menus. Restaurant owners build a menu and invite their staff, guests scan the QR code on their table and order from their phone, and the kitchen follows the orders on a live screen.

We're building this in a student mentorship program at FIKT Bitola. Never used any of these tools before? That's fine, you'll learn them as you go. This guide walks you through everything.

## Quick start

You need [Git](https://git-scm.com/downloads/) and [nvm](https://github.com/nvm-sh/nvm) first. If this is all new to you, or you're on Windows, use [Getting started](#getting-started) instead. It's the same thing, but with explanations.

**1. Clone the project and open its folder.**

```bash
git clone https://github.com/bobistefanovski/tabletap.git
```

```bash
cd tabletap
```

**2. Set up Node and Yarn.** You do this once per computer.

```bash
nvm install
```

```bash
corepack enable
```

**3. Install the packages and start the app.**

```bash
yarn install
```

```bash
yarn dev
```

Open <http://localhost:3000>. That's it. Next time you only need the last command.

## Contents

- [Quick start](#quick-start)
- [Tech stack](#tech-stack)
- [Prerequisites](#prerequisites)
- [Getting started](#getting-started)
- [Scripts](#scripts)
- [Project structure](#project-structure)
- [How the app works](#how-the-app-works)
- [Environment variables](#environment-variables)
- [Team workflow](#team-workflow)
- [Code conventions](#code-conventions)
- [Troubleshooting](#troubleshooting)
- [Learning resources](#learning-resources)

## Tech stack

| Technology | What we use it for | Docs |
| --- | --- | --- |
| Next.js | The framework: pages, routing and our API | [nextjs.org/docs](https://nextjs.org/docs) |
| React | Building the user interface from components | [react.dev](https://react.dev) |
| TypeScript | JavaScript with types, so the editor finds mistakes early | [typescriptlang.org/docs](https://www.typescriptlang.org/docs/) |
| Redux Toolkit and RTK Query | Fetching data from our API and keeping it in a cache | [RTK Query overview](https://redux.js.org/toolkit/rtk-query/overview) |
| SCSS Modules | Styling, with class names that belong to one component | [sass-lang.com](https://sass-lang.com/documentation/) |
| Zod | Checking that data has the right shape | [zod.dev](https://zod.dev) |
| Biome | Finding mistakes in the code (linting) and formatting it | [biomejs.dev](https://biomejs.dev) |
| Playwright | Tests that use the app in a real browser | [playwright.dev](https://playwright.dev) |
| Neon Postgres | The database (planned, not connected yet) | [neon.com/docs](https://neon.com/docs) |
| Vercel | Hosting, and a preview link for every pull request | [vercel.com/docs](https://vercel.com/docs) |
| Husky | Running our checks when you commit and push | [typicode.github.io/husky](https://typicode.github.io/husky/) |
| Yarn | Installing packages and running scripts | [yarnpkg.com](https://yarnpkg.com) |

## Prerequisites

You only have to install these once.

### Git

Download it from [git-scm.com](https://git-scm.com/downloads/).

### Node.js 24

Node.js runs JavaScript outside the browser. We install it with **nvm**, a tool that lets you have several Node versions and switch between them. The exact version for this project is in the [`.nvmrc`](./.nvmrc) file.

- **macOS and Linux**: install [nvm](https://github.com/nvm-sh/nvm). It reads `.nvmrc` for you.
- **Windows**: install [nvm-windows](https://github.com/nvm-windows/nvm). It doesn't read `.nvmrc`, so you type the version yourself.

Don't run any nvm commands yet. We'll do that in [Getting started](#getting-started), once you have the project.

### Yarn

**Don't install Yarn yourself**, not with npm and not with an installer. Node 24 comes with **Corepack**, a small tool that picks the right Yarn version for each project. Ours is already in the repo, in `.yarn/releases`, so we all use exactly the same one. You just have to turn Corepack on, and there's a step for that below.

## Getting started

### 1. Clone the project

```bash
git clone https://github.com/bobistefanovski/tabletap.git
```

### 2. Go into the project folder

```bash
cd tabletap
```

### 3. Install and use the right Node version

On macOS and Linux:

```bash
nvm install
```

```bash
nvm use
```

On Windows:

```bash
nvm install 24.24.0
```

```bash
nvm use 24.24.0
```

### 4. Turn on Corepack

You do this once for each Node version you install. On Windows, open the terminal with **Run as administrator** for this command.

```bash
corepack enable
```

### 5. Install the packages

```bash
yarn install
```

You'll see a warning that `@parcel/watcher` "lists build scripts". You can ignore it. We block install scripts on purpose, and the package works fine without its own.

### 6. Create your environment file

On Windows, use PowerShell or Git Bash for this command.

```bash
cp .env.example .env.local
```

### 7. Start the app

```bash
yarn dev
```

Open <http://localhost:3000>. You should see the app name, some sample content and, at the bottom, "Server status: ok". Try changing some text in `src/app/page.tsx` and save: the page updates by itself. To stop the app, press `Ctrl + C` in the terminal.

### 8. Set up VS Code

When you open the project in VS Code, it offers to install the recommended extensions. Click **Install**. If you missed the message, this command installs them all:

```bash
yarn install-extensions
```

| Extension | What it does |
| --- | --- |
| Biome | Shows mistakes while you type, and formats your code every time you save |
| EditorConfig | Uses the same spaces and line endings for everybody |
| CSS Modules | Suggests class names when you type `styles.` |
| Pretty TypeScript Errors | Makes long TypeScript errors easier to read |
| Error Lens | Shows errors next to the line they are on |
| Playwright Test | Runs the browser tests from the editor |
| GitHub Pull Requests | Opens and reviews pull requests without leaving VS Code |

## Scripts

All scripts are in [`package.json`](./package.json). Run them in the project folder.

### While you work

Start the app on your computer:

```bash
yarn dev
```

Format the code and fix what can be fixed safely:

```bash
yarn format
```

### Before every push

Run linting and the type check together. CI runs this too:

```bash
yarn check
```

Or run them one at a time. Linting looks for mistakes and wrong formatting, and changes nothing:

```bash
yarn lint
```

The type check looks for TypeScript errors:

```bash
yarn typecheck
```

### Browser tests

Download the test browser. You do this once, and again after a Playwright update:

```bash
yarn playwright install chromium
```

Build the app and test it in that browser:

```bash
yarn test:e2e
```

Watch the tests run, step by step:

```bash
yarn test:e2e --ui
```

### Production build

Build the version of the app that users get:

```bash
yarn build
```

Start it. Run the build first:

```bash
yarn start
```

### Editor

Install the recommended VS Code extensions:

```bash
yarn install-extensions
```

## Project structure

```text
tabletap/
├── .github/                    # Settings for GitHub
│   ├── workflows/ci.yml        # The checks that run on every pull request
│   ├── CODEOWNERS              # Who must review which files
│   └── pull_request_template.md
├── .husky/                     # Checks that git runs when you commit and push
├── .vscode/                    # VS Code settings and recommended extensions
├── .yarn/releases/             # The Yarn version of this project
├── e2e/                        # Playwright tests
├── scripts/                    # Small helper scripts
├── src/
│   ├── app/                    # Pages and API: folders become URLs
│   │   ├── api/health/route.ts # Route Handler: GET /api/health
│   │   ├── globals.scss        # Styles for the whole app
│   │   ├── layout.tsx          # Wraps every page
│   │   └── page.tsx            # The home page
│   ├── components/             # React components, one folder for each
│   ├── data/                   # Placeholder content for the home page
│   ├── store/
│   │   ├── api.ts              # RTK Query: every request the frontend can send
│   │   ├── store.ts            # Creates the Redux store
│   │   └── StoreProvider.tsx   # Makes the store available to all components
│   ├── types/                  # Types that the frontend and the API share
│   └── env.ts                  # Checks the environment variables
├── .env.example                # The list of environment variables, without real values
├── .nvmrc                      # The Node version
├── .yarnrc.yml                 # Yarn settings
├── AGENTS.md                   # Instructions for AI coding tools
├── biome.json                  # Linting and formatting rules
├── next.config.ts              # Next.js settings
├── playwright.config.ts        # Browser test settings
└── vercel.json                 # Vercel settings: skips the build when only Markdown files changed
```

In an import, `@/` means the `src` folder: `@/store/api` is `src/store/api.ts`.

## How the app works

Once you get this part, the rest of the code will make sense. Every feature follows the same path, from the screen to the database and back:

```text
Component  →  RTK Query hook  →  Route Handler  →  Database
(browser)     (browser)          (server)          (server)
```

1. A **component** needs data, so it calls an RTK Query hook.
2. **RTK Query** sends a request to our API and remembers the answer. It also tells the component if the request is loading or has failed.
3. A **Route Handler** gets the request on the server. It checks the input and the permissions, then talks to the database.
4. The answer goes back the same way, and the component shows it.

The browser never talks to the database directly, because everything in the browser can be read and changed by the user.

The content on the home page is invented placeholder data from [`src/data/sampleMenu.ts`](./src/data/sampleMenu.ts). Replace it when you have real data.

There's one small working example in the project, without the database step. The best way to understand it is to open these files in this order:

1. [`src/components/HealthStatus/HealthStatus.tsx`](./src/components/HealthStatus/HealthStatus.tsx): the component, with its loading and error states
2. [`src/store/api.ts`](./src/store/api.ts): the `getHealth` endpoint, which creates the `useGetHealthQuery` hook
3. [`src/app/api/health/route.ts`](./src/app/api/health/route.ts): the Route Handler that answers

While the app is running, you can also open <http://localhost:3000/api/health> to see the answer of the Route Handler.

## Environment variables

Environment variables are settings that live outside the code, such as passwords. Your own values go in `.env.local`, which git ignores. Restart the app after you change them.

If you don't have a `.env.local` file yet, create it from the example:

```bash
cp .env.example .env.local
```

| Variable | Required | What it is |
| --- | --- | --- |
| `DATABASE_URL` | Not yet | The connection string of the Neon Postgres database. It starts with `postgresql://` |

The app checks the variables when it starts, in [`src/env.ts`](./src/env.ts), and stops with a clear message if one is wrong. When you add a variable, add it in `src/env.ts`, in `.env.example` and in this table.

**Never commit a real password or key.** This repository is public, so anybody can read it. If it happens anyway, tell a mentor right away. The key has to be replaced, because deleting it from the code doesn't remove it from the git history.

## Team workflow

Nobody pushes to `main`. Every change goes through a pull request (PR).

### How we name things

Branches, commits and PR titles all start with a type, so everybody can see at a glance what a change is about. There are only four:

| Type | Use it for |
| --- | --- |
| `feat` | Something new |
| `fix` | A bug |
| `docs` | The README and other text |
| `chore` | Setup, packages and settings |

After the type, say what the change does, in a few words. Branches use a slash (`feat/menu-page`), commits and PR titles use a colon and a space (`feat: add the menu page`). This is a short version of [Conventional Commits](https://www.conventionalcommits.org), which many teams use.

Git checks your commit messages for you. If one doesn't follow the convention, the commit stops and you see an example.

### 1. Start from the newest `main`

```bash
git switch main
```

```bash
git pull
```

### 2. Create a branch

For something new, start the name with `feat/`:

```bash
git switch -c feat/menu-page
```

For a bug, start it with `fix/`:

```bash
git switch -c fix/wrong-price
```

### 3. Commit your work

Make small commits. Start the message with the type:

```bash
git add .
```

```bash
git commit -m "feat: add the menu page"
```

For a bug:

```bash
git commit -m "fix: show the right price"
```

### 4. Check it and push

Git runs this check on every push too, but it's quicker to find a problem before you push:

```bash
yarn check
```

This pushes the branch you're on, so you don't have to type its name:

```bash
git push -u origin HEAD
```

### 5. Open a pull request early

Don't wait until it's perfect. Open it on GitHub as a **draft** while you're still working, so the others can see it and help. Mark it as ready when you want a review.

Give the PR a title like a commit message, for example `feat: add the menu page`. All your commits become one when the PR is merged, and the title is what the others will see in the history.

### 6. Get it merged

- **CI must pass.** GitHub checks the code, builds the app and runs the browser tests.
- **Open the Vercel preview link** that appears in the PR. It's your version of the app, online. Test your change there.
- **A teammate reviews it.** For important files, which are listed in `.github/CODEOWNERS`, a mentor reviews it too.
- **The author merges it** with **Squash and merge**, which turns all the commits of the PR into one.

### If production breaks

It happens to everybody, so don't panic and don't rush a fix. Open the merged PR on GitHub, click **Revert** and merge the new PR it creates. The app works again, and you can look for the problem in peace.

## Code conventions

A few rules we all follow, so it's easy to read each other's code.

- **Style with SCSS Modules only.** Each component has its own `ComponentName.module.scss`. No inline styles and no other CSS library.
- **Use the database only in Route Handlers**, the `route.ts` files in `src/app/api`.
- **Call Route Handlers only through RTK Query.** Add an endpoint in `src/store/api.ts` and use its hook. Don't use `fetch` in components.
- **No optimistic updates.** Don't show a change before the server has confirmed it. Wait for the answer, then let RTK Query fetch the data again with tags (`providesTags` and `invalidatesTags`).
- **Check everything in every Route Handler.** Validate the input with Zod, and check that this user is allowed to do this. Hiding a button isn't protection, because anybody can send a request.

## Troubleshooting

Stuck? Look here first. If your problem isn't on the list, ask a teammate or a mentor. Everybody gets stuck, so don't lose a whole evening on it.

### Wrong Node version

Check which version you're using. It should start with `v24`.

```bash
node --version
```

If it doesn't, switch to the right version in the project folder. On macOS and Linux:

```bash
nvm use
```

On Windows:

```bash
nvm use 24.24.0
```

If nvm says the version isn't installed, go back to [step 3 of Getting started](#3-install-and-use-the-right-node-version).

### `yarn: command not found`

Corepack isn't turned on for this Node version. On Windows, use an administrator terminal.

```bash
corepack enable
```

### Corepack asks to download Yarn

A question like "Corepack is about to download yarn. Do you want to continue?" is normal the first time. Type `Y` and press Enter.

### My commit or push was stopped

Read the message above the error. It's almost always one of these:

- **The commit message** doesn't start with `feat: `, `fix: `, `docs: ` or `chore: `. Commit again with a better message.
- **`yarn check` found a problem**, so the push stopped. This fixes the formatting, and some of the mistakes:

```bash
yarn format
```

Then commit the changes and push again.

### "node: command not found" when I commit from VS Code

VS Code doesn't know about nvm when you open it from the Dock or the Start menu. Close it completely, then open the project from the terminal:

```bash
code .
```

### Port 3000 is already in use

Another app is using the port, often this app in another terminal. Stop it with `Ctrl + C`, or start this app on a different port:

```bash
yarn dev --port 3001
```

### CI fails, but it works on my computer

The usual reason is that `package.json` and `yarn.lock` don't match. This command does the same check as CI:

```bash
yarn install --immutable
```

If it fails, run a normal install and commit the changed `yarn.lock`:

```bash
yarn install
```

If it passes, run the other checks from CI one by one, and read the first error:

```bash
yarn check
```

```bash
yarn build
```

```bash
yarn test:e2e
```

### "Invalid environment variables"

A value in `.env.local` is wrong. The message says which one. Compare your file with `.env.example`, or start again from the example. This replaces your `.env.local`, so save your own values first:

```bash
cp .env.example .env.local
```

## Learning resources

You don't have to finish all of this before you write any code. Start with the first three, in this order, and come back for the rest when you need it.

1. [React: Learn](https://react.dev/learn): components, props and state
2. [Beginner's TypeScript](https://www.totaltypescript.com/tutorials/beginners-typescript) from Total TypeScript: short exercises
3. [Next.js Learn: dashboard app](https://nextjs.org/learn/dashboard-app): build a full app step by step. It uses Tailwind and reads the database directly from pages. In this project we use SCSS Modules and the path from [How the app works](#how-the-app-works)

More, by topic:

- [RTK Query Quick Start](https://redux.js.org/toolkit/tutorials/rtk-query): the basics of fetching data
- [Redux Toolkit with Next.js](https://redux.js.org/usage/nextjs): why our store is set up this way
- [Neon with Next.js](https://neon.com/docs/guides/nextjs): connecting the database
- [Playwright with Next.js](https://nextjs.org/docs/app/guides/testing/playwright): writing browser tests
- [GitHub Skills](https://learn.github.com/skills): practise branches and pull requests
- [Vercel Foundations](https://vercel.com/academy/vercel-foundations): how hosting and previews work







## Team members
- Ivana Lamanovska 