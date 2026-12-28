---
name: game-performance
description: Use when a game has low or uneven frame rate, stutters, lags on phones, drains battery, grows in memory, or loads slowly - or before shipping a browser game to mobile.
---

# Game performance

Measure, change one thing, measure again. Do not optimize by guessing.

## Measure

Target 60 fps: about 16 ms per frame. Look at the slow frames, not the average.

```js
const times = [];
let last = performance.now();
function sample(now) {
  times.push(now - last);
  last = now;
  if (times.length === 300) {
    const sorted = [...times].sort((a, b) => a - b);
    console.log(`median ${sorted[150].toFixed(1)} ms, p95 ${sorted[285].toFixed(1)} ms`);
    times.length = 0;
  }
  requestAnimationFrame(sample);
}
requestAnimationFrame(sample);
```

Then record in the browser's Performance panel to see where the time goes. Test on
a real phone; desktop CPU throttling does not imitate a phone GPU. Headless
browsers may render without a GPU, so their frame rates say nothing.

## Find the limit

| Test | If the frame rate recovers, the limit is |
|---|---|
| Halve the canvas resolution | pixels: effects, overdraw, pixel ratio |
| Hide half the objects | draw calls or vertices |
| Pause game logic, keep drawing | your update code |

## Fixes by limit

- **Pixels:** cap pixel ratio at 2, fewer full-screen effects, smaller or no
  shadows, less layered transparency.
- **Draw calls:** texture atlases (2D), shared materials and instancing (3D), cull
  what is off screen.
- **Update code:** pool objects, allocate nothing per frame, spatial grid instead
  of every-pair collision checks, run AI less often than rendering.
- **Stutter every few seconds:** garbage collection; look for per-frame arrays,
  closures and vectors.
- **Memory grows per restart:** remove listeners and timers; in Three.js call
  `dispose()` on geometries, materials and textures.
- **Slow load:** compress textures and audio, load later levels on demand.

Report the before and after numbers and the device they came from.
