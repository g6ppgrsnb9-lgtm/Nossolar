export type GameEventId = "doubleGold" | "boostMine";

export interface GameEventConfig {
  duration: number;       // in ticks (each tick = 1 second)
  multiplier: number;
  target?: "mine" | "all";
  label: string;
}

export const EVENT_CONFIG: Record<GameEventId, GameEventConfig> = {
  doubleGold: {
    duration: 10,
    multiplier: 2,
    target: "all",
    label: "Ouro Duplo",
  },
  boostMine: {
    duration: 15,
    multiplier: 2,
    target: "mine",
    label: "Boost da Mina",
  },
};

export const EVENT_IDS = Object.keys(EVENT_CONFIG) as GameEventId[];
