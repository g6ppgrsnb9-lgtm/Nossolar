import Phaser from "phaser";
import { MapData } from "./MapData";

const TILE_SIZE = 32;

const TILE_COLORS: Record<string, number | null> = {
  grass: 0x4a7c59,
  water: 0x2a5fa5,
  stone: 0x7a7a7a,
  empty: null,
};

export class TileRenderer {
  private scene: Phaser.Scene;
  private mapData: MapData;

  constructor(scene: Phaser.Scene, mapData: MapData) {
    this.scene = scene;
    this.mapData = mapData;
  }

  draw() {
    const graphics = this.scene.add.graphics();

    for (let y = 0; y < this.mapData.height; y++) {
      for (let x = 0; x < this.mapData.width; x++) {
        const tile = this.mapData.getTile(x, y);
        if (!tile) continue;

        const color = TILE_COLORS[tile.type];
        if (color === null) continue;

        graphics.fillStyle(color, 1);
        graphics.fillRect(x * TILE_SIZE, y * TILE_SIZE, TILE_SIZE, TILE_SIZE);
      }
    }
  }
}
