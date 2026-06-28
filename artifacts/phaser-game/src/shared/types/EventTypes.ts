export type TileSelectedEvent = {
  x: number;
  y: number;
};

export type GameEventMap = {
  tileSelected: TileSelectedEvent;
};

export type GameEventName = keyof GameEventMap;
