# Level Design & Progression Architectures

A guide to structuring game levels, progression curves, procedural spawners, and level design frameworks for 3D web games.

---

## 1. The Three Core Level Architectures

### Pattern A: Discrete Multi-Level Progression (Stages 1, 2, 3...)
Best for puzzle games, platformers, dungeon crawlers, and adventure games. Each level is defined by explicit configuration data:

```javascript
// src/levels/levelData.js
export const LEVELS = [
  {
    id: 1,
    name: "The Awakening",
    objective: "Reach the portal",
    spawnPoint: [0, 1, 0],
    exitPoint: [0, 1, 50],
    parTime: 45, // seconds
    obstacles: [
      { type: 'spike', pos: [0, 0, 15] },
      { type: 'spike', pos: [2, 0, 30] }
    ],
    collectibles: [
      { type: 'coin', pos: [0, 1, 10] },
      { type: 'coin', pos: [0, 1, 25] },
      { type: 'coin', pos: [0, 1, 40] }
    ]
  },
  {
    id: 2,
    name: "Lava Leap",
    objective: "Collect 5 keys to open the gate",
    spawnPoint: [0, 1, 0],
    exitPoint: [0, 1, 80],
    hazards: [{ type: 'lava_pit', startZ: 20, endZ: 40 }]
  }
];
```

#### Level Manager Flow
```javascript
export class LevelManager {
  constructor(world, ui) {
    this.world = world;
    this.ui = ui;
    this.currentLevelIndex = 0;
  }

  loadLevel(index) {
    this.currentLevelIndex = index;
    const levelData = LEVELS[index];
    if (!levelData) {
      this.ui.showGameCompleted();
      return;
    }

    // 1. Clear existing level meshes & collision bodies
    this.world.clearLevel();

    // 2. Spawn geometries, player, hazards, pickups
    this.world.buildFromData(levelData);

    // 3. Update HUD with level name & objective
    this.ui.showLevelIntro(levelData.name, levelData.objective);
  }

  nextLevel() {
    this.loadLevel(this.currentLevelIndex + 1);
  }

  restartCurrentLevel() {
    this.loadLevel(this.currentLevelIndex);
  }
}
```

---

### Pattern B: Endless Procedural Spawning (Runners & Fly-throughs)
Best for endless runners, obstacle-dodgers, and infinite flappy/racing games. Rather than one massive scene, spawn fixed-length "chunks" ahead of the player and recycle chunks behind them.

```
[Old chunk recycled] <── [Player camera] ──> [Active chunk] ──> [Pre-spawned chunk] ──> [Ahead]
```

```javascript
export class EndlessChunkManager {
  constructor(scene, chunkLength = 40) {
    this.scene = scene;
    this.chunkLength = chunkLength;
    this.activeChunks = [];
    this.nextSpawnZ = 0;
    this.difficulty = 1.0;

    // Pre-populate initial safe runway
    for (let i = 0; i < 4; i++) {
      this.spawnChunk(i === 0); // First chunk is hazard-free
    }
  }

  spawnChunk(isSafe = false) {
    const chunkGroup = new THREE.Group();
    chunkGroup.position.z = this.nextSpawnZ;

    // Floor / Environment mesh
    const road = this.createRoadMesh(this.chunkLength);
    chunkGroup.add(road);

    // Populate hazards based on difficulty ramp
    if (!isSafe) {
      this.populateObstacles(chunkGroup, this.difficulty);
    }

    this.scene.add(chunkGroup);
    this.activeChunks.push(chunkGroup);
    this.nextSpawnZ += this.chunkLength;
  }

  update(playerZ) {
    // Increase difficulty slowly with distance
    this.difficulty = 1.0 + (playerZ / 200) * 0.5;

    // Spawn new chunk when player approaches the horizon
    const horizon = playerZ + this.chunkLength * 2.5;
    if (this.nextSpawnZ < horizon) {
      this.spawnChunk();
    }

    // Recycle chunks that are far behind the camera
    if (this.activeChunks.length > 0) {
      const oldest = this.activeChunks[0];
      if (oldest.position.z < playerZ - this.chunkLength) {
        this.scene.remove(oldest);
        this.disposeHierarchy(oldest);
        this.activeChunks.shift();
      }
    }
  }
}
```

---

### Pattern C: Wave-Based Survival Arena
Best for top-down shooters, zombie survival, and arena brawlers.

```javascript
export const WAVES = [
  { wave: 1, totalEnemies: 6, spawnInterval: 2.0, enemyTypes: ['basic'] },
  { wave: 2, totalEnemies: 12, spawnInterval: 1.5, enemyTypes: ['basic', 'fast'] },
  { wave: 3, totalEnemies: 18, spawnInterval: 1.2, enemyTypes: ['fast', 'tank'], isBossWave: true }
];

export class WaveController {
  constructor(onWaveStart, onWaveClear) {
    this.currentWave = 0;
    this.aliveEnemies = 0;
    this.spawnedCount = 0;
    this.timer = 0;
    this.onWaveStart = onWaveStart;
    this.onWaveClear = onWaveClear;
    this.state = 'intermission'; // 'spawning', 'combat', 'intermission'
  }

  startNextWave() {
    this.currentWave++;
    this.spawnedCount = 0;
    this.aliveEnemies = 0;
    this.state = 'spawning';
    this.onWaveStart(this.currentWave);
  }

  enemyDefeated() {
    this.aliveEnemies--;
    const config = WAVES[this.currentWave - 1];
    if (this.spawnedCount >= config.totalEnemies && this.aliveEnemies <= 0) {
      this.state = 'intermission';
      this.onWaveClear(this.currentWave);
    }
  }
}
```

---

## 2. The 4-Step Level Design Framework (Kishōtenketsu)

Popularized by Nintendo (Super Mario, Zelda), this 4-step structure introduces mechanics without intrusive text tutorials:

| Step | Phase | Purpose | Example (Moving Platform) |
|---|---|---|---|
| **1** | **Introduce (Ki)** | Demonstrate the mechanic in absolute safety. No hazards, no fail state. | A moving platform over solid ground. Player steps on it and sees it move. |
| **2** | **Develop (Shō)** | Add a low-stakes challenge that requires applying what was learned. | A moving platform over a small pit. If they fall, a ladder lets them retry. |
| **3** | **Twist (Ten)** | Add a complication, unexpected twist, or combine with another mechanic. | Two moving platforms with alternating timings over spikes, or with a hazard flying overhead. |
| **4** | **Mastery (Ketsu)** | A climactic test demonstrating mastery, followed by a rewarding exit. | A sequence of fast-moving platforms leading to the level goal or boss arena. |

---

## 3. Difficulty Pacing & The Tension Curve

A flat difficulty ramp tires the player. A good game uses a **sawtooth curve** that alternates between tension and relaxation:

```
Tension
  ▲               [Peak: Boss / Hard Room]
  │                     /\
  │       [Set piece]  /  \
  │          /\       /    \
  │         /  \     /      \
  │  /\    /    \___/        \___ [Breathing Room / Reward]
  │ /  \__/ [Breathing Room]
  └─────────────────────────────────► Time / Progress
```

### Key Pacing Principles:
1. **Breathing Room**: Always place a calm space (safe room, coin cache, health refill, or dialogue) after a high-stress encounter.
2. **Read-Ahead Time**: In 3D space, ensure camera positioning gives players at least **1.5 to 2.0 seconds** of reaction time before reaching hazards. Never spawn obstacles directly under the camera or without telegraphing.
3. **Checkpoints**: Place checkpoints immediately *after* difficult challenges (so players don't have to repeat what they already mastered), never immediately *before* an instant-kill hazard.
4. **Fairness Rule**: A death should always feel like player error, never a surprise ambush from an unseen angle.
