import Phaser from "phaser";

const TILE_SIZE = 32;

export class SelectionRenderer {
  private graphics: Phaser.GameObjects.Graphics;

  constructor(scene: Phaser.Scene) {
    this.graphics = scene.add.graphics();
  }

  draw(tileX: number, tileY: number) {
    this.graphics.clear();
    this.graphics.lineStyle(2, 0xffff00, 1);
    this.graphics.strokeRect(
      tileX * TILE_SIZE,
      tileY * TILE_SIZE,
      TILE_SIZE,
      TILE_SIZE
    );
  }
}
