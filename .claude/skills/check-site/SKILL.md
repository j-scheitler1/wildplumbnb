---
name: check-site
description: Check The Wild Plum website for code quality, layout, accessibility and broken links. Use before committing or opening a pull request that changes site/, or when asked to test, review or check the site.
---

# Check the site

Check the pages that changed. If `tokens.css`, `base.css`, the header or the footer changed, check every page.

## 1. Code

Run `npm run format`, then `npm run check`. Fix the cause of each error. Then read the diff against the clean code rules in `CLAUDE.md`, because the tools can't judge names, duplication or unneeded code.

## 2. In a browser

Run `npm start` and open each page at 320, 390, 768 and 1440 pixels wide. Take a screenshot of each and look at it. Confirm that:

- nothing overflows, overlaps or scrolls sideways
- the next step (check dates or send an inquiry) is on the first screen
- images load and aren't stretched
- controls show their hover, focus, disabled, loading and error states
- the design follows `.claude/rules/design-system.md`
- the browser console has no errors

## 3. Use it like a visitor

- Follow every link on the page, including phone and email links.
- Get through the page with only the Tab, Enter and Escape keys. Focus is always visible.
- Submit each form empty, with bad input and with good input. Never send a test to the family's real inbox without asking Joshy.
- Turn JavaScript off. The content, navigation and contact details still work.

## 4. Facts

Compare prices, capacities, policies and contact details with what the family confirmed. Flag any that have no source.

## Report

Say what passed, what was fixed and what is still open. If a step was skipped, say which one and why.
