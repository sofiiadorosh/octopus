# Octopus: Product

Website for learning mathematics. A placement test finds where the learner stands on the route. Octopus then builds the learning around their goal, or lets them study the whole school programme. It finds gaps and weak spots, explains them more simply, and guides the learner through them step by step. Lessons open gradually: each unlocks after passing the tests it depends on.

**Promise:** anyone who wants to learn mathematics can. We find your gaps, explain them simply and step by step, and take you to your goal at your own pace.

## Problem

Learning mathematics alone is hard: it is not clear where to start, what to skip, or which old gap makes a new topic confusing. A university course answers these questions, but it takes a fixed schedule and includes subjects many people don't need. Octopus gives a clear route at any pace, with only what the learner's goal requires.

## Audience

Anyone who wants to learn mathematics, with no age or education requirement. Design decisions are made first for a working adult who studies in short sessions, often on a phone. The site must work well on phones.

## How it works

1. **Choose a goal.** Basic mathematics, school mathematics for grades 7-11, applied mathematics, or machine learning.
2. **Take the placement test, or start from zero.** The test has about 20-25 problems, adapts to the answers and has no time limit. An "I don't know this yet" button replaces guessing. Learners can retake it at any time without losing open lessons.
3. **See the result by topic, not by school grade.** Everything below the learner's level is open. Topics with mistakes are marked as gaps.
4. **Follow the route.** It contains the topics the goal needs, says why each one is there, and shows how many lessons are done and how many are left.
5. **Learn, practise, pass, continue.** Passing a lesson's test unlocks the lessons that depend on it. When several lessons are open, Octopus recommends one as next, but the learner can choose any open lesson.

### Account

The placement test, its result and the first lesson work without an account; progress is kept in the browser. Octopus asks the learner to create an account before the second lesson, and progress is then saved there.

### Lesson

A lesson is split into parts, one idea each. For example, Fractions: what a fraction is → simplifying and comparing → adding and subtracting → multiplying and dividing. Each part has its own explanation and practice; the lesson has one test at the end. On screen, the learner moves in short steps with a "Next" button and can continue later from the same place.

1. **Review.** A few questions on earlier topics.
2. **Explanation, in each part.** Plain language, moving from a real-life situation to a picture to the rule. It shows where the rule comes from and why it works, and points out typical mistakes. The aim is understanding, not memorising. For example, negative numbers start with debt or temperature. Worked examples are revealed one step at a time.
3. **Practice, in each part.** 4-6 problems, from easy to harder, with each answer checked at once. Hints open gradually: a nudge → the first step → the full solution. After a full solution, the learner gets a similar problem with different numbers. Using hints does not affect access to the test.
4. **Test, after all parts.** 10 new problems, no hints, no time limit. Results and explanations appear only after the last problem. 8 correct answers (80%) pass.
5. **Challenge, optional.** Unusual real-life problems that apply the knowledge in a new situation. It does not affect which lessons open.

If the learner does not pass, Octopus shows the gap behind the mistakes. Before a new test, the learner goes through a simpler explanation and 4 problems on each skill they got wrong, not the whole lesson. The new test has different problems. Attempts are unlimited.

### Progress

Octopus shows two separate measures:

- **Completed:** how many lessons are done.
- **Mastered:** a lesson is mastered when its test is passed and it has no open gaps. If a later review reveals a new gap, the lesson stops being mastered until the learner closes it.

### Finding gaps

- Every problem is linked to the skills it uses.
- Typical wrong answers are linked to specific mistakes, so an error in one topic can point to an earlier one. For example, answering 2/5 to 1/2 + 1/3 means the learner added numerators and denominators separately, so Octopus explains common denominators.
- Two mistakes on the same skill mark it as a gap. One mistake is treated as a slip.
- If the gap belongs to an earlier lesson, Octopus recommends the relevant part of that lesson. Open lessons stay open.
- If the learner passes a test but both mistakes are on one skill, the next lesson opens and the skill is marked as a weak spot and added to later reviews.
- A gap closes after four correct answers in a row on that skill without hints.
- Rules find the gaps. AI adds to them: it spots weak points the rules miss, offers a simpler explanation, and shows how to solve the problem step by step.

### Problems and answers

- Most problems come from templates that generate the numbers, the answer and the solution steps. Problems that don't suit a template are written by hand.
- Learners enter a number or short expression, or choose an option. Octopus does not check their working. A complex problem can be split into several short questions, each with its own answer, which shows the step where the learner went wrong.
- Equivalent answers count as correct (1/2, 2/4, 0.5) unless the problem asks for a specific form, such as "simplify the fraction". Both a comma and a point work as the decimal separator.
- Input that cannot be read, such as "1//2", is not a mistake: Octopus asks the learner to correct it.

### Accessibility

Built in from the start: screen readers can read formulas, formulas can be enlarged, and the whole site works from the keyboard.

## Stages

Lessons are listed in [content.md](content.md).

1. **Basic mathematics:** lessons N1-N8. This stage includes the lesson cycle (review, explanation, practice, test, optional challenge), gap finding by rules, and accounts. Goal choice, the placement test, AI, games and other languages come later, because they add little while there are few lessons.
2. **School mathematics, grades 7-11:** the algebra and geometry lessons already listed, then the remaining topics from the All-Ukrainian Online School (AUOS).
3. **Applied mathematics:** a full course covering all mathematics courses required by the KSE Applied Mathematics programme. They follow the logical order of study: each course comes after the ones it relies on.
4. **Machine learning.** Its route is shorter: it takes only the school and applied mathematics topics machine learning needs (linear algebra, analysis, functions of several variables and gradients, probability, statistics, optimisation basics). Learners who choose applied mathematics take the full course.

Stages 2-4 are planned in detail when their turn comes.

## Future

None of this is part of the first stage:

- **Logic games.** Grouped by skill (patterns, deduction, spatial reasoning), with three levels and a free-play mode without scores. Game progress is shown separately from mathematics.
- **Explore.** Interactive experiments, such as changing a function's parameters and watching its graph.
- **Daily challenge**.
- **Achievements** for knowledge only, such as closing a gap.
- **Multiple languages:** English first, then Ukrainian and others.
- **Other subjects.**

There are no plans for iOS or Android apps for now; the site itself must work well on phones.

## Decisions and reasons

- **Learners take as much time as they need**, because everyone is different. Set no lesson durations or time limits, and promise none.
- **A goal's route contains only what that goal needs.** It starts at basic mathematics or at the level the placement test finds. This is why machine learning does not require the whole applied mathematics course.
- **The placement test is how learners skip known material.** Everything below their level opens; gaps are marked there but stay open.
- **Retakes use different problems**, so 80% cannot be reached by memorising answers. This is why problems come from templates.
- **Rules come before AI in gap finding**, because they are predictable and cheap. Their skill and mistake tags also give the AI its data.
- **Everything is translatable:** interface text and lesson content alike. English is the main language.
