# Octopus: Content

What Octopus teaches and how lessons are prepared. How a lesson works on the site is described in [product.md](product.md).

## Content rules

- AUOS and KSE supply only the list and order of topics. Write original explanations, problems and images.
- AI may draft lessons. Before publication, the user checks clarity and correctness, and code checks answers.
- The user reviews the mathematics. When drafting a lesson, verify every formula, answer and solution step with code where possible, and point out anything that needs a closer look.
- Write and review each lesson in Ukrainian first, then translate it into English. The site launches in English.
- Keep each lesson in its own file in `docs/lessons`, for example `n1-whole-numbers.md`. This file keeps the list and the rules.

## Lessons (Draft)

32 lessons for grades 5-9. Topics and general order follow the public course outlines of the All-Ukrainian Online School (AUOS), with several of its lessons combined into one of ours. "Needs" is a first draft of the dependency map.

| ID | Lesson | AUOS source | Needs |
|---|---|---|---|
| N1 | Whole numbers: four operations, order of operations, divisibility | Maths 5-6 | - |
| N2 | Fractions | Maths 5-6 | N1 |
| N3 | Decimals | Maths 5-6 | N2 |
| N4 | Percentages, ratios and proportions | Maths 5-6 | N3 |
| N5 | Negative numbers | Maths 5-6 | N3 |
| N6 | Simple equations | Maths 5-6 | N5 |
| N7 | Coordinate plane and graphs | Maths 5-6 | N5 |
| N8 | Shapes: length, area and volume | Maths 5-6 | N3 |
| A1 | Algebraic expressions | Algebra 7 | N5 |
| A2 | Powers | Algebra 7 | A1 |
| A3 | Polynomials | Algebra 7 | A2 |
| A4 | Factoring and special products | Algebra 7 | A3 |
| A5 | Linear equations | Algebra 7 | A1, N6 |
| A6 | Functions and graphs | Algebra 7 | A5, N7 |
| A7 | Systems of linear equations | Algebra 7 | A6 |
| A8 | Rational expressions | Algebra 8 | A4 |
| A9 | Integer exponents and scientific notation | Algebra 8 | A2, N3 |
| A10 | Square roots and real numbers | Algebra 8 | A2 |
| A11 | Quadratic equations | Algebra 8 | A4, A5, A10 |
| A12 | Inequalities | Algebra 9 | A5 |
| A13 | Quadratic functions | Algebra 9 | A6, A11, A12 |
| A14 | Sequences | Algebra 9 | A2, A6 |
| A15 | Counting, probability and data | Algebra 9 | N4 |
| G1 | Angles and parallel lines | Geometry 7 | A5, N8 |
| G2 | Triangles | Geometry 7 | G1 |
| G3 | Similarity | Geometry 8 | G2, N4 |
| G4 | Pythagorean theorem | Geometry 8 | G2, A10 |
| G5 | Sine, cosine and tangent | Geometry 8 | G3, G4 |
| G6 | Areas | Geometry 8 | G4 |
| G7 | Circles | Geometry 7, 9 | G6 |
| G8 | Coordinates | Geometry 9 | A6, G4 |
| G9 | Vectors | Geometry 9 | G5, G8 |

## Open questions

- The "Needs" column is accepted as a draft; the user will review it.

## Sources

- All-Ukrainian Online School: [Course Catalogue](https://lms.e-school.net.ua/course_category/)
- KSE: [Applied Mathematics programme (PDF, Ukrainian)](https://kse.ua/wp-content/uploads/2026/04/prikladna_matematika.pdf)
