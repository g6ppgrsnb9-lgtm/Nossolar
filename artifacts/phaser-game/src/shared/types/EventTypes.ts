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

export type GameEventMap = {
  tileSelected: TileSelectedEvent;
  tileUpdated: TileUpdatedEvent;
  buildFailed: BuildFailedEvent;
};

export type GameEventName = keyof GameEventMap;
