export type MissionId = "mine100" | "build5" | "upgrade3";

export interface MissionConfigEntry {
  id: MissionId;
  title: string;
  description: string;
  target: number;
  rewardGold: number;
  type: "mine" | "build" | "upgrade";
}

export const MISSION_CONFIG: Record<MissionId, MissionConfigEntry> = {
  mine100: {
    id: "mine100",
    title: "Minerador Iniciante",
    description: "Minere 100 vezes",
    target: 100,
    rewardGold: 500,
    type: "mine",
  },
  build5: {
    id: "build5",
    title: "Construtor",
    description: "Construa 5 estruturas",
    target: 5,
    rewardGold: 800,
    type: "build",
  },
  upgrade3: {
    id: "upgrade3",
    title: "Evolução",
    description: "Faça 3 upgrades",
    target: 3,
    rewardGold: 1200,
    type: "upgrade",
  },
};

export const MISSION_IDS = Object.keys(MISSION_CONFIG) as MissionId[];
