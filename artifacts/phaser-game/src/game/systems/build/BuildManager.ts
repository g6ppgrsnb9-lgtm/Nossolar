import { MapData } from "../map/MapData";
import { EventBus } from "../../core/EventBus";
import { GameBridge } from "../../core/GameBridge";
import { TileSelectedEvent } from "../../../shared/types/EventTypes";
import { TileType } from "../../../shared/types/MapTypes";
import { BUILDING_CONFIG } from "../../config/BuildingConfig";

type ModeAction = {
  requiredType?: TileType;
  requiredTypes?: TileType[];
  resultType: TileType | "dynamic";
};

const MODE_ACTIONS: Partial<Record<string, ModeAction>> = {
  build:   { requiredType: "grass",                                  resultType: "dynamic" },
  demolish:{ requiredTypes: ["house", "mine", "building"],           resultType: "grass"   },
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

      const matchesRequired = action.requiredTypes
        ? action.requiredTypes.includes(tile.type)
        : tile.type === action.requiredType;
      if (!matchesRequired) return;

      const resultType: TileType =
        action.resultType === "dynamic"
          ? this.gameBridge.getBuildType()
          : action.resultType;

      const buildConfig = BUILDING_CONFIG[resultType];
      const cost = buildConfig?.baseCost ?? 0;

      if (cost > 0) {
        const gold = this.gameBridge.getGold();
        if (gold < cost) {
          this.eventBus.emit("buildFailed", {
            reason: "NO_GOLD",
            cost,
            currentGold: gold,
          });
          return;
        }
      }

      this.mapData.setTileType(data.x, data.y, resultType);
      this.eventBus.emit("tileUpdated", { x: data.x, y: data.y, type: resultType });

      // Only count placing a real building (not demolish/grass)
      if (BUILDING_CONFIG[resultType]) {
        this.eventBus.emit("buildingPlaced", {});
      }
    });
  }
}
