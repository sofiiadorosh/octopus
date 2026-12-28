# Contributing

How work is done in this repository.

## Workflow

1. **Issue.** Every feature starts as a GitHub issue with a checklist of what must be done.
2. **Branch.** Create a new branch from an up-to-date `main`.
3. **Commits.** Small commits, each with one purpose.
4. **Pull request.** Every change reaches `main` through a pull request, documents included.
5. **Merge.** Use "Create a merge commit". Commits are not squashed, so the history of each feature stays visible. Delete the branch afterwards.

One pull request does one thing. Split a large feature into several.

## When a feature is done

- Every item in the issue's checklist is done and checked.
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

- **What changed:** what was done and why, in a few sentences.
- **Issue:** `Closes #12`, so the issue closes by itself after merging.
- **Screenshots:** phone and desktop, when the interface changes. Otherwise write "Not needed".

## Automatic checks

These are added together with the project skeleton. Until then, follow the rules by hand.

| What | When | Tool |
|---|---|---|
| Commit message format | On every commit | commitlint, run by a Husky git hook |
| Branch name format | On every push | A short script, run by a Husky git hook |
| Commit messages and branch name again | On every pull request | GitHub Actions, because local hooks can be skipped |
| Pull request description: "What changed" is filled in, an issue is linked, and there is a screenshot if files in `client` changed, or "Not needed" | On every pull request, and again when the description is edited | GitHub Actions |
| Formatting, linter, tests, build | On every pull request | GitHub Actions |

Every check must pass before merging.

## Working with AI

- The author writes the application code. AI explains, advises and reviews pull requests.
- AI commits, pushes or merges only when asked.
- `Co-Authored-By: Claude` appears only in commits whose content AI wrote.
