---
paths:
  - 'site/**/*.html'
---

# HTML rules

## Structure

- Choose elements by meaning: `header`, `nav`, `main`, `section`, `article`, `footer`. Use `div` only for layout.
- One `h1` per page. Don't skip heading levels.
- Use `<a>` to go somewhere and `<button>` to do something.
- No inline styles, inline scripts or `onclick` attributes. JSON-LD structured data is the one allowed inline `<script>`.
- Load JavaScript with `<script type="module" src="...">` in the `head`.

## Every page has

- `<html lang="en">`, a charset and a viewport meta tag.
- A unique `<title>` and meta description that say what the page offers and where.
- A skip link to `<main id="main">` as the first focusable element.
- The shared header and footer, with `aria-current="page"` on the current nav link.
- A clear next step, either checking dates or sending an event inquiry.

## Images

- Describe what the photo shows in `alt`. Use `alt=""` when it is only decorative.
- Set `width` and `height` so the page doesn't jump while loading.
- Add `loading="lazy"` to images below the first screen, never to the main image at the top.

## Forms

- Every field has a visible `<label>`. A placeholder is not a label.
- Use the right `type` and `autocomplete` so phones show the right keyboard and fill in details.
- Ask only for what the family needs to reply.
