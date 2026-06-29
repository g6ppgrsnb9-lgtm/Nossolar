import { EventBus } from "../../core/EventBus";
import { GameBridge } from "../../core/GameBridge";
import { MapData } from "../map/MapData";
import { TileUpdatedEvent } from "../../../shared/types/EventTypes";
import { BUILDING_CONFIG, getLevelProduction } from "../../config/BuildingConfig";

const GOLD_ON_PLACE: Partial<Record<string, number>> = {
  grass: +5,
};

export class ResourceManager {
  private eventBus: EventBus;
  private gameBridge: GameBridge;
  private mapData: MapData;

  constructor(eventBus: EventBus, gameBridge: GameBridge, mapData: MapData) {
    this.eventBus = eventBus;
    this.gameBridge = gameBridge;
    this.mapData = mapData;

    this.eventBus.on("tileUpdated", (data: TileUpdatedEvent) => {
      const buildConfig = BUILDING_CONFIG[data.type];
      if (buildConfig) {
        this.gameBridge.setGold(this.gameBridge.getGold() - buildConfig.baseCost);
        return;
      }
      const delta = GOLD_ON_PLACE[data.type];
      if (delta !== undefined) {
        this.gameBridge.setGold(this.gameBridge.getGold() + delta);
      }
    });

    this.eventBus.on("gameTick", () => {
      let totalProduction = 0;
      for (let y = 0; y < this.mapData.height; y++) {
        for (let x = 0; x < this.mapData.width; x++) {
          const tile = this.mapData.getTile(x, y);
          if (!tile) continue;
          const config = BUILDING_CONFIG[tile.type];
          if (config) totalProduction += getLevelProduction(config, tile.level);
        }
      }
      if (totalProduction === 0) return;
      this.gameBridge.setGold(this.gameBridge.getGold() + totalProduction);
    });
  }
}
