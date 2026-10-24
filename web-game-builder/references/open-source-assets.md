# Open-Source Game Asset Platforms & Web Pipeline

A curated directory of open-source, CC0 (Public Domain), and royalty-free game asset platforms for 3D web games built with Three.js and Vite, alongside integration recipes and web performance budgets.

---

## 1. Curated Platform Directory

### 3D Models & Low-Poly Characters / Environments
| Platform | URL | Primary Formats | Primary License | Best For |
|---|---|---|---|---|
| **Kenney** | [kenney.nl/assets](https://kenney.nl/assets) | GLB, glTF, OBJ, FBX | **CC0 (Public Domain)** | Prototyping, modular kits, vehicles, arcade, weapons, space, medieval |
| **Poly Pizza** | [poly.pizza](https://poly.pizza) | GLTF, GLB, OBJ | **CC0 & CC-BY** | Thousands of lightweight low-poly props, characters, food, items |
| **Quaternius** | [quaternius.com](https://quaternius.com) | GLTF, FBX, OBJ | **CC0 (Public Domain)** | Fully rigged & animated modular characters, monsters, mech, sci-fi |
| **Kay Lousberg** | [kaylousberg.com/game-assets](https://kaylousberg.com/game-assets) | GLTF, FBX, OBJ | **CC0 (Public Domain)** | Stylized character packs (adventurers, skeletons, dungeon, cyber) |
| **OpenGameArt (3D)** | [opengameart.org](https://opengameart.org/art-search-advanced?keys=&field_art_type_tid%5B%5D=10) | Blend, GLTF, OBJ | CC0, CC-BY, GPL | Community-contributed 3D models and terrain |
| **Poly Haven (Models)** | [polyhaven.com/models](https://polyhaven.com/models) | GLTF, BLEND | **CC0 (Public Domain)** | High-detail props, nature, photorealistic environmental pieces |
| **ambientCG** | [ambientcg.com](https://ambientcg.com) | GLTF, OBJ | **CC0 (Public Domain)** | 3D models, photogrammetry scans, rocks, foliage |
| **Sketchfab (Free)** | [sketchfab.com](https://sketchfab.com/feed) | glTF, GLB | CC0, CC-BY (Filter by "Downloadable") | Unique hero models, vehicles, architectural landmarks |
| **Mixamo** | [mixamo.com](https://mixamo.com) | FBX (export to GLB) | Free for personal & commercial use | Rigged humanoid characters with hundreds of mocap animations |

### PBR Textures, Materials & HDRIs
| Platform | URL | Formats | License | Best For |
|---|---|---|---|---|
| **Poly Haven** | [polyhaven.com](https://polyhaven.com) | JPG, PNG, EXR, HDR | **CC0** | The gold standard for skyboxes/HDRIs and PBR ground/wall textures |
| **ambientCG** | [ambientcg.com](https://ambientcg.com) | PNG, JPG, EXR | **CC0** | 1800+ seamless PBR texture sets (Normal, Roughness, Metalness, AO) |
| **3DTextures.me** | [3dtextures.me](https://3dtextures.me) | Seamless PNG | **CC0** | Seamless stylized and realistic tileable textures |

### Audio, Sound Effects & Music
| Platform | URL | Formats | License | Best For |
|---|---|---|---|---|
| **Kenney Audio** | [kenney.nl/assets/category:Audio](https://kenney.nl/assets/category:Audio) | OGG, WAV, MP3 | **CC0** | UI clicks, impact thuds, laser shots, footstep packs, retro jingles |
| **Freesound** | [freesound.org](https://freesound.org) | WAV, MP3, FLAC | CC0 & CC-BY (Filter by license) | Organic sound effects, environmental ambience, weapon Foley |
| **OpenGameArt (Audio)** | [opengameart.org/art-search-advanced?keys=&field_art_type_tid%5B%5D=12](https://opengameart.org) | OGG, MP3 | CC0 & CC-BY | Complete game soundtracks, looping background music tracks |
| **Incompetech** | [incompetech.com/music](https://incompetech.com/music) | MP3 | CC-BY 3.0 / 4.0 | Iconic royalty-free background music by Kevin MacLeod across all genres |
| **Soniss GDC Archives** | [soniss.com/gameaudiobundles](https://soniss.com/gameaudiobundles) | WAV | Royalty-Free Commercial | Tens of gigabytes of professional cinema-grade sound design |
| **jsfxr / sfxr** | [sfxr.me](https://sfxr.me) | WAV / Sound Synthesis Code | Public Domain | Retro 8-bit sound effects (jump, pickup, explosion, hurt) |
| **Chiptone** | [sfbgames.itch.io/chiptone](https://sfbgames.itch.io/chiptone) | WAV | Free / In-browser tool | Interactive retro sound FX synthesizer |

### 2D Sprites, UI Elements & Icons
| Platform | URL | Formats | License | Best For |
|---|---|---|---|---|
| **Kenney UI / Sprites** | [kenney.nl/assets/category:2D](https://kenney.nl/assets/category:2D) | PNG, SVG | **CC0** | Game controller buttons, cursor crosshairs, particle textures, HUD icons |
| **Game-icons.net** | [game-icons.net](https://game-icons.net) | SVG, PNG | **CC-BY 3.0** | 4,000+ vector game icons for abilities, spellbooks, weapons, inventory |
| **OpenGameArt (2D)** | [opengameart.org](https://opengameart.org) | PNG, PSD | CC0 & CC-BY | 2D character sprites, tilemaps, particle sheets |
| **itch.io Game Assets** | [itch.io/game-assets/free](https://itch.io/game-assets/free) | Diverse | Diverse (check page) | Pixel art packs, stylized UI widgets, indie character sets |

### Web Game Fonts
| Platform | URL | Formats | License | Best For |
|---|---|---|---|---|
| **Google Fonts** | [fonts.google.com](https://fonts.google.com) | WOFF2, TTF | **SIL Open Font (OFL)** | Clean HUD typography (e.g. *Press Start 2P*, *Rubik*, *Outfit*, *Bebas Neue*) |
| **Kenney Fonts** | [kenney.nl/assets/category:Fonts](https://kenney.nl/assets/category:Fonts) | TTF | **CC0** | Pixel, blocky, and arcade display fonts |
| **DaFont (Free filter)** | [dafont.com](https://www.dafont.com) | TTF, OTF | Filter by "100% Free" | Stylized titles, graffiti, sci-fi fonts |

---

## 2. Licensing & Attribution Guide

When using open-source game assets, always verify and follow their license terms:

- **CC0 (Creative Commons Zero / Public Domain)**:
  - Free for personal and commercial use.
  - No attribution is legally required, though crediting creators is good practice.
- **CC-BY (Creative Commons Attribution)**:
  - Free for personal and commercial use.
  - **Attribution is mandatory**. You must provide creator name, source link, and license notice.
- **SIL Open Font License (OFL)**:
  - Free to use and bundle with web applications and games.
- **Avoid CC-NC (Non-Commercial)** if you or the user intend to publish or monetize the game on platforms like itch.io or Steam.

### Ready-to-Use In-Game Credits Template

In your game's menu overlay or `README.md`, include a concise credits section:

```html
<!-- Inside ui.js or credits modal -->
<div class="credits-panel">
  <h3>Credits & Attributions</h3>
  <p><strong>Game Design & Code:</strong> Built with Three.js & Vite</p>
  <p><strong>3D Models:</strong> "Modular Dungeon" by <a href="https://kaylousberg.com" target="_blank">Kay Lousberg</a> (CC0)</p>
  <p><strong>Audio & SFX:</strong> "Impact Sounds" by <a href="https://kenney.nl" target="_blank">Kenney</a> (CC0)</p>
  <p><strong>Music:</strong> "Sneaky Snitch" by Kevin MacLeod (<a href="https://incompetech.com" target="_blank">incompetech.com</a>, CC-BY 3.0)</p>
  <p><strong>Icons:</strong> <a href="https://game-icons.net" target="_blank">Game-icons.net</a> (CC-BY 3.0)</p>
</div>
```

---

## 3. Three.js + Vite Web Asset Pipeline

### Recommended Folder Layout
In Vite, files located inside `public/` are served at the root URL as static assets without bundling overhead:

```
<project-root>/
└── public/
    └── assets/
        ├── models/         # .glb or .gltf files
        ├── audio/          # .mp3, .ogg sound effects and music
        ├── textures/       # .webp or .png diffuse, normal, roughness maps
        └── ui/             # icons, crosshairs, sprite sheets
```

### Loading 3D Models (`GLTFLoader`)
Always prefer single-file binary `.glb` files over multi-file `.gltf` for web games:

```javascript
import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { DRACOLoader } from 'three/examples/jsm/loaders/DRACOLoader.js';

// Setup loader with optional Draco decompression
const dracoLoader = new DRACOLoader();
dracoLoader.setDecoderPath('https://www.gstatic.com/draco/versioned/decoders/1.5.6/');

const gltfLoader = new GLTFLoader();
gltfLoader.setDRACOLoader(dracoLoader);

/**
 * Loads a GLB model and configures shadow/materials
 */
export async function loadModel(path) {
  return new Promise((resolve, reject) => {
    gltfLoader.load(
      path,
      (gltf) => {
        const root = gltf.scene;
        root.traverse((child) => {
          if (child.isMesh) {
            child.castShadow = true;
            child.receiveShadow = true;
            // Prevent material texture bleeding
            if (child.material.map) {
              child.material.map.colorSpace = THREE.SRGBColorSpace;
            }
          }
        });
        resolve({
          scene: root,
          animations: gltf.animations || []
        });
      },
      undefined,
      (error) => reject(error)
    );
  });
}
```

### Simple Asset Manager Cache
Avoid re-fetching models or audio across restarts:

```javascript
class AssetManager {
  constructor() {
    this.models = new Map();
    this.audioBuffers = new Map();
    this.textureLoader = new THREE.TextureLoader();
    this.audioLoader = new THREE.AudioLoader();
  }

  async loadGLTF(key, url) {
    if (this.models.has(key)) return this.models.get(key).clone();
    const data = await loadModel(url);
    this.models.set(key, data.scene);
    return data.scene.clone();
  }

  loadTexture(url) {
    const tex = this.textureLoader.load(url);
    tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
  }
}

export const assets = new AssetManager();
```

---

## 4. WebGL Performance Budgets for Browser Games

| Metric | Mobile Target | Desktop Target | Recommendation |
|---|---|---|---|
| **Triangle Count (Total Scene)** | < 30,000 | < 150,000 | Use low-poly models; prune unseen faces |
| **Draw Calls** | < 50 | < 150 | Combine meshes or use `THREE.InstancedMesh` |
| **Texture Dimensions** | 512 × 512 | 1024 × 1024 | Max 2048 only for hero skyboxes; power-of-two sizes |
| **Model File Size** | < 1.5 MB per model | < 5 MB per model | Compress via `gltf-transform` or Draco |
| **Audio Format** | OGG (Chrome/Firefox), MP3 (Safari) | OGG / MP3 | Keep sound effects < 500ms; compress music to 128kbps |
