import * as Phaser from 'phaser';

const W = 480;
const H = 720;

const loadBest = () => {
  try {
    return Number(localStorage.getItem('best')) || 0;
  } catch {
    return 0;
  }
};
const saveBest = (value) => {
  try {
    localStorage.setItem('best', String(value));
  } catch {
    // Private windows and some iframes block storage.
  }
};

class Play extends Phaser.Scene {
  constructor() {
    super('play');
  }

  create() {
    this.score = 0;
    this.over = false;
    this.player = this.add.rectangle(W / 2, H - 60, 48, 48, 0x4ade80);
    this.physics.add.existing(this.player);
    this.player.body.setCollideWorldBounds(true);

    this.hazards = this.physics.add.group({ maxSize: 30 });
    this.physics.add.overlap(this.player, this.hazards, () => this.end());

    this.keys = this.input.keyboard.addKeys('LEFT,RIGHT,A,D,SPACE');
    this.label = this.add.text(16, 16, '', { fontSize: '24px', color: '#fff' });
    this.spawner = this.time.addEvent({ delay: 600, loop: true, callback: () => this.spawn() });
    this.publish('playing');
  }

  spawn() {
    let block = this.hazards.getFirstDead(false);
    if (!block) {
      if (this.hazards.isFull()) return;
      block = this.add.rectangle(0, 0, 40, 40, 0xf87171);
      this.hazards.add(block);
    }
    block.setActive(true).setVisible(true);
    block.body.enable = true;
    block.body.reset(Phaser.Math.Between(20, W - 20), -20);
    block.body.setVelocityY(220 + this.score * 4);
  }

  // Read by playtest scripts, so tests can check state instead of pixels.
  publish(state) {
    window.__game = { state, score: this.score, x: Math.round(this.player.x) };
  }

  end() {
    if (this.over) return;
    this.over = true;
    this.physics.pause();
    this.spawner.remove();
    const best = Math.max(this.score, loadBest());
    saveBest(best);
    this.add
      .text(W / 2, H / 2, `Game over\nBest ${best}\nTap or Space`, {
        fontSize: '32px',
        color: '#fff',
        align: 'center',
      })
      .setOrigin(0.5);
    this.publish('gameover');
    this.time.delayedCall(400, () => {
      this.input.once('pointerdown', () => this.scene.restart());
      this.input.keyboard.once('keydown-SPACE', () => this.scene.restart());
    });
  }

  update() {
    if (this.over) return;
    const { LEFT, RIGHT, A, D } = this.keys;
    const pointer = this.input.activePointer;
    let move = (RIGHT.isDown || D.isDown ? 1 : 0) - (LEFT.isDown || A.isDown ? 1 : 0);
    if (pointer.isDown) move = pointer.x < W / 2 ? -1 : 1;
    this.player.body.setVelocityX(move * 360);

    for (const block of this.hazards.getChildren()) {
      if (block.active && block.y > H + 20) {
        block.setActive(false).setVisible(false);
        block.body.enable = false;
        this.score += 1;
      }
    }
    this.label.setText(`Score ${this.score}`);
    this.publish('playing');
  }
}

new Phaser.Game({
  type: Phaser.AUTO,
  parent: 'game',
  width: W,
  height: H,
  backgroundColor: '#1f2937',
  scale: { mode: Phaser.Scale.FIT, autoCenter: Phaser.Scale.CENTER_BOTH },
  physics: { default: 'arcade' },
  scene: [Play],
});
