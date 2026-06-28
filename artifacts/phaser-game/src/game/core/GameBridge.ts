import { EventBus } from "./EventBus";
import { TileSelectedEvent, BuildFailedEvent } from "../../shared/types/EventTypes";
import { GameMode } from "../../shared/types/GameMode";

type TileCallback = (tile: { x: number; y: number }) => void;
type ModeCallback = (mode: GameMode) => void;
type GoldCallback = (gold: number) => void;
type BuildFailedCallback = (data: BuildFailedEvent) => void;

export class GameBridge {
  private selectedTile: { x: number; y: number } | null = null;
  private tileListeners: TileCallback[] = [];

  private currentMode: GameMode = "build";
  private modeListeners: ModeCallback[] = [];

  private currentGold: number = 100;
  private goldListeners: GoldCallback[] = [];

  private buildFailedListeners: BuildFailedCallback[] = [];

  constructor(eventBus: EventBus) {
    eventBus.on("tileSelected", (data: TileSelectedEvent) => {
      this.selectedTile = { x: data.x, y: data.y };
      for (const cb of this.tileListeners) cb(this.selectedTile);
    });

    eventBus.on("buildFailed", (data: BuildFailedEvent) => {
      for (const cb of this.buildFailedListeners) cb(data);
    });
  }

  getSelectedTile(): { x: number; y: number } | null {
    return this.selectedTile;
  }

  onSelectedTileChange(callback: TileCallback): () => void {
    this.tileListeners.push(callback);
    return () => { this.tileListeners = this.tileListeners.filter((cb) => cb !== callback); };
  }

  offSelectedTileChange(callback: TileCallback) {
    this.tileListeners = this.tileListeners.filter((cb) => cb !== callback);
  }

  getMode(): GameMode { return this.currentMode; }

  setMode(mode: GameMode) {
    this.currentMode = mode;
    for (const cb of this.modeListeners) cb(mode);
  }

  onModeChange(callback: ModeCallback): () => void {
    this.modeListeners.push(callback);
    return () => { this.modeListeners = this.modeListeners.filter((cb) => cb !== callback); };
  }

  getGold(): number { return this.currentGold; }

  setGold(gold: number) {
    this.currentGold = gold;
    for (const cb of this.goldListeners) cb(gold);
  }

  onGoldChange(callback: GoldCallback): () => void {
    this.goldListeners.push(callback);
    return () => { this.goldListeners = this.goldListeners.filter((cb) => cb !== callback); };
  }

  onBuildFailed(callback: BuildFailedCallback): () => void {
    this.buildFailedListeners.push(callback);
    return () => { this.buildFailedListeners = this.buildFailedListeners.filter((cb) => cb !== callback); };
  }
}
