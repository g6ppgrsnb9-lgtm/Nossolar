import Phaser from "phaser";
import { GridRenderer } from "../systems/map/GridRenderer";
import { MapData } from "../systems/map/MapData";
import { TileRenderer } from "../systems/map/TileRenderer";
import { SelectionRenderer } from "../systems/render/SelectionRenderer";
import { MapInputHandler } from "../systems/input/MapInputHandler";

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

    const selectionRenderer = new SelectionRenderer(this);

    new MapInputHandler(this, this.mapData, selectionRenderer);
  }
}
