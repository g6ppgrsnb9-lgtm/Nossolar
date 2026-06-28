import Phaser from "phaser";
import { SelectionManager } from "../selection/SelectionManager";

const TILE_SIZE = 32;

export class SelectionRenderer {
  private graphics: Phaser.GameObjects.Graphics;
  private selectionManager: SelectionManager;

  constructor(scene: Phaser.Scene, selectionManager: SelectionManager) {
    this.graphics = scene.add.graphics();
    this.selectionManager = selectionManager;
  }

  update() {
    this.graphics.clear();

    const tile = this.selectionManager.getSelectedTile();
    if (!tile) return;

    this.graphics.lineStyle(2, 0xffff00, 1);
    this.graphics.strokeRect(
      tile.x * TILE_SIZE,
      tile.y * TILE_SIZE,
      TILE_SIZE,
      TILE_SIZE
    );
  }
}
