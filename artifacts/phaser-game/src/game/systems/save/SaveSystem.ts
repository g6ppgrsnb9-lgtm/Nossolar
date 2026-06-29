import { EventBus } from "../../core/EventBus";
import { GameBridge } from "../../core/GameBridge";
import { MapData } from "../map/MapData";
import { TileType } from "../../../shared/types/MapTypes";

const SAVE_KEY = "game_save";

type SaveData = {
  gold: number;
  tiles: TileType[][];
  timestamp: number;
};

export class SaveSystem {
  private eventBus: EventBus;
  private gameBridge: GameBridge;
  private mapData: MapData;

  constructor(eventBus: EventBus, gameBridge: GameBridge, mapData: MapData) {
    this.eventBus = eventBus;
    this.gameBridge = gameBridge;
    this.mapData = mapData;

    this.eventBus.on("saveGame", () => this.save());
    this.eventBus.on("loadGame", () => this.load());
  }

  private save() {
    const data: SaveData = {
      gold: this.gameBridge.getGold(),
      tiles: this.mapData.getGrid(),
      timestamp: Date.now(),
    };
    try {
      localStorage.setItem(SAVE_KEY, JSON.stringify(data));
      console.log("Game saved.");
      this.eventBus.emit("gameSaved", { timestamp: data.timestamp });
    } catch (e) {
      console.error("Save failed:", e);
    }
  }

  private load() {
    try {
      const raw = localStorage.getItem(SAVE_KEY);
      if (!raw) {
        console.warn("No save found.");
        return;
      }

      const data: SaveData = JSON.parse(raw);

      this.gameBridge.setGold(data.gold);

      for (let y = 0; y < data.tiles.length; y++) {
        for (let x = 0; x < data.tiles[y].length; x++) {
          const type = data.tiles[y][x];
          this.mapData.setTileType(x, y, type);
          this.eventBus.emit("tileUpdated", { x, y, type });
        }
      }

      console.log("Game loaded.");
      this.eventBus.emit("gameLoaded", { timestamp: Date.now() });
    } catch (e) {
      console.error("Load failed:", e);
    }
  }
}
