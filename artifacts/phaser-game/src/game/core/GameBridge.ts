import { EventBus } from "./EventBus";
import { TileSelectedEvent } from "../../shared/types/EventTypes";

type TileCallback = (tile: { x: number; y: number }) => void;

export class GameBridge {
  private selectedTile: { x: number; y: number } | null = null;
  private listeners: TileCallback[] = [];

  constructor(eventBus: EventBus) {
    eventBus.on("tileSelected", (data: TileSelectedEvent) => {
      this.selectedTile = { x: data.x, y: data.y };
      for (const cb of this.listeners) {
        cb(this.selectedTile);
      }
    });
  }

  getSelectedTile(): { x: number; y: number } | null {
    return this.selectedTile;
  }

  onSelectedTileChange(callback: TileCallback): () => void {
    this.listeners.push(callback);
    return () => this.offSelectedTileChange(callback);
  }

  offSelectedTileChange(callback: TileCallback) {
    this.listeners = this.listeners.filter((cb) => cb !== callback);
  }
}
