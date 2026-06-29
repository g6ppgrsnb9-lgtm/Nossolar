import { TileType } from "../../shared/types/MapTypes";

export type BuildingConfigEntry = {
  cost: number;
  production: number;
  costMultiplier: number;
  productionMultiplier: number;
};

export const BUILDING_CONFIG: Partial<Record<TileType, BuildingConfigEntry>> = {
  house: { cost: 10, production: 1, costMultiplier: 1.5, productionMultiplier: 1.5 },
  mine:  { cost: 20, production: 3, costMultiplier: 1.6, productionMultiplier: 1.7 },
};

export const BUILDING_TYPES = Object.keys(BUILDING_CONFIG) as TileType[];

export function isBuildingType(type: TileType): boolean {
  return type in BUILDING_CONFIG || type === "building";
}

export function getUpgradeCost(config: BuildingConfigEntry, currentLevel: number): number {
  return Math.floor(config.cost * Math.pow(config.costMultiplier, currentLevel));
}

export function getLevelProduction(config: BuildingConfigEntry, level: number): number {
  return config.production * Math.pow(config.productionMultiplier, level - 1);
}
