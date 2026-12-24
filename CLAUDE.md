# The Wild Plum website

Website for The Wild Plum, a family-run bed and breakfast in Platte Center, Nebraska that also hosts weddings, showers and parties. It replaces https://www.thewildplumbnb.org/.

The site has two jobs. Use them to settle any design or content choice:

1. Make it easy for overnight guests to find the B&B and book a room.
2. Bring in more inquiries for weddings and other events.

## Stack

Plain HTML, CSS and JavaScript. No framework, CSS library or build step. Ask Joshy before adding anything that ships to visitors, including third-party scripts and embeds. The npm packages are development tools only.

## Layout

Only `site/` is published. Create folders when they are first needed.

```text
site/
  index.html          one HTML file per page, named in lowercase-with-hyphens
  css/tokens.css      colors, type sizes, spacing: the only place raw values live
  css/base.css        element defaults
  css/components/     one file per component, named after its class
  js/                 one ES module per behavior
  images/
```

## Commands

- `npm start` previews the site at http://localhost:8080
- `npm run format` fixes formatting
- `npm run check` must pass before every commit

## Clean code rules

- Name things for what they mean, not how they look or work: `room-card`, not `box-2`.
- Give each file, component and function one job.
- Choose the simplest thing that works. Don't build for needs nobody has raised.
- Remove duplication once something appears a third time. The header and footer are the exception: with no build step they are copied, so change them on every page in the same commit.
- Comment only to explain why. If a comment explains what the code does, rename or simplify the code.
- Delete unused code. Git keeps the history.
- Fix the cause of a failing check. Don't disable the rule.

The UI and design system rules and the rules for each language are in `.claude/rules/`. They load when you open a matching file. Read `design-system.md` before planning any visual work.

## Facts and privacy

- Never invent prices, capacities, policies, reviews or availability. If a fact isn't confirmed by the family, leave it out of the page and list it as an open question for Joshy.
- This repository is public. Never commit passwords, API keys, guest details or private family information.
- Use photos of guests or weddings only when Joshy confirms permission.
