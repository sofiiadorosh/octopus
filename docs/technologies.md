# Octopus: Technologies

Technology choices and the reasons for them. Product behaviour is in [product.md](product.md), lessons are in [content.md](content.md).

## Stack

| Area | Choice | Why |
|---|---|---|
| Runtime | Node.js 24 LTS | Supported by every tool below |
| Website | Angular 22, no server-side rendering | Rendering on the server helps search engines, but adds complexity. Add it when there are public pages people should find in search. |
| Server | NestJS 12 | Structured like Angular: modules, services, dependency injection |
| Database | PostgreSQL | Users, progress, skills and gaps are closely related data |
| Database access | Prisma 8 | Typed queries and migrations |
| Showing formulas | KaTeX | Renders mathematics in the browser |
| Calculating | math.js | Exact fractions, so 1/2, 2/4 and 0.5 compare as equal |
| Sign-in | Google only at first | No passwords to store or reset, no emails to send. Add email sign-in later for people without Google. |
| Interface | Our own components and our own design | No ready-made UI library |
| Styles | SCSS, with colours in CSS variables, and fonts and spacing in SCSS variables | Angular already isolates each component's styles; variables keep the design consistent, and CSS variables make a dark theme easy to add |
| Unit tests | Vitest | Problem templates, answer checking and gap rules |
| End-to-end tests | Playwright | The learner's whole path through a lesson |
| Code quality | Prettier, ESLint, Stylelint, commitlint, Husky with lint-staged | Problems are caught before code reaches GitHub |
| Local database | PostgreSQL in Docker | Same setup on any computer |

## Repository

One repository with npm workspaces:

```
octopus/
  client/      Angular website
  server/      NestJS server
  contracts/   types shared by both: requests, responses, common data shapes
  docs/        product, content and technology documents
```

- `client` and `server` never import from each other. They share code only through `contracts`.
- `contracts` holds only what both sides need. Problem templates and answer checking stay in `server`, so correct answers cannot end up in the browser.
- **Why one repository:** shared types are written once, and a change to both sides is one commit. The website and server are still built and deployed separately.
- **Why no Nx:** three packages don't need it. Add it to this repository if builds and tests become slow.

## Where things live

- **Lessons are files in the repository, not database records.** Text is Markdown; problem templates are TypeScript. Changes are visible in git, templates can be tested, and no admin panel is needed while one person prepares the lessons.
- **The database holds** users, their answers, progress and gaps.
- **The server generates problems and checks answers.** Correct answers to a test never reach the browser before the learner finishes it.

## Open questions

- Where is the site hosted? Decide when there is a working version to show.
