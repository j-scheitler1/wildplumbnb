# The Wild Plum website

The new website for [The Wild Plum Bed & Breakfast](https://www.thewildplumbnb.org/) in Platte Center, Nebraska. It is plain HTML, CSS and JavaScript with no framework and no build step.

## Working on the site

You need [Node.js](https://nodejs.org/) 22.22.2 or newer. It only runs the preview and the code checks; the site itself doesn't use it.

```sh
npm install       # once
npm start         # preview the site at http://localhost:8080
npm run format    # tidy the formatting
npm run check     # check HTML, CSS, JavaScript and formatting
```

## Rules and skills for Claude

- [`CLAUDE.md`](CLAUDE.md) covers the project, the folder layout and the clean code rules that apply everywhere.
- [`.claude/rules/`](.claude/rules) has the UI and design system rules, and the rules for HTML, CSS and JavaScript.
- [`.claude/skills/`](.claude/skills) has step-by-step instructions for repeated jobs: `add-page`, `check-site` and `improve-search`.

To change how Claude works here, edit those files.
