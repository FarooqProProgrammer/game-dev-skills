---
name: game-design
description: Use when deciding what a game is before or while building it - core loop, progression, difficulty, scoring, economy, balancing, a one-page design doc - or when a game works but is not fun.
---

# Game design

Decide the smallest thing that could be fun, build it, and change it from what
playing shows.

## One-page design

Write these down, one or two lines each:

| Question | Example |
|---|---|
| Core loop (every few seconds) | dodge blocks, grab coins |
| Verbs | move, dash |
| Goal and failure | survive for score; three hits |
| The interesting choice | risk the coin near a hazard or stay safe |
| Progression | speed rises; a new hazard every 30 s |
| Session length | 1-3 minutes |
| Not in version 1 | shop, multiplayer, story |

If no interesting choice can be named, fix that before adding content.

## Difficulty

- Raise **one thing at a time**: speed, count, or a new pattern.
- Alternate pressure and rest.
- The first 30 seconds should be almost impossible to fail.
- Restart after failure in under two seconds.

## Balancing numbers

Keep tunable values in one file so they change without touching logic:

```js
export const TUNING = {
  playerSpeed: 360,
  spawnMs: { start: 900, floor: 300, stepPerSecond: 8 },
  upgradeCost: (level) => Math.round(50 * 1.6 ** level),
};
```

For an economy, list income per minute against each price and check the time to
afford it. The first upgrade should arrive in the first session.

## When it is not fun

| What players do | Likely cause | Try |
|---|---|---|
| Hold one button and win | no real choice | conflicting goals |
| Quit after dying | death feels unfair or restart is slow | telegraph hazards, instant restart |
| Ignore a mechanic | it is never needed | make one situation require it |
| Plateau and leave | nothing new | new pattern, goal or unlock |

Change one thing, play again, keep or revert. Only a person can judge fun: ask
them to play and say what to watch for.
