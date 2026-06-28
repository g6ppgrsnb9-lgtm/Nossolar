import Phaser from "phaser";
import { EventBus } from "../core/EventBus";
import { GameBridge } from "../core/GameBridge";
import { GridRenderer } from "../systems/map/GridRenderer";
import { MapData } from "../systems/map/MapData";
import { TileRenderer } from "../systems/map/TileRenderer";
import { SelectionManager } from "../systems/selection/SelectionManager";
import { SelectionRenderer } from "../systems/render/SelectionRenderer";
import { MapInputHandler } from "../systems/input/MapInputHandler";

export class MainScene extends Phaser.Scene {
  private mapData!: MapData;
  private selectionRenderer!: SelectionRenderer;

  constructor() {
    super({ key: "MainScene" });
  }

  create() {
    const eventBus = new EventBus();
    new GameBridge(eventBus);

    this.mapData = new MapData();

    const tileRenderer = new TileRenderer(this, this.mapData);
    tileRenderer.draw();

    const gridRenderer = new GridRenderer(this);
    gridRenderer.draw();

    const selectionManager = new SelectionManager(eventBus);
    this.selectionRenderer = new SelectionRenderer(this, selectionManager);

    new MapInputHandler(this, this.mapData, selectionManager);
  }

  update() {
    this.selectionRenderer.update();
  }
}
