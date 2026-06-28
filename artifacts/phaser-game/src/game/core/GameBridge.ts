import { EventBus } from "./EventBus";
import { TileSelectedEvent } from "../../shared/types/EventTypes";
import { GameMode } from "../../shared/types/GameMode";

type TileCallback = (tile: { x: number; y: number }) => void;
type ModeCallback = (mode: GameMode) => void;

export class GameBridge {
  private selectedTile: { x: number; y: number } | null = null;
  private tileListeners: TileCallback[] = [];

  private currentMode: GameMode = "build";
  private modeListeners: ModeCallback[] = [];

  constructor(eventBus: EventBus) {
    eventBus.on("tileSelected", (data: TileSelectedEvent) => {
      this.selectedTile = { x: data.x, y: data.y };
      for (const cb of this.tileListeners) {
        cb(this.selectedTile);
      }
    });
  }

  getSelectedTile(): { x: number; y: number } | null {
    return this.selectedTile;
  }

  onSelectedTileChange(callback: TileCallback): () => void {
    this.tileListeners.push(callback);
    return () => this.offSelectedTileChange(callback);
  }

  offSelectedTileChange(callback: TileCallback) {
    this.tileListeners = this.tileListeners.filter((cb) => cb !== callback);
  }

  getMode(): GameMode {
    return this.currentMode;
  }

  setMode(mode: GameMode) {
    this.currentMode = mode;
    for (const cb of this.modeListeners) {
      cb(mode);
    }
  }

  onModeChange(callback: ModeCallback): () => void {
    this.modeListeners.push(callback);
    return () => {
      this.modeListeners = this.modeListeners.filter((cb) => cb !== callback);
    };
  }
}
