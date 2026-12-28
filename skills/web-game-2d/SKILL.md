---
name: web-game-2d
description: Use when building or extending a 2D browser game - platformer, top-down shooter, puzzle, arcade, endless runner, card or match-3 - with Phaser or HTML canvas, or when a game idea does not need 3D.
---

# 2D web games (Phaser)

Get a playable loop (menu, play, lose, restart) running first, then polish.
Use `web-game-builder` instead when the game is 3D.

## Start from the template

Copy `assets/template/` into a new kebab-case folder, then:

```bash
npm install
npm run dev
```

It is a complete tiny game (move, dodge, score, restart) with keyboard and touch
input, scaling to any screen, and a saved best score. Replace its rules; keep its
structure.

## Pick the tool

| Game | Use |
|---|---|
| Sprites, collisions, tilemaps, many moving things | Phaser |
| Board, card or word game, mostly UI | DOM or a single canvas |
| The user asked for no dependencies | Canvas 2D |

## Rules

- **One scene per screen state**: Boot, Menu, Play, GameOver. `scene.restart()`
  must give a clean run, so set per-run state in `create()`, not in the constructor.
- **Fixed design size** with `Phaser.Scale.FIT`; lay out in design coordinates.
- **Move with velocity** (Arcade physics) or multiply by `delta / 1000`.
- **One input object** that keyboard and pointer both write into.
- **Pool** bullets, enemies and particles with a `Group` and `maxSize`.
- **Atlases, not loose images**, once there are more than a handful of sprites.
- **Pixel art**: `pixelArt: true` and integer positions.
- **Storage** reads and writes go in `try / catch`.

## Game feel

Add in this order: hit flash, short camera shake, particles on pickup and death,
tweened score pop, sound. Keep shake under 200 ms and allow turning it off.

## Common mistakes

| Symptom | Cause |
|---|---|
| Second run behaves differently | state kept on the instance across `restart()` |
| Blank screen, 404 in console | asset path not under `public/` |
| Objects pass through each other | moved by setting `x`/`y` instead of velocity |
| Slows down over time | objects created and never destroyed or reused |

Check the result with `game-playtest` before calling it done.
