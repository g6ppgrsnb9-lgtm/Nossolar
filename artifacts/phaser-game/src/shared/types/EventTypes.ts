export type TileSelectedEvent = {
  x: number;
  y: number;
};

export type TileUpdatedEvent = {
  x: number;
  y: number;
  type: string;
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

export type GameEventMap = {
  tileSelected: TileSelectedEvent;
  tileUpdated: TileUpdatedEvent;
  buildFailed: BuildFailedEvent;
  gameTick: GameTickEvent;
};

export type GameEventName = keyof GameEventMap;
