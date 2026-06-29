import { EventBus } from "../../core/EventBus";
import { GameBridge } from "../../core/GameBridge";
import { MapData } from "../map/MapData";
import { TileUpdatedEvent } from "../../../shared/types/EventTypes";
import { BUILDING_CONFIG, getLevelProduction } from "../../config/BuildingConfig";
import { EventManager } from "../event/EventManager";
import { TileType } from "../../../shared/types/MapTypes";

const GOLD_ON_PLACE: Partial<Record<string, number>> = {
  grass: +5,
};

export class ResourceManager {
  private eventBus: EventBus;
  private gameBridge: GameBridge;
  private mapData: MapData;
  private eventManager: EventManager;

  constructor(eventBus: EventBus, gameBridge: GameBridge, mapData: MapData, eventManager: EventManager) {
    this.eventBus = eventBus;
    this.gameBridge = gameBridge;
    this.mapData = mapData;
    this.eventManager = eventManager;

    this.eventBus.on("tileUpdated", (data: TileUpdatedEvent) => {
      const buildConfig = BUILDING_CONFIG[data.type as TileType];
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
      const activeEvent = this.eventManager.getActiveEvent();
      let totalProduction = 0;

      for (let y = 0; y < this.mapData.height; y++) {
        for (let x = 0; x < this.mapData.width; x++) {
          const tile = this.mapData.getTile(x, y);
          if (!tile) continue;
          const config = BUILDING_CONFIG[tile.type as TileType];
          if (!config) continue;

          let production = getLevelProduction(config, tile.level);

          if (activeEvent) {
            const appliesTo =
              activeEvent.target === "all" ||
              (activeEvent.target === "mine" && tile.type === "mine");
            if (appliesTo) {
              production = Math.floor(production * activeEvent.multiplier);
            }
          }

          totalProduction += production;

          // Emit tileMined for each mine that is active this tick
          if (tile.type === "mine") {
            this.eventBus.emit("tileMined", {});
          }
        }
      }

      if (totalProduction === 0) return;
      this.gameBridge.setGold(this.gameBridge.getGold() + totalProduction);
    });
  }
}
