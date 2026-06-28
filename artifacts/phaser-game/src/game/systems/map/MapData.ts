import { Tile, TileType } from "../../../shared/types/MapTypes";

export class MapData {
  private grid: Tile[][];
  readonly width = 25;
  readonly height = 18;

  constructor() {
    this.grid = [];
    for (let y = 0; y < this.height; y++) {
      this.grid[y] = [];
      for (let x = 0; x < this.width; x++) {
        this.grid[y][x] = { x, y, type: "empty" as TileType };
      }
    }
  }

  getTile(x: number, y: number): Tile | null {
    if (x < 0 || x >= this.width || y < 0 || y >= this.height) {
      return null;
    }
    return this.grid[y][x];
  }
}
