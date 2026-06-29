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
import { SaveSystem } from "../systems/save/SaveSystem";
import { HoverSystem } from "../systems/hover/HoverSystem";
import { PreviewManager } from "../systems/preview/PreviewManager";
import { HighlightManager } from "../systems/highlight/HighlightManager";
import { UpgradeManager } from "../systems/upgrade/UpgradeManager";
import { SellManager } from "../systems/building/SellManager";
import { EventManager } from "../systems/event/EventManager";
import { MissionManager } from "../systems/mission/MissionManager";
import { ShopManager } from "../systems/shop/ShopManager";
import { CharacterManager } from "../systems/character/CharacterManager";
import { setGameBridge, setMapData } from "../core/GameRegistry";

export class MainScene extends Phaser.Scene {
  private mapData!: MapData;
  private selectionRenderer!: SelectionRenderer;
  private eventBus!: EventBus;
  private previewManager!: PreviewManager;
  private highlightManager!: HighlightManager;
  private missionManager!: MissionManager;
  private shopManager!: ShopManager;
  private characterManager!: CharacterManager;

  constructor() {
    super({ key: "MainScene" });
  }

  create() {
    this.eventBus = new EventBus();
    const gameBridge = new GameBridge(this.eventBus);
    setGameBridge(gameBridge);

    this.mapData = new MapData();
    setMapData(this.mapData);

    const tileRenderer = new TileRenderer(this, this.mapData, this.eventBus);
    tileRenderer.draw();

    const gridRenderer = new GridRenderer(this);
    gridRenderer.draw();

    const selectionManager = new SelectionManager(this.eventBus);
    this.selectionRenderer = new SelectionRenderer(this, selectionManager);

    new MapInputHandler(this, this.mapData, selectionManager);
    new BuildManager(this.mapData, this.eventBus, gameBridge);
    const eventManager = new EventManager(this.eventBus);
    new ResourceManager(this.eventBus, gameBridge, this.mapData, eventManager);
    this.missionManager = new MissionManager(this.eventBus);
    this.shopManager = new ShopManager(this.eventBus);
    this.characterManager = new CharacterManager(this.eventBus);
    new TimeSystem(this, this.eventBus);
    new SaveSystem(this.eventBus, gameBridge, this.mapData);
    new UpgradeManager(this.eventBus, gameBridge, this.mapData);
    new SellManager(this.eventBus, gameBridge, this.mapData);

    new HoverSystem(this, this.eventBus, this.mapData.width, this.mapData.height);
    this.previewManager = new PreviewManager(this, this.eventBus, gameBridge);
    this.highlightManager = new HighlightManager(this, this.eventBus, gameBridge);

    this.input.keyboard!.on("keydown-S", () => {
      this.eventBus.emit("saveGame", { timestamp: Date.now() });
    });

    this.input.keyboard!.on("keydown-L", () => {
      this.eventBus.emit("loadGame", { timestamp: Date.now() });
    });
  }

  update() {
    this.selectionRenderer.update();
  }

  shutdown() {
    this.previewManager?.destroy();
    this.highlightManager?.destroy();
    this.missionManager?.destroy();
    this.shopManager?.destroy();
    this.characterManager?.destroy();
  }
}
