---
name: add-page
description: Add a new page to The Wild Plum website, or rebuild an existing one. Use when asked to create, build or redesign a page such as rooms, weddings, showers, gallery or contact.
---

# Add a page

1. **Set the goal.** Write one sentence naming who the page is for and the one thing they should do next, such as "Couples comparing venues, who should send a date and guest count."
2. **Gather facts.** Use details the family has confirmed or that are on the [current site](https://www.thewildplumbnb.org/). Keep a list of anything missing or out of date. Never fill a gap with a guess.
3. **Outline before coding.** Put the answer to the visitor's main question and the next step on the first screen. Follow with details, photos, common questions, then the next step again.
4. **Build it** in `site/<page-name>.html`:
   - Copy the header and footer from `site/index.html`, if it exists.
   - Reuse components in `site/css/components/` before writing a new one. If one is missing, say so in your report.
   - Follow `design-system.md`, `html.md`, `css.md` and `javascript.md` in `.claude/rules/`.
5. **Connect it.** Add the page to the navigation on every page and to `site/sitemap.xml` if there is one. If it replaces a page on the current site, note the old address so it can be redirected at launch.
6. **Cover search basics** with the "Each page" section of the `improve-search` skill.
7. **Verify** with the `check-site` skill.

Report what was built, with screenshots, and the list of missing facts for Joshy to confirm.
