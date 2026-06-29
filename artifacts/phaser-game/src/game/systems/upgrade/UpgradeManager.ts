import { EventBus } from "../../core/EventBus";
import { GameBridge } from "../../core/GameBridge";
import { MapData } from "../map/MapData";
import { UpgradeRequestedEvent } from "../../../shared/types/EventTypes";
import { BUILDING_CONFIG, getUpgradeCost } from "../../config/BuildingConfig";

export class UpgradeManager {
  private eventBus: EventBus;
  private gameBridge: GameBridge;
  private mapData: MapData;

  constructor(eventBus: EventBus, gameBridge: GameBridge, mapData: MapData) {
    this.eventBus = eventBus;
    this.gameBridge = gameBridge;
    this.mapData = mapData;

    this.eventBus.on("upgradeRequested", (data: UpgradeRequestedEvent) => {
      this.handleUpgrade(data.x, data.y);
    });
  }

  private handleUpgrade(x: number, y: number) {
    const tile = this.mapData.getTile(x, y);
    if (!tile) return;

    const config = BUILDING_CONFIG[tile.type];
    if (!config) return;

    const currentLevel = tile.level;
    const cost = getUpgradeCost(config, currentLevel);
    const gold = this.gameBridge.getGold();

    if (gold < cost) {
      this.eventBus.emit("buildFailed", {
        reason: "NO_GOLD",
        cost,
        currentGold: gold,
      });
      return;
    }

    const newLevel = currentLevel + 1;
    this.mapData.setTileLevel(x, y, newLevel);
    this.gameBridge.setGold(gold - cost);

    this.eventBus.emit("tileUpdated", { x, y, type: tile.type, level: newLevel });
    this.eventBus.emit("buildingUpgraded", {});
  }
}
