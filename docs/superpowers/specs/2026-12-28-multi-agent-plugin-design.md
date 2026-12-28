# Multi-agent game-dev plugin: design

## Intent
Add more game-development skills and ship the repo as one plugin that installs in
Claude Code and other coding agents. Install once, use from any agent.

## Goals
- Six new skills: web-game-2d, game-design, game-audio, game-performance,
  game-playtest, game-publish. Original text and code.
- One plugin, `game-dev-skills`, with manifests for Claude Code, Codex, Cursor and
  Gemini CLI; `npx skills add` for OpenCode and others.
- README, AGENTS.md, MIT license.

## Non-goals
- No hooks, MCP servers, slash commands or agents.
- No submission to any public marketplace or directory.
- No rewrite of web-game-builder's content.

## Constraints
- Skills live in `skills/<name>/SKILL.md`; `name` matches the folder; `description`
  is at most 1024 characters and says when to use the skill.
- A skill stays usable when copied on its own: no links outside its folder.
- One version number, the same in every manifest.
- Code in a skill that claims to run has been run.
- Formats that could not be tested in a real client are labelled so in the README.

## Approaches
1. **One plugin (chosen).** One install gets everything; one version to maintain.
2. Separate 2D / 3D / publishing plugins. Smaller installs, several manifests and
   versions to keep in step. Not chosen.

## Layout
`web-game-builder/` moves to `skills/web-game-builder/` (breaks old direct paths).

## Left to the builder
Skill contents, validation script, README wording.
