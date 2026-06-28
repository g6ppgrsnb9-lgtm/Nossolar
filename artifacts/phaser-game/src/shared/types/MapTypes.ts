export type TileType = "empty" | "grass" | "water" | "stone" | "building";

export interface Tile {
  x: number;
  y: number;
  type: TileType;
}
