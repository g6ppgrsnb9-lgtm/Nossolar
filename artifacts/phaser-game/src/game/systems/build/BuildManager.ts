import { MapData } from "../map/MapData";
import { EventBus } from "../../core/EventBus";
import { GameBridge } from "../../core/GameBridge";
import { TileSelectedEvent } from "../../../shared/types/EventTypes";
import { TileType } from "../../../shared/types/MapTypes";
import { BUILDING_CONFIG, isBuildingType } from "../../config/BuildingConfig";

type ModeAction = {
  requiredTypes?: TileType[];
  requiredType?: TileType;
  resultType: TileType;
};

const DEFAULT_BUILD_TYPE: TileType = "house";

const MODE_ACTIONS: Partial<Record<string, ModeAction>> = {
  build:   { requiredType: "grass", resultType: DEFAULT_BUILD_TYPE },
  demolish:{ requiredTypes: ["house", "mine", "building"], resultType: "grass" },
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

      const buildConfig = BUILDING_CONFIG[action.resultType];
      const cost = buildConfig?.cost ?? 0;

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

      this.mapData.setTileType(data.x, data.y, action.resultType);
      this.eventBus.emit("tileUpdated", { x: data.x, y: data.y, type: action.resultType });
    });
  }
}
