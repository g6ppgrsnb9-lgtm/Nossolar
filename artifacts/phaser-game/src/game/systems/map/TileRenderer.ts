import Phaser from "phaser";
import { MapData } from "./MapData";
import { EventBus } from "../../core/EventBus";
import { TileUpdatedEvent } from "../../../shared/types/EventTypes";

const TILE_SIZE = 32;

const TILE_COLORS: Record<string, number | null> = {
  grass:    0x4a7c59,
  water:    0x2a5fa5,
  stone:    0x7a7a7a,
  building: 0x777777,
  house:    0xe8a838,
  mine:     0x6b3a2a,
  empty:    null,
};

export class TileRenderer {
  private scene: Phaser.Scene;
  private mapData: MapData;
  private graphics!: Phaser.GameObjects.Graphics;

  constructor(scene: Phaser.Scene, mapData: MapData, eventBus: EventBus) {
    this.scene = scene;
    this.mapData = mapData;

    eventBus.on("tileUpdated", (_data: TileUpdatedEvent) => {
      this.redraw();
    });

    eventBus.on("buildingSold", () => {
      this.redraw();
    });
  }

  draw() {
    this.graphics = this.scene.add.graphics();
    this.redraw();
  }

  private redraw() {
    this.graphics.clear();

    for (let y = 0; y < this.mapData.height; y++) {
      for (let x = 0; x < this.mapData.width; x++) {
        const tile = this.mapData.getTile(x, y);
        if (!tile) continue;

        const color = TILE_COLORS[tile.type];
        if (color === null) continue;

        this.graphics.fillStyle(color, 1);
        this.graphics.fillRect(x * TILE_SIZE, y * TILE_SIZE, TILE_SIZE, TILE_SIZE);
      }
    }
  }
}
