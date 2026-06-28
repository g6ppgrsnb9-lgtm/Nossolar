import Phaser from "phaser";
import { GridRenderer } from "../systems/map/GridRenderer";
import { MapData } from "../systems/map/MapData";
import { TileRenderer } from "../systems/map/TileRenderer";

export class MainScene extends Phaser.Scene {
  private mapData!: MapData;

  constructor() {
    super({ key: "MainScene" });
  }

  create() {
    this.mapData = new MapData();

    const tileRenderer = new TileRenderer(this, this.mapData);
    tileRenderer.draw();

    const gridRenderer = new GridRenderer(this);
    gridRenderer.draw();
  }
}
