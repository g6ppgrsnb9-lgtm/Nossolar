import { EventBus } from "../../core/EventBus";
import { GameBridge } from "../../core/GameBridge";
import { MapData } from "../map/MapData";
import { TileUpdatedEvent } from "../../../shared/types/EventTypes";

const GOLD_COST: Partial<Record<string, number>> = {
  building: -10,
  grass: +5,
};

const GOLD_PER_BUILDING = 1;

export class ResourceManager {
  private eventBus: EventBus;
  private gameBridge: GameBridge;
  private mapData: MapData;

  constructor(eventBus: EventBus, gameBridge: GameBridge, mapData: MapData) {
    this.eventBus = eventBus;
    this.gameBridge = gameBridge;
    this.mapData = mapData;

    this.eventBus.on("tileUpdated", (data: TileUpdatedEvent) => {
      const delta = GOLD_COST[data.type];
      if (delta === undefined) return;
      this.gameBridge.setGold(this.gameBridge.getGold() + delta);
    });

    this.eventBus.on("gameTick", () => {
      let buildingCount = 0;
      for (let y = 0; y < this.mapData.height; y++) {
        for (let x = 0; x < this.mapData.width; x++) {
          const tile = this.mapData.getTile(x, y);
          if (tile?.type === "building") buildingCount++;
        }
      }
      if (buildingCount === 0) return;
      this.gameBridge.setGold(this.gameBridge.getGold() + buildingCount * GOLD_PER_BUILDING);
    });
  }
}
