import { EventBus } from "../../core/EventBus";

export class SelectionManager {
  private selectedTile: { x: number; y: number } | null = null;
  private eventBus: EventBus;

  constructor(eventBus: EventBus) {
    this.eventBus = eventBus;
  }

  setSelectedTile(x: number, y: number) {
    this.selectedTile = { x, y };
    this.eventBus.emit("tileSelected", { x, y });
  }

  getSelectedTile(): { x: number; y: number } | null {
    return this.selectedTile;
  }
}
