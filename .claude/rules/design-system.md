---
paths:
  - 'site/**/*.{html,css,js}'
---

# UI and design system rules

## 1. Design tokens and visuals

- **Source of truth:** Pull all colors, spacing and typography from `site/css/tokens.css`. Never hardcode raw hex values or arbitrary pixel values in components.
- **Color hierarchy:** Few colors, used calmly, so the photos carry the color.
  - Warm white is the background of every page. Don't stripe sections with alternating backgrounds.
  - Plum fills the header, page tops and footer, and shades the photos behind text.
  - The accent is white on plum and plum on warm white, reserved strictly for primary actions, active states and focus rings. No yellow, gold or pink.
  - Wine colors appear only as the wine in the room picker's glasses.
- **Typography:** Use Cormorant Garamond for headings and Mulish for body and UI text, through `--font-display` and `--font-body`. Maintain clear hierarchy with distinct weight and size jumps rather than relying on extra borders or boxes.
  - Cormorant Garamond has thin strokes. Use it only at `24px` and larger, in weight 600 or heavier. Set smaller headings in Mulish.
- **Spacing and radius:** Enforce a strict 4px/8px spacing grid (`4, 8, 12, 16, 24, 32, 48px`). Keep border radii consistent: square photos, `6px` inputs, `12px` cards, `full` for pills.

## 2. Components and architecture

- **Reuse before creating:** Always check and use the existing components in `site/css/components/` (such as button, dialog and input) before building custom markup. Flag missing components instead of inventing duplicates.
- **Scope discipline:** Only modify files and UI sections explicitly requested. Do not "improve" surrounding layouts, navigation or styling unless asked.

## 3. States, responsiveness and accessibility

- **Required states:** Every view or interactive control must include explicit `default`, `hover`, `focus-visible`, `disabled`, `loading` and `empty/error` states.
- **Mobile-first reflow:** Support viewports from `320px`/`390px` mobile up to `1440px` desktop with zero horizontal overflow. Keep touch targets at least `44x44px`.
- **Accessibility:** Enforce WCAG AA contrast ratios, semantic HTML landmarks, associated form labels and full keyboard navigation.

## 4. Anti-slop and restraint: what not to do

- **Avoid AI clichés:** Never use generic unprompted purple-to-blue gradients, gratuitous drop shadows, or decorative cards where clean typography and whitespace work better.
- **Avoid templated layouts:** Don't stack rows that alternate photo left, photo right, or put sections in colored boxes. The one exception is the full-width plum `announcement` banner, for news such as the barn. Vary the size of photos and leave space around text.
- **Text on photos:** Keep banner and scenery photos the full width of the window. Room photos stay within the page width. Page banners set text straight on the photo over the plum shade (`--color-shade`). The driveway photo sets its one line of white text in a plum box in its open sky. Keep the contact page to the phone number, hours, address and that photo. The home banner holds still for one screen of scrolling while its text fades to the introduction. No other banner does. On large screens, the weddings and parties photos (`event-story`) snap from one to the next, and each step takes a firm scroll. Every other large photo, and the room picker's labels, use the same fading shade with no box around the text. Large photos meet the sections above and below with no gap, and two full-width photos never sit next to each other.
- **Plain wording:** Name things as the family would, such as "The ceremony". Skip slogans, and say only what is true of this place.
- **UI copy:** Keep labels concise and action-oriented, such as "Save changes" instead of "Submit".
