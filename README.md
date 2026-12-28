# Octopus

A website for learning mathematics at your own pace. It finds the gaps in what you know, explains them simply, and guides you step by step.

> **Status:** design stage. The product, content, technologies and visual style are described; there is no code yet.

## Why

Learning mathematics alone is hard: it is not clear where to start, what to skip, or which old gap makes a new topic confusing. A university course answers these questions, but it takes a fixed schedule and includes subjects many people don't need. Octopus gives a clear route at any pace, with only what the learner's goal requires.

## Planned features

The first stage covers basic mathematics in 8 lessons, from whole numbers to simple equations and shapes.

- **Clear lessons.** Each idea goes from a real-life situation to a picture to the rule, and shows why the rule works.
- **Practice with hints.** Hints open one at a time, from a nudge to the full solution.
- **Tests that open the next lesson.** A score of 80% is enough, there is no time limit, and every new attempt has different problems.
- **Gap finding.** A typical wrong answer points to the topic behind it, even if it comes from an earlier lesson.
- **Visible progress.** Lessons completed and lessons mastered are shown separately.

Later stages add a placement test, school mathematics for grades 7-11, applied mathematics, machine learning and logic games.

## Technologies

- **Client:** Angular, SCSS, KaTeX
- **Server:** Node.js, NestJS, Prisma, math.js
- **Database:** PostgreSQL
- **Tests:** Vitest, Playwright

## Repository structure

```
octopus/
  client/      Angular website (planned)
  server/      NestJS server (planned)
  contracts/   types shared by both (planned)
  docs/        product, content, technology and design documents
```

## Documents

- [Product](docs/product.md): how Octopus works and why
- [Content](docs/content.md): lessons and how they are prepared
- [Technologies](docs/technologies.md): the stack and the reasons for it
- [Design](docs/design.md): screens and visual style
- [Contributing](CONTRIBUTING.md): branches, commits and pull requests
