import { MapData } from "../map/MapData";
import { EventBus } from "../../core/EventBus";
import { GameBridge } from "../../core/GameBridge";
import { TileSelectedEvent } from "../../../shared/types/EventTypes";
import { TileType } from "../../../shared/types/MapTypes";

type ModeAction = {
  requiredType: TileType;
  resultType: TileType;
  cost: number;
};

const MODE_ACTIONS: Partial<Record<string, ModeAction>> = {
  build:   { requiredType: "grass",    resultType: "building", cost: 10 },
  demolish:{ requiredType: "building", resultType: "grass",    cost: 0  },
};

export class BuildManager {
  private mapData: MapData;
  private eventBus: EventBus;
  private gameBridge: GameBridge;

  constructor(mapData: MapData, eventBus: EventBus, gameBridge: GameBridge) {
    this.mapData = mapData;
    this.eventBus = eventBus;
    this.gameBridge = gameBridge;

    this.eventBus.on("tileSelected", (data: TileSelectedEvent) => {
      const mode = this.gameBridge.getMode();
      const action = MODE_ACTIONS[mode];
      if (!action) return;

      const tile = this.mapData.getTile(data.x, data.y);
      if (!tile) return;
      if (tile.type !== action.requiredType) return;

      if (action.cost > 0) {
        const gold = this.gameBridge.getGold();
        if (gold < action.cost) {
          this.eventBus.emit("buildFailed", {
            reason: "NO_GOLD",
            cost: action.cost,
            currentGold: gold,
          });
          return;
        }
      }

      this.mapData.setTileType(data.x, data.y, action.resultType);
      this.eventBus.emit("tileUpdated", { x: data.x, y: data.y, type: action.resultType });
    });
  }
}
