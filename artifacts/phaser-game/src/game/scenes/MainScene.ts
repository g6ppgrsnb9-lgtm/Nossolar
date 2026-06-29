import Phaser from "phaser";
import { EventBus } from "../core/EventBus";
import { GameBridge } from "../core/GameBridge";
import { GridRenderer } from "../systems/map/GridRenderer";
import { MapData } from "../systems/map/MapData";
import { TileRenderer } from "../systems/map/TileRenderer";
import { SelectionManager } from "../systems/selection/SelectionManager";
import { SelectionRenderer } from "../systems/render/SelectionRenderer";
import { MapInputHandler } from "../systems/input/MapInputHandler";
import { BuildManager } from "../systems/build/BuildManager";
import { ResourceManager } from "../systems/resource/ResourceManager";
import { TimeSystem } from "../systems/time/TimeSystem";
import { setGameBridge, setMapData } from "../core/GameRegistry";

export class MainScene extends Phaser.Scene {
  private mapData!: MapData;
  private selectionRenderer!: SelectionRenderer;

  constructor() {
    super({ key: "MainScene" });
  }

  create() {
    const eventBus = new EventBus();
    const gameBridge = new GameBridge(eventBus);
    setGameBridge(gameBridge);

    this.mapData = new MapData();
    setMapData(this.mapData);

    const tileRenderer = new TileRenderer(this, this.mapData, eventBus);
    tileRenderer.draw();

    const gridRenderer = new GridRenderer(this);
    gridRenderer.draw();

    const selectionManager = new SelectionManager(eventBus);
    this.selectionRenderer = new SelectionRenderer(this, selectionManager);

    new MapInputHandler(this, this.mapData, selectionManager);
    new BuildManager(this.mapData, eventBus, gameBridge);
    new ResourceManager(eventBus, gameBridge, this.mapData);
    new TimeSystem(this, eventBus);
  }

  update() {
    this.selectionRenderer.update();
  }
}
