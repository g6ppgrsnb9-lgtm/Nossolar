import { EventBus } from "../../core/EventBus";
import { GameBridge } from "../../core/GameBridge";
import { MapData } from "../map/MapData";
import { SellRequestedEvent } from "../../../shared/types/EventTypes";
import { BUILDING_CONFIG, getUpgradeCost } from "../../config/BuildingConfig";

function calcTotalInvested(cost: number, costMultiplier: number, level: number): number {
  let total = cost;
  for (let l = 1; l < level; l++) {
    total += Math.floor(cost * Math.pow(costMultiplier, l));
  }
  return total;
}

export class SellManager {
  private eventBus: EventBus;
  private gameBridge: GameBridge;
  private mapData: MapData;

  constructor(eventBus: EventBus, gameBridge: GameBridge, mapData: MapData) {
    this.eventBus = eventBus;
    this.gameBridge = gameBridge;
    this.mapData = mapData;

    this.eventBus.on("sellRequested", (data: SellRequestedEvent) => {
      this.handleSell(data.x, data.y);
    });
  }

  private handleSell(x: number, y: number) {
    const tile = this.mapData.getTile(x, y);
    if (!tile) return;

    const config = BUILDING_CONFIG[tile.type];
    if (!config) {
      this.eventBus.emit("sellFailed", { x, y, reason: "NOT_A_BUILDING" });
      return;
    }

    const totalInvested = calcTotalInvested(config.cost, config.costMultiplier, tile.level);
    const sellValue = Math.floor(totalInvested * 0.5);

    this.mapData.setTileType(x, y, "grass");
    this.gameBridge.setGold(this.gameBridge.getGold() + sellValue);

    this.eventBus.emit("buildingSold", { x, y, gold: sellValue });
  }
}
