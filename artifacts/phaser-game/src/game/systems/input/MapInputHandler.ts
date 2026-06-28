import Phaser from "phaser";
import { MapData } from "../map/MapData";
import { SelectionRenderer } from "../render/SelectionRenderer";

const TILE_SIZE = 32;

export class MapInputHandler {
  private scene: Phaser.Scene;
  private mapData: MapData;
  private selectionRenderer: SelectionRenderer;

  constructor(scene: Phaser.Scene, mapData: MapData, selectionRenderer: SelectionRenderer) {
    this.scene = scene;
    this.mapData = mapData;
    this.selectionRenderer = selectionRenderer;

    this.scene.input.on("pointerdown", this.handleClick, this);
  }

  private handleClick(pointer: Phaser.Input.Pointer) {
    const tileX = Math.floor(pointer.worldX / TILE_SIZE);
    const tileY = Math.floor(pointer.worldY / TILE_SIZE);

    const tile = this.mapData.getTile(tileX, tileY);
    if (!tile) return;

    console.log(`Clicked tile: (${tile.x}, ${tile.y}) - type: ${tile.type}`);
    this.selectionRenderer.draw(tileX, tileY);
  }
}
