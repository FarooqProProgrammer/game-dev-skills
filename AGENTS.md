# game-dev-skills

A plugin of game-development skills for coding agents.

## Project Rules
- Skills live in `skills/<name>/SKILL.md`. `name` matches the folder; `description`
  starts with "Use when" for new skills.
- A skill must work when its folder is copied alone: no links outside it.
- Run `node scripts/validate.mjs` after any change.
- One version number in all manifests; bump them together.
- Add a new skill to the tables in `README.md` and `skills/README.md`.
- Run any code a skill says is runnable before committing it.
- `skills/web-game-builder/references/motion-design/` is third-party (MIT); keep
  its LICENSE.

## Learnings
- Gemini CLI loads `GEMINI.md` from an extension by default, so
  `gemini-extension.json` sets `contextFileName` to `skills/README.md`.
