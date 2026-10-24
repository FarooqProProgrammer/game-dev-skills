# Core Game Anatomy & Essential Systems

A practical guide to the core systems that make a game function: Health & Lives, Collectibles & Power-ups, Enemy AI behaviors, Save Persistence, and Audio/Settings in Three.js and browser games.

---

## 1. Health, Lives & Invulnerability Frames (i-Frames)

Every combat or survival game requires predictable health mechanics. Giving players brief invulnerability with visual feedback prevents unfair multi-hit deaths.

```javascript
export class HealthSystem {
  constructor({ maxHealth = 3, lives = 3, iframeDuration = 1.0 }) {
    this.maxHealth = maxHealth;
    this.health = maxHealth;
    this.lives = lives;
    this.iframeDuration = iframeDuration;
    this.iframeTimer = 0;
    this.isDead = false;
  }

  update(dt, playerMesh) {
    if (this.iframeTimer > 0) {
      this.iframeTimer -= dt;
      // Visual feedback: blink character mesh while invulnerable
      if (playerMesh) {
        playerMesh.visible = Math.floor(this.iframeTimer * 10) % 2 === 0;
      }
    } else if (playerMesh) {
      playerMesh.visible = true;
    }
  }

  takeDamage(amount = 1) {
    if (this.iframeTimer > 0 || this.isDead) return false;

    this.health -= amount;
    this.iframeTimer = this.iframeDuration;

    if (this.health <= 0) {
      this.lives -= 1;
      if (this.lives > 0) {
        this.respawn();
      } else {
        this.isDead = true;
      }
    }
    return true; // Damage was applied
  }

  heal(amount = 1) {
    this.health = Math.min(this.health + amount, this.maxHealth);
  }

  respawn() {
    this.health = this.maxHealth;
    this.iframeTimer = this.iframeDuration * 1.5; // Extra cushion on respawn
  }
}
```

---

## 2. Collectibles & Power-Up Buffs

Pickups drive reward loops. Support both instant rewards (coins, hearts) and duration buffs (speed boost, magnet, shield).

```javascript
export class PowerUpManager {
  constructor() {
    this.activeBuffs = new Map(); // key -> remainingDuration
  }

  applyBuff(buffName, durationSeconds, onStart, onEnd) {
    if (!this.activeBuffs.has(buffName)) {
      if (onStart) onStart();
    }
    this.activeBuffs.set(buffName, {
      duration: durationSeconds,
      onEnd
    });
  }

  isBuffActive(buffName) {
    return this.activeBuffs.has(buffName);
  }

  update(dt) {
    for (const [name, buff] of this.activeBuffs.entries()) {
      buff.duration -= dt;
      if (buff.duration <= 0) {
        if (buff.onEnd) buff.onEnd();
        this.activeBuffs.delete(name);
      }
    }
  }
}
```

### Magnet Attraction Effect
When the player has a magnet buff or gets within pickup radius, smoothly pull items toward the player:

```javascript
export function updateCollectibles(collectibles, playerPos, magnetActive, dt) {
  const pickupRadiusSq = 1.0;
  const magnetRadiusSq = magnetActive ? 36.0 : 4.0; // 6 units or 2 units

  for (let i = collectibles.length - 1; i >= 0; i--) {
    const item = collectibles[i];
    const distSq = item.position.distanceToSquared(playerPos);

    // Magnetic pull
    if (distSq < magnetRadiusSq) {
      item.position.lerp(playerPos, dt * 5.0);
    }

    // Collection event
    if (distSq < pickupRadiusSq) {
      item.onCollect();
      collectibles.splice(i, 1);
    }
  }
}
```

---

## 3. Enemy AI State Machine (Patrol, Chase & Telegraph)

Unpredictable or instant attacks feel cheap. Use a simple finite-state machine (FSM) where enemies telegraph their attacks with visual cues:

```
[PATROL] ──(player in aggro range)──> [CHASE] ──(close range)──> [TELEGRAPH] ──(timer done)──> [ATTACK] ──> [COOLDOWN]
   ▲                                     │                                                            │
   └────────(player lost/too far)────────┴────────────────────────────────────────────────────────────┘
```

```javascript
const AIState = {
  PATROL: 'patrol',
  CHASE: 'chase',
  TELEGRAPH: 'telegraph',
  ATTACK: 'attack',
  COOLDOWN: 'cooldown'
};

export class EnemyController {
  constructor(mesh, waypoints = []) {
    this.mesh = mesh;
    this.waypoints = waypoints;
    this.currentWaypointIndex = 0;
    this.state = AIState.PATROL;
    this.speed = 3.0;
    this.aggroRadius = 10.0;
    this.attackRadius = 2.0;
    this.timer = 0;
  }

  update(dt, playerPosition) {
    const distToPlayer = this.mesh.position.distanceTo(playerPosition);

    switch (this.state) {
      case AIState.PATROL: {
        if (distToPlayer < this.aggroRadius) {
          this.state = AIState.CHASE;
          break;
        }
        if (this.waypoints.length > 0) {
          const target = this.waypoints[this.currentWaypointIndex];
          this.moveToward(target, this.speed * 0.5, dt);
          if (this.mesh.position.distanceTo(target) < 0.5) {
            this.currentWaypointIndex = (this.currentWaypointIndex + 1) % this.waypoints.length;
          }
        }
        break;
      }

      case AIState.CHASE: {
        if (distToPlayer > this.aggroRadius * 1.5) {
          this.state = AIState.PATROL; // Player escaped
          break;
        }
        if (distToPlayer < this.attackRadius) {
          this.state = AIState.TELEGRAPH;
          this.timer = 0.5; // 500ms warning window
          this.flashWarningColor(true);
          break;
        }
        this.moveToward(playerPosition, this.speed, dt);
        break;
      }

      case AIState.TELEGRAPH: {
        // Stop moving, warn the player (e.g. scale pop, red tint)
        this.timer -= dt;
        if (this.timer <= 0) {
          this.state = AIState.ATTACK;
          this.flashWarningColor(false);
          this.performAttack(playerPosition);
        }
        break;
      }

      case AIState.ATTACK: {
        // Strike executed; transition immediately to cooldown
        this.state = AIState.COOLDOWN;
        this.timer = 1.0; // 1s rest before next action
        break;
      }

      case AIState.COOLDOWN: {
        this.timer -= dt;
        if (this.timer <= 0) {
          this.state = distToPlayer < this.aggroRadius ? AIState.CHASE : AIState.PATROL;
        }
        break;
      }
    }
  }

  moveToward(target, speed, dt) {
    const dir = target.clone().sub(this.mesh.position);
    dir.y = 0; // Lock to ground plane
    if (dir.lengthSq() > 0.001) {
      dir.normalize();
      this.mesh.position.addScaledVector(dir, speed * dt);
      this.mesh.lookAt(target.x, this.mesh.position.y, target.z);
    }
  }

  flashWarningColor(isWarning) {
    if (this.mesh.material) {
      this.mesh.material.color.setHex(isWarning ? 0xff3333 : 0xffffff);
    }
  }

  performAttack(playerPos) {
    // Fire projectile, swing hitbox, or trigger damage if still in range
  }
}
```

---

## 4. Save & Persistence (`localStorage`)

Save high scores, completed levels, collected currency, and settings. Wrap everything in `try/catch` since private browsing or browser security settings can block `localStorage`.

```javascript
const SAVE_KEY = 'web_game_save_v1';

export class SaveSystem {
  static defaultData = {
    highScore: 0,
    unlockedLevel: 1,
    coins: 0,
    settings: {
      sfxVolume: 0.8,
      bgmVolume: 0.5,
      screenShake: true
    }
  };

  static load() {
    try {
      const raw = localStorage.getItem(SAVE_KEY);
      if (!raw) return { ...this.defaultData };
      return { ...this.defaultData, ...JSON.parse(raw) };
    } catch (e) {
      console.warn('Could not read localStorage:', e);
      return { ...this.defaultData };
    }
  }

  static save(data) {
    try {
      localStorage.setItem(SAVE_KEY, JSON.stringify(data));
      return true;
    } catch (e) {
      console.warn('Could not write to localStorage:', e);
      return false;
    }
  }

  static updateHighScore(newScore) {
    const data = this.load();
    if (newScore > data.highScore) {
      data.highScore = newScore;
      this.save(data);
      return true;
    }
    return false;
  }
}
```

---

## 5. Audio & Settings System

### Web Audio Safe Unlock
Browsers block audio playback until user interaction. Attach an unlock handler to the game's start or un-pause button:

```javascript
class AudioManager {
  constructor() {
    this.ctx = null;
    this.sfxGain = null;
    this.bgmGain = null;
    this.isMuted = false;
  }

  init() {
    if (this.ctx) return;
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    this.ctx = new AudioContext();

    this.sfxGain = this.ctx.createGain();
    this.bgmGain = this.ctx.createGain();

    this.sfxGain.connect(this.ctx.destination);
    this.bgmGain.connect(this.ctx.destination);
  }

  unlock() {
    this.init();
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  // Synthesize procedural retro sound effects without downloading files
  playTone(freq, type = 'sine', duration = 0.15) {
    if (!this.ctx || this.isMuted) return;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, this.ctx.currentTime);

    gain.gain.setValueAtTime(0.3, this.ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + duration);

    osc.connect(gain);
    gain.connect(this.sfxGain);

    osc.start();
    osc.stop(this.ctx.currentTime + duration);
  }

  playJump() { this.playTone(440, 'triangle', 0.15); }
  playCoin() { this.playTone(880, 'sine', 0.2); }
  playHurt() { this.playTone(150, 'sawtooth', 0.25); }
}

export const audio = new AudioManager();
```
