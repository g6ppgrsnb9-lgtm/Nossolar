export type TileType = "empty" | "grass" | "water" | "stone" | "building" | "house" | "mine";

export interface Tile {
  x: number;
  y: number;
  type: TileType;
  level: number;
}
