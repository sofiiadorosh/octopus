# Octopus: Design

Screens and visual design. Product behaviour is in [product.md](product.md).

## Screens in the first stage

1. **Home:** what Octopus is, and a "Start" button.
2. **Route:** all lessons and their states.
3. **Lesson:** review, explanation, practice, test, optional challenge.
4. **Test result:** score, explanations, gaps.
5. **Profile:** progress and gaps.

Signing in with Google is a button, not a separate screen.

## Route

- A returning learner lands on the route. A large "Continue" button leads to the place where they stopped.
- The route is a vertical path. Each lesson is locked, open, completed, mastered, or has a gap.
- State is shown with an icon as well as a colour, so everyone can tell states apart.

## Visual design

**Style: calm.** White background, plenty of space, large text and one bright colour, so nothing distracts from the mathematics.

| Element | Value |
|---|---|
| Background | `#ffffff` |
| Text | `#15171c` |
| Text on the accent colour | `#ffffff` |
| Secondary text | `#555a63` |
| Accent: main buttons, progress, current lesson | `#2563eb` |
| Light accent: unknown part of a picture | `#bfdbfe` |
| Correct answer, mastered lesson | `#1b7a3d`, always with an icon |
| Gap | `#a84300`, always with an icon |
| Locked lesson | `#666b74`, always with an icon |
| Lines | `#e6e7ea` |
| Font | Manrope, which supports English and Ukrainian |

Additional blues: `#f0f9ff`, `#60a5fa` and `#1e3a8a`.

| Text size | Font size / line height |
|---|---|
| Small | 16 / 24px |
| Main | 20 / 28px |
| Small heading | 24 / 32px |
| Heading | 32 / 40px |
| Main heading | 40 / 48px |

- **4px grid.** Spacing, element heights, line heights and corner radii are multiples of 4px. Font sizes and 1-2px borders are exempt.
- One main button per screen, in the accent colour.
- Text has a contrast of at least 4.5:1 with its background and is at least 14px. Buttons and links are at least 44px high.
- Practice shows one problem per screen, with the picture under the question and hints under the answer field.
- Light theme first. Colours are CSS variables, so a dark theme can be added later.
- No mascot for now.
