---
name: web-game-builder
description: Turn a game idea into a playable 3D browser game built with Three.js and Vite, with keyboard/mouse and mobile touch controls. Use this skill whenever the user wants to create, build, make, prototype, or "code up" a game for the web or browser, even if they only describe the game ("a endless runner where you dodge cars", "make me a 3D maze game") and never mention Three.js, WebGL, or HTML.
---

# Web Game Builder (Three.js)

Take a game idea from a sentence to a playable game running in the browser. The user wants something they can open and play, not a design document, so build and run early, then polish.

## Workflow

### 1. Pin down the game (keep it to one short exchange)
Extract or infer from the request:
- **Core loop**: what the player does every few seconds (dodge, collect, shoot, solve).
- **Win/lose**: how a run ends and what score or goal drives replay.
- **Controls**: the verbs needed (move, jump, aim, shoot).

If these are clear enough, don't ask. Pick sensible defaults and state them. Ask at most 2 questions, only if the idea is truly ambiguous. A small game with a complete loop beats a big one that is half-working, so scope the first version to one mechanic, one level or endless mode, and a score.

### 2. Scaffold
Create the project in a new folder named after the game (kebab-case), in the user's working directory:

```
<game-name>/
├── index.html
├── package.json        # vite + three (pin exact versions)
└── src/
    ├── main.js         # bootstrap, renderer, resize, game loop
    ├── game.js         # state machine: menu -> playing -> gameover
    ├── input.js        # unified keyboard + pointer + touch input
    ├── world.js        # scene objects, spawning, collisions
    └── ui.js           # HUD, menu and game-over overlays (plain DOM)
```

Split files by responsibility like this so later changes (new enemy type, new control) touch one place. Run `npm install` then `npm run dev`.

### 3. Build the vertical slice
Get the whole loop playable end to end first (menu, play, die, restart), using primitive shapes (boxes, spheres) and flat colors. Only then add polish. Art and effects are cheap to add on a working game and wasted on a broken one.

### 4. Verify it actually runs
Run `npm run build` to catch errors. If a browser tool is available (see the `run` or browser skills), load the dev server, confirm the canvas renders, and check the console for errors. Report honestly what was and was not verified.

### 5. Polish (in priority order)
1. **Game feel**: apply the Motion design section below (one personality, feedback recipes, UI transitions), plus short sounds (WebAudio oscillators need no assets).
2. **Readability**: contrast, clear HUD, fog/lighting that separates player, hazards and goals.
3. **Difficulty ramp**: speed or spawn rate increases with score so runs feel different.
4. **Persistence**: best score in `localStorage` (wrap in try/catch).

### 6. Hand off
Tell the user the folder, how to run it (`npm run dev`), the controls, and 2-3 ideas for what to add next. For sharing, `npm run build` produces `dist/`, which can be dropped on any static host (GitHub Pages, Netlify, itch.io).

## Technical rules (and why)

- **Fixed-step-safe loop**: use `renderer.setAnimationLoop` and a clamped delta (`Math.min(clock.getDelta(), 0.05)`). Movement scales by delta so the game runs the same at 60Hz and 144Hz, and a background tab doesn't teleport the player on return.
- **Resize handling**: on `resize`, update camera aspect, `renderer.setSize`, and cap `setPixelRatio(Math.min(devicePixelRatio, 2))`. Phones with 3x pixel ratios otherwise tank the frame rate.
- **Input abstraction**: game logic reads one `input` object (e.g. `input.moveX`, `input.jump`, `input.fire`), never raw events. Keyboard (WASD/arrows/space), mouse/pointer, and touch all write into it. This is what makes desktop + mobile work without duplicating game code.
- **Touch controls**: on touch devices show on-screen controls (virtual joystick or left/right zones plus action buttons) as DOM elements with `touch-action: none`, and `user-select: none` on the page. Set `<meta name="viewport" content="width=device-width, initial-scale=1, user-scalable=no">`. Make tap targets at least 48px.
- **No per-frame allocation**: reuse `Vector3`s and objects in the update loop, and pool frequently spawned objects (bullets, obstacles). Garbage-collection hitches are the most common cause of stutter in browser games.
- **Share geometry and materials** across instances of the same kind; create once, reuse. Use `InstancedMesh` for hundreds of identical objects.
- **Collisions**: for simple games use sphere or AABB checks (`Box3.intersectsBox`) rather than a physics engine. Add a physics library (e.g. cannon-es or Rapier) only when the game needs real rigid-body behavior.
- **Dispose** geometries, materials, and textures when removing objects that won't be reused, to avoid leaking GPU memory across restarts.
- **Audio** only starts after a user gesture; resume the `AudioContext` on the first tap/click (the start button is the natural place).
- **Pause on blur**: pause when `document.hidden` or the window loses focus.
- **Assets**: prefer procedural geometry and code-generated audio so the game works with zero downloads. If the user wants models, use glTF/GLB via `GLTFLoader` from `three/addons`.

## Motion design

Adapted from LottieFiles' [motion-design-skill](https://github.com/lottiefiles/motion-design-skill) (MIT). Motion is what makes a game feel alive; flat, instant changes read as unfinished. Apply it to two places: the UI (menus, HUD) and the game world (player, hazards, pickups).

**Pick one motion personality for the whole game** so everything feels like one product:

| Personality | Duration | Easing | Overshoot | Fits |
|---|---|---|---|---|
| Playful | 150-300ms | ease-out-back | 10-20% | casual, kids, arcade |
| Energetic | 100-250ms | ease-out-expo | 15-30% | racers, shooters |
| Premium | 350-600ms | cubic-bezier(0.4,0,0.2,1) | 0% | puzzle, atmospheric |
| Corporate | 200-400ms | cubic-bezier(0.2,0,0,1) | 0-3% | sims, tools |

Reuse one signature easing for ~80% of animations and three duration tiers (fast/medium/slow). Consistency is what reads as "designed".

**Duration by element** (keep UI snappy; the player is waiting on it):

| Element | Duration |
|---|---|
| Hit flash, tiny feedback | 80-120ms |
| Button press, toggle | 120-180ms |
| HUD value change (score tick, health bar) | 150-250ms |
| Menu panel / card enter or exit | 200-350ms |
| Game-over or pause overlay | 300-400ms |
| Scene transition, level intro | 400-600ms |
| Dramatic reveal (boss, victory) | 600-1200ms |

Entrances run 30-50% longer than exits. Use decelerating easing (ease-out) for things arriving, accelerating (ease-in) for things leaving. Avoid linear easing on anything that moves through space; it looks robotic (progress bars and spinners are the exception).

**Disney principles that pay off most in games**
- **Anticipation**: a short wind-up before the action (crouch before a jump, scale to 0.97 before a button pops).
- **Squash and stretch**: stretch along the direction of fast movement, squash on landing (e.g. scale `[1.15, 0.85]` for ~100ms, then settle to 1).
- **Follow-through and overshoot**: things overshoot slightly then settle; weight decides how much (light pickups 5-15%, heavy objects ~0%).
- **Secondary motion**: a trail, dust puff, or camera lag that follows the main action.
- **Staging**: one hero element per moment; dim or calm the rest.

**Three layers per moment.** A satisfying event has a primary motion (the thing itself), secondary motion (particles, shake, flash), and ambient motion (drifting background, idle bobbing). If something feels flat, a layer is missing.

**Feedback recipes**

| Event | Motion |
|---|---|
| Pickup / score | Item scales up and fades toward the HUD counter; counter pops 1.0 -> 1.15 -> 1.0 in ~200ms; small particle burst |
| Player hit | 80-120ms white/red flash, 2-3 shake oscillations of 10-15% amplitude over 300-400ms, no overshoot |
| Button press | Scale to 0.97, release with 1.02 overshoot, settle at 1.0 (~150ms down, ~200ms up) |
| Success / level clear | Scale pop, checkmark or banner draw-in, particle burst, 300-400ms |
| Game over | Slow-mo or desaturate for ~400ms, panel slides/fades in with ease-out, then the restart button pulses gently |

**Choreography rules**
- Stagger lists and menu items: 50-100ms between items, keep the total under 500ms (long cascades make players wait).
- With 3+ things animating, no more than a third should move at once.
- Don't move anything across more than a third of the screen without an intermediate keyframe or a change of speed.
- Ambient layers can move opposite the hero at 20-30% of its speed (parallax) for depth.

**Implementation**
- UI: CSS transitions/keyframes on the DOM overlays, or Web Animations API. Animate `transform` and `opacity` only; they stay on the GPU and don't trigger layout.
- World: a tiny tween helper in `src/tween.js` (`tween(obj, props, ms, ease)` driven by the game loop's delta, so tweens respect pause and slow-mo) is enough. Add GSAP only if the game has many sequenced animations.
- Lottie (`lottie-web` / `@lottiefiles/dotlottie-web`) suits pre-made UI flourishes like a victory burst or loader; don't use it for per-frame gameplay objects.
- Honor `prefers-reduced-motion`: cut screen shake and flashing to a minimum or add a setting. Flashing and heavy shake can cause real discomfort.

**Full reference** (the complete upstream skill, in `references/motion-design/`; read what the task needs, not everything). Start with `index.md`, then:
- `director/motion-personality.md`, `director/emotion-mapping.md`: choosing the feel of the game
- `director/disney-principles.md`, `director/choreography.md`: richer character and multi-element motion
- `director/context-adaptation.md`: platform, accessibility and performance adjustments
- `patterns/state-feedback.md`, `patterns/entrance-exit.md`, `patterns/ambient-continuous.md`, `patterns/multi-element.md`: ready recipes for UI states, transitions, idle motion and staggers
- `reference/timing-easing-tables.md`, `reference/property-selection.md`, `reference/quality-checklist.md`, `reference/troubleshooting.md`: lookups and a final check before polish is called done

The upstream files are written for UI, so translate them to game objects (see the sections above) rather than copying values blindly.

**Troubleshooting**: robotic -> add easing and arc paths; flat/cheap -> add secondary and ambient layers; distracting -> reduce amplitude and apply the one-third rules; no personality -> commit to one archetype.

## Minimal game state machine

```js
const State = { MENU: 'menu', PLAYING: 'playing', GAMEOVER: 'gameover' };
let state = State.MENU;

function setState(next) {
  state = next;
  ui.show(next);               // toggles the DOM overlay for that state
  if (next === State.PLAYING) resetWorld();
}

renderer.setAnimationLoop(() => {
  const dt = Math.min(clock.getDelta(), 0.05);
  if (state === State.PLAYING) updateWorld(dt, input);
  renderer.render(scene, camera);
});
```

Every game gets all three states. A game without a restart path feels broken even if the mechanics work.

## Choosing a camera by genre

| Genre | Camera |
|-------|--------|
| Endless runner | Third-person behind and above, looking forward |
| Top-down shooter / arena | Orthographic or high perspective, fixed angle |
| Platformer | Side-on perspective that follows the player with damping |
| Maze / exploration | First-person (pointer lock on desktop, drag-look on touch) or high overhead |

## Quality bar before saying "done"
- Starts from a menu and restarts cleanly without reloading the page.
- Playable with keyboard on desktop and with touch on a phone-sized viewport.
- Score or goal visible; losing is possible and clear.
- `npm run build` passes with no errors.
