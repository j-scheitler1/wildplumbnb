---
paths:
  - 'site/**/*.js'
---

# JavaScript rules

## When to use it

- Try HTML and CSS first. `<details>`, `<dialog>` and built-in form validation cover many needs.
- Reading a page, moving between pages and finding the phone number must work with JavaScript off.

## Functions and modules

- One behavior per module, named after it, such as `inquiry-form.js`. Export only what another file uses.
- Functions do one thing, take at most three parameters and are named with a verb: `showError`, `formatDate`.
- Return early instead of nesting.
- Use `const` by default, `let` when a value changes, and never `var`. No global variables.
- Name unexplained numbers and strings: `const MAX_GUESTS = ...`.
- Keep calculations separate from code that touches the page, so they can be tested alone.

## Working with the page

- Find elements with `data-*` attributes, not styling classes: `[data-inquiry-form]`.
- If a module's element isn't on the page, do nothing and don't throw.
- Show and hide with the `hidden` attribute or a class, not `element.style`.
- Insert text with `textContent`. Never put visitor input into `innerHTML`.

## Errors

- Handle every failed request. Tell the visitor in plain words and offer the phone number or email as another way through.
- Never leave a `catch` empty.
- No secrets in this code. Anything in `site/` is visible to everyone.
