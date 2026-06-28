import { EventBus } from "../../core/EventBus";
import { GameBridge } from "../../core/GameBridge";
import { TileUpdatedEvent } from "../../../shared/types/EventTypes";

const GOLD_COST: Partial<Record<string, number>> = {
  building: -10,
  grass: +5,
};

export class ResourceManager {
  private eventBus: EventBus;
  private gameBridge: GameBridge;

  constructor(eventBus: EventBus, gameBridge: GameBridge) {
    this.eventBus = eventBus;
    this.gameBridge = gameBridge;

    this.eventBus.on("tileUpdated", (data: TileUpdatedEvent) => {
      const delta = GOLD_COST[data.type];
      if (delta === undefined) return;

      const newGold = this.gameBridge.getGold() + delta;
      this.gameBridge.setGold(newGold);
    });
  }
}
