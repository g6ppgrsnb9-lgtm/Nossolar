export type TileType = "empty" | "grass" | "water" | "stone";

export interface Tile {
  x: number;
  y: number;
  type: TileType;
}
