import { TileType } from "../../shared/types/MapTypes";

export type BuildingConfigEntry = {
  baseCost: number;
  baseProduction: number;
  costMultiplier: number;
  productionMultiplier: number;
};

export const BUILDING_CONFIG: Partial<Record<TileType, BuildingConfigEntry>> = {
  house: { baseCost: 10, baseProduction: 1,  costMultiplier: 1.5, productionMultiplier: 1.2  },
  mine:  { baseCost: 20, baseProduction: 3,  costMultiplier: 1.6, productionMultiplier: 1.25 },
};

export const BUILDING_TYPES = Object.keys(BUILDING_CONFIG) as TileType[];

export function isBuildingType(type: TileType): boolean {
  return type in BUILDING_CONFIG || type === "building";
}

export function getUpgradeCost(config: BuildingConfigEntry, currentLevel: number): number {
  return Math.floor(config.baseCost * Math.pow(config.costMultiplier, currentLevel));
}

export function getLevelProduction(config: BuildingConfigEntry, level: number): number {
  return Math.floor(config.baseProduction * Math.pow(config.productionMultiplier, level));
}

export function getSellValue(config: BuildingConfigEntry, level: number): number {
  let total = config.baseCost;
  for (let l = 1; l < level; l++) {
    total += getUpgradeCost(config, l);
  }
  return Math.floor(total * 0.5);
}
