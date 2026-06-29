export type TileSelectedEvent = {
  x: number;
  y: number;
};

export type TileUpdatedEvent = {
  x: number;
  y: number;
  type: string;
  level?: number;
};

export type BuildFailedEvent = {
  reason: "NO_GOLD";
  cost: number;
  currentGold: number;
};

export type GameTickEvent = {
  delta: number;
  time: number;
};

export type TileHoveredEvent = { x: number; y: number };
export type SaveGameEvent = { timestamp: number };
export type LoadGameEvent = { timestamp: number };
export type GameSavedEvent = { timestamp: number };
export type GameLoadedEvent = { timestamp: number };
export type UpgradeRequestedEvent = { x: number; y: number };
export type SellRequestedEvent = { x: number; y: number };
export type BuildingSoldEvent = { x: number; y: number; gold: number };
export type SellFailedEvent = { x: number; y: number; reason: string };

export type GameEventMap = {
  tileSelected: TileSelectedEvent;
  tileUpdated: TileUpdatedEvent;
  buildFailed: BuildFailedEvent;
  gameTick: GameTickEvent;
  tileHovered: TileHoveredEvent;
  saveGame: SaveGameEvent;
  loadGame: LoadGameEvent;
  gameSaved: GameSavedEvent;
  gameLoaded: GameLoadedEvent;
  upgradeRequested: UpgradeRequestedEvent;
  sellRequested: SellRequestedEvent;
  buildingSold: BuildingSoldEvent;
  sellFailed: SellFailedEvent;
};

export type GameEventName = keyof GameEventMap;
