# Contributing

How work is done in this repository.

## Workflow

1. **Issue.** Every feature starts as a GitHub issue. Choose the form for the type of work; the types are the same as for commits. Small changes of other types can skip the issue.
2. **Branch.** Create a new branch from an up-to-date `main`.
3. **Commits.** Small commits, each with one purpose.
4. **Pull request.** Every change reaches `main` through a pull request, documents included.
5. **Merge.** Use "Create a merge commit". Commits are not squashed, so the history of each feature stays visible. Delete the branch afterwards.

One pull request does one thing. Split a large feature into several.

## When a feature is done

- Every item in the issue's Tasks and Acceptance Criteria is done and checked.
- The documents in `docs` match the new behaviour.

## Branch names

`type/short-description`, in lowercase with hyphens. Types are the same as for commits.

- `feat/lesson-practice`
- `fix/fraction-input`
- `docs/lesson-n1`

## Commit messages

[Conventional Commits](https://www.conventionalcommits.org), in English: `type: short description`. Write the message in lowercase only, names included: `github`, not `GitHub`.

| Type | Use for |
|---|---|
| `feat` | A new feature |
| `fix` | A bug fix |
| `docs` | Documents and lesson drafts |
| `test` | Tests only |
| `refactor` | Code changes that keep behaviour the same |
| `style` | Formatting only |
| `chore` | Settings, dependencies, tooling |

Example: `feat: show hints one at a time`

## Pull request description

GitHub fills in a template for every new pull request:

- **Description:** what was changed and why, with `Closes #12`, so the issue closes by itself after merging. Small changes can say "No issue", but a `feat` always has one.
- **Changes:** a list of the main changes.
- **How to Test:** steps to verify the changes.
- **Checklist:** what only a person can confirm. Check every item before merging; an item that does not apply counts as done.
- **Screenshots:** phone and desktop, when the interface changes. Otherwise write "Not needed".

The pull request title follows the same format as a commit message.

## Automatic checks

Git hooks, run by Husky on your computer:

| When | What | Tool |
|---|---|---|
| Every commit | Formatting and linters, for the committed files | lint-staged with Prettier, ESLint and Stylelint |
| Every commit | Message format | commitlint |
| Every push | Branch name; `main` is blocked too | `.husky/pre-push` |
| Every push | Unit tests | `npm test` |

GitHub Actions, on every pull request and every push to `main`:

- Formatting, linters, unit and end-to-end tests, and the build of the client and the server.

Planned for pull requests:

- Commit messages and branch name again, because hooks can be skipped with `--no-verify`.
- Pull request title: same format as a commit message.
- Pull request description: "Description", "Changes" and "How to Test" are filled in, an issue is linked or "No issue" is written (not for `feat`), the checklist is checked, and there is a screenshot if files in `client` changed, or "Not needed". Checked again when the description is edited.

Every check must pass before merging.

## Commands

Run these in the root folder:

| Command | What it does |
|---|---|
| `npm install` | Installs packages and turns on the git hooks |
| `npm run dev:client` | Starts the website at http://localhost:4200 |
| `npm run dev:server` | Starts the server at http://localhost:3000 |
| `npm test` | Runs all unit tests once |
| `npm run test:client` | Runs the client tests again after every change |
| `npm run test:server` | Runs the server tests again after every change |
| `npm run test:e2e` | Runs the end-to-end tests, for now only for the server |
| `npm run lint` | Finds problems in the code |
| `npm run lint:fix` | Fixes the problems ESLint can fix |
| `npm run lint:scss` | Finds problems in styles, including the order of properties |
| `npm run lint:scss:fix` | Fixes the problems Stylelint can fix |
| `npm run format:check` | Checks formatting |
| `npm run format` | Fixes formatting |

## Working with AI

- The author writes the application code. AI explains, advises and reviews pull requests.
- AI commits, pushes or merges only when asked.
- `Co-Authored-By: Claude` appears only in commits whose content AI wrote.
