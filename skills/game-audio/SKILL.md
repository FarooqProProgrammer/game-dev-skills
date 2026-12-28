---
name: game-audio
description: Use when adding or fixing sound in a game - sound effects, music, volume and mute, audio that will not play in the browser or on iOS, generating placeholder sounds without asset files.
---

# Game audio

Sound makes feedback readable. Add a few clear sounds before adding many.

**Priority:** player action, taking damage, reward, failure, then UI, ambience, music.

## Placeholder sounds with no files

Web Audio, no dependencies. Call `unlock()` from the first click, tap or key press.

```js
let ctx, master;

export function unlock() {
  if (!ctx) {
    ctx = new AudioContext();
    master = ctx.createGain();
    master.connect(ctx.destination);
  }
  if (ctx.state !== 'running') ctx.resume();
}

export function beep({ from = 440, to = from, time = 0.1, type = 'square', volume = 0.2 } = {}) {
  if (!ctx) return;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  const now = ctx.currentTime;
  osc.type = type;
  osc.frequency.setValueAtTime(from, now);
  osc.frequency.exponentialRampToValueAtTime(to, now + time);
  gain.gain.setValueAtTime(volume, now);
  gain.gain.exponentialRampToValueAtTime(0.001, now + time);
  osc.connect(gain).connect(master);
  osc.start(now);
  osc.stop(now + time);
}

export const setMuted = (muted) => master && (master.gain.value = muted ? 0 : 1);

export const sfx = {
  jump: () => beep({ from: 300, to: 600, time: 0.12 }),
  coin: () => beep({ from: 900, to: 1400, time: 0.08, type: 'sine' }),
  hit: () => beep({ from: 200, to: 60, time: 0.2, type: 'sawtooth' }),
};
```

`exponentialRampToValueAtTime` cannot ramp to 0; use a small positive value.

## Real assets

- Short effects: `.ogg` or `.mp3`, decoded once and reused.
- Music: looping `.ogg` or `.m4a`. MP3 adds silence at the ends, so it loops with a gap.
- Vary repeated sounds: pitch by about 5% either way.
- Separate music and effects volume, saved between sessions.
- Lower music while important sounds play.
- Record each asset's source and license. CC0 needs no credit; CC-BY does.

## When nothing plays

| Symptom | Fix |
|---|---|
| Silent until reload or first tap | create or resume the context in an input handler |
| Silent on iPhone only | check the ring/silent switch; resume on `touchend` |
| Crackles or cuts out | limit simultaneous copies of one sound |
| Plays in a hidden tab | `ctx.suspend()` on `visibilitychange`, then `resume()` |
