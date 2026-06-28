export type TileSelectedEvent = {
  x: number;
  y: number;
};

export type TileUpdatedEvent = {
  x: number;
  y: number;
  type: string;
};

export type GameEventMap = {
  tileSelected: TileSelectedEvent;
  tileUpdated: TileUpdatedEvent;
};

export type GameEventName = keyof GameEventMap;
