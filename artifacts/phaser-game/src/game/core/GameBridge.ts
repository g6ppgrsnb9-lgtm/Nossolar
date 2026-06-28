import { EventBus } from "./EventBus";
import { TileSelectedEvent } from "../../shared/types/EventTypes";

export class GameBridge {
  private selectedTile: { x: number; y: number } | null = null;

  constructor(eventBus: EventBus) {
    eventBus.on("tileSelected", (data: TileSelectedEvent) => {
      this.selectedTile = { x: data.x, y: data.y };
    });
  }

  getSelectedTile(): { x: number; y: number } | null {
    return this.selectedTile;
  }
}
