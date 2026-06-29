import { TileType } from "../../shared/types/MapTypes";

export type BuildingConfigEntry = {
  cost: number;
  production: number;
};

export const BUILDING_CONFIG: Partial<Record<TileType, BuildingConfigEntry>> = {
  house: { cost: 10, production: 1 },
  mine:  { cost: 20, production: 3 },
};

export const BUILDING_TYPES = Object.keys(BUILDING_CONFIG) as TileType[];

export function isBuildingType(type: TileType): boolean {
  return type in BUILDING_CONFIG || type === "building";
}
