import { Tile, TileType } from "../../../shared/types/MapTypes";
import { isBuildingType } from "../../config/BuildingConfig";

function getTileTypeForRow(y: number): TileType {
  if (y < 6) return "grass";
  if (y < 12) return "water";
  return "stone";
}

export class MapData {
  private grid: Tile[][];
  readonly width = 25;
  readonly height = 18;

  constructor() {
    this.grid = [];
    for (let y = 0; y < this.height; y++) {
      this.grid[y] = [];
      for (let x = 0; x < this.width; x++) {
        this.grid[y][x] = { x, y, type: getTileTypeForRow(y), level: 0 };
      }
    }
  }

  getTile(x: number, y: number): Tile | null {
    if (x < 0 || x >= this.width || y < 0 || y >= this.height) return null;
    return this.grid[y][x];
  }

  setTileType(x: number, y: number, type: TileType) {
    if (x < 0 || x >= this.width || y < 0 || y >= this.height) return;
    this.grid[y][x].type = type;
    this.grid[y][x].level = isBuildingType(type) ? 1 : 0;
  }

  setTileLevel(x: number, y: number, level: number) {
    if (x < 0 || x >= this.width || y < 0 || y >= this.height) return;
    this.grid[y][x].level = level;
  }

  getGrid(): { type: TileType; level: number }[][] {
    return this.grid.map((row) => row.map((tile) => ({ type: tile.type, level: tile.level })));
  }
}
