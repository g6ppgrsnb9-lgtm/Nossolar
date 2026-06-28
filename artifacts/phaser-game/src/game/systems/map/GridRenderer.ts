import Phaser from "phaser";

export class GridRenderer {
  private scene: Phaser.Scene;

  constructor(scene: Phaser.Scene) {
    this.scene = scene;
  }

  draw() {
    const graphics = this.scene.add.graphics();
    graphics.lineStyle(1, 0x333333, 1);

    const width = 800;
    const height = 600;
    const cellSize = 32;

    for (let x = 0; x <= width; x += cellSize) {
      graphics.moveTo(x, 0);
      graphics.lineTo(x, height);
    }

    for (let y = 0; y <= height; y += cellSize) {
      graphics.moveTo(0, y);
      graphics.lineTo(width, y);
    }

    graphics.strokePath();
  }
}
