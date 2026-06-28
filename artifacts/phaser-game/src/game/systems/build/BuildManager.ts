import { MapData } from "../map/MapData";
import { EventBus } from "../../core/EventBus";
import { TileSelectedEvent } from "../../../shared/types/EventTypes";

export class BuildManager {
  private mapData: MapData;
  private eventBus: EventBus;

  constructor(mapData: MapData, eventBus: EventBus) {
    this.mapData = mapData;
    this.eventBus = eventBus;

    this.eventBus.on("tileSelected", (data: TileSelectedEvent) => {
      const tile = this.mapData.getTile(data.x, data.y);
      if (!tile) return;

      if (tile.type === "grass") {
        this.mapData.setTileType(data.x, data.y, "building");
        this.eventBus.emit("tileUpdated", { x: data.x, y: data.y, type: "building" });
      }
    });
  }
}
