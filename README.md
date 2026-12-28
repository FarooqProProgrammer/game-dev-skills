# game-dev-skills

Skills that help coding agents design, build, test and publish browser games.

## Skills

| Skill | What it does |
|---|---|
| [web-game-builder](skills/web-game-builder/SKILL.md) | 3D browser games with Three.js |
| [web-game-2d](skills/web-game-2d/SKILL.md) | 2D browser games with Phaser, with a starter template |
| [game-design](skills/game-design/SKILL.md) | Core loop, progression, balancing |
| [game-audio](skills/game-audio/SKILL.md) | Sound effects, music, browser audio problems |
| [game-performance](skills/game-performance/SKILL.md) | Frame rate, stutter, memory |
| [game-playtest](skills/game-playtest/SKILL.md) | Browser smoke test with screenshots |
| [game-publish](skills/game-publish/SKILL.md) | itch.io, GitHub Pages, Netlify |

## Install

### Claude Code

```bash
claude plugin marketplace add FarooqProProgrammer/game-dev-skills
```

```bash
claude plugin install game-dev-skills@game-dev-skills
```

### Codex

```bash
codex plugin marketplace add FarooqProProgrammer/game-dev-skills
```

```bash
codex plugin add game-dev-skills@game-dev-skills
```

### Gemini CLI

```bash
gemini extensions install https://github.com/FarooqProProgrammer/game-dev-skills
```

### OpenCode, Cursor and other agents

The [`skills` CLI](https://github.com/vercel-labs/skills) copies the skills into
your agent's skills folder:

```bash
npx skills add FarooqProProgrammer/game-dev-skills
```

The repository also has Cursor plugin manifests in `.cursor-plugin/`. They have
not been tested in Cursor.

## Develop

```bash
node scripts/validate.mjs
```

## License

MIT. The motion design reference in `web-game-builder` is from LottieFiles under
its own [MIT license](skills/web-game-builder/references/motion-design/LICENSE).
