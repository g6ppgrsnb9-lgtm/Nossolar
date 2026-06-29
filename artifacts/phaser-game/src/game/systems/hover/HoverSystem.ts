import Phaser from "phaser";
import { EventBus } from "../../core/EventBus";

const TILE_SIZE = 32;

export class HoverSystem {
  private scene: Phaser.Scene;
  private eventBus: EventBus;

  constructor(scene: Phaser.Scene, eventBus: EventBus, mapWidth: number, mapHeight: number) {
    this.scene = scene;
    this.eventBus = eventBus;

    this.scene.input.on("pointermove", (pointer: Phaser.Input.Pointer) => {
      const tileX = Math.floor(pointer.x / TILE_SIZE);
      const tileY = Math.floor(pointer.y / TILE_SIZE);

      if (tileX < 0 || tileX >= mapWidth || tileY < 0 || tileY >= mapHeight) return;

      this.eventBus.emit("tileHovered", { x: tileX, y: tileY });
    });
  }
}
