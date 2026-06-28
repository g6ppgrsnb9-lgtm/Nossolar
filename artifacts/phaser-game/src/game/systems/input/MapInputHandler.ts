import Phaser from "phaser";
import { MapData } from "../map/MapData";
import { SelectionManager } from "../selection/SelectionManager";

const TILE_SIZE = 32;

export class MapInputHandler {
  private scene: Phaser.Scene;
  private mapData: MapData;
  private selectionManager: SelectionManager;

  constructor(scene: Phaser.Scene, mapData: MapData, selectionManager: SelectionManager) {
    this.scene = scene;
    this.mapData = mapData;
    this.selectionManager = selectionManager;

    this.scene.input.on("pointerdown", this.handleClick, this);
  }

  private handleClick(pointer: Phaser.Input.Pointer) {
    const tileX = Math.floor(pointer.worldX / TILE_SIZE);
    const tileY = Math.floor(pointer.worldY / TILE_SIZE);

    const tile = this.mapData.getTile(tileX, tileY);
    if (!tile) return;

    console.log(`Clicked tile: (${tile.x}, ${tile.y}) - type: ${tile.type}`);
    this.selectionManager.setSelectedTile(tileX, tileY);
  }
}
