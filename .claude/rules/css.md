---
paths:
  - 'site/**/*.css'
---

# CSS rules

Visual choices, component states and responsive ranges are in `design-system.md`.

## Values

- Colors, font sizes, spacing, radii and shadows are custom properties in `site/css/tokens.css`. Everywhere else, use `var(--...)`.
- Name tokens by role: `--color-accent`, not `--color-purple`.
- Define type and spacing tokens in `rem` (16px is `1rem`), so text scales with the visitor's settings. Keep `px` for borders and other hairlines.

## Selectors

- Style classes, in the form `block`, `block__element` and `block--modifier`. Style bare elements only in `base.css`.
- No IDs in selectors and no `!important`.
- Nest one level at most, and only for states and media queries.
- A component's styles live in one file named after it, such as `components/room-card.css`. A component never styles another component.

## Layout

- Write the phone layout first, then add `@media (width >= ...)` for larger screens.
- Use grid and flexbox with `gap`. Avoid fixed heights and absolute positioning for layout.

## Accessibility

- Never remove a focus outline without a visible replacement in `:focus-visible`.
- Put non-essential motion inside `@media (prefers-reduced-motion: no-preference)`.
