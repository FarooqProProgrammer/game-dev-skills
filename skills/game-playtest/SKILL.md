---
name: game-playtest
description: Use when a browser game needs checking before it is called done - blank canvas, controls not responding, restart broken, touch input on a phone, console errors - or when the user asks to test or QA a web game.
---

# Playtest a browser game

A build that compiles is not a game that plays. Drive it with real input and look
at the result.

## Smoke test

Start the game's server, then run the script in this folder (it needs Node and
Playwright with a Chromium browser):

```bash
node scripts/playtest.mjs http://localhost:5173
```

It loads the page at desktop and phone size, presses keys, taps, saves
screenshots to `playtest-shots/`, and fails on page errors, failed requests or a
screen that never changes. **Open the screenshots**: a passing run does not show
that the game looks right.

## Check the rules, not only the pixels

Expose state for tests in the game:

```js
window.__game = { state: 'playing', score: 0 };
```

Then assert on it with Playwright: the player moves when a key is held, the score
goes up, losing is reachable, and restart resets state.

## Checklist

- Menu to play to game over to restart, **twice**. Second runs expose leftover state.
- Keyboard and touch both work.
- Pausing, or switching tabs, does not advance the game.
- Resizing and rotating keep everything on screen.
- Sound starts after the first input and can be muted.
- Works with storage blocked (private window).
- A production build served from a subfolder loads its assets.

## Report

List what was run, what failed, and what was not checked. Fun, difficulty and
feel need a person; say so instead of claiming them.
