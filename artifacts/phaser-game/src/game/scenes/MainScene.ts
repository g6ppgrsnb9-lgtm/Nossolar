import Phaser from "phaser";
import { GridRenderer } from "../systems/map/GridRenderer";
import { MapData } from "../systems/map/MapData";

export class MainScene extends Phaser.Scene {
  private mapData!: MapData;

  constructor() {
    super({ key: "MainScene" });
  }

  create() {
    this.mapData = new MapData();

    const gridRenderer = new GridRenderer(this);
    gridRenderer.draw();
  }
}
