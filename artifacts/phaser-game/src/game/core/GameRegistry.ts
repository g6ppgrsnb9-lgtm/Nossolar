import { GameBridge } from "./GameBridge";
import { MapData } from "../systems/map/MapData";

let gameBridge: GameBridge | null = null;
let mapData: MapData | null = null;

export function setGameBridge(bridge: GameBridge) {
  gameBridge = bridge;
}

export function getGameBridge(): GameBridge | null {
  return gameBridge;
}

export function setMapData(data: MapData) {
  mapData = data;
}

export function getMapData(): MapData | null {
  return mapData;
}
