export type ShopItemId = "mineBoost" | "houseBoost" | "eventChance";

export interface ShopItemConfig {
  id: ShopItemId;
  name: string;
  description: string;
  cost: number;
  type: "upgrade" | "unlock" | "boost";
  effect: {
    target: "mine" | "house" | "event" | "all";
    multiplier?: number;
    unlockEvent?: string;
  };
}

export const SHOP_CONFIG: Record<ShopItemId, ShopItemConfig> = {
  mineBoost: {
    id: "mineBoost",
    name: "Boost de Mineração",
    description: "Aumenta produção de minas em ×1.5 permanentemente",
    cost: 1500,
    type: "upgrade",
    effect: { target: "mine", multiplier: 1.5 },
  },
  houseBoost: {
    id: "houseBoost",
    name: "Boost de Casas",
    description: "Aumenta produção de casas em ×1.5 permanentemente",
    cost: 1200,
    type: "upgrade",
    effect: { target: "house", multiplier: 1.5 },
  },
  eventChance: {
    id: "eventChance",
    name: "Eventos Mais Frequentes",
    description: "Eventos aleatórios aparecem com mais frequência",
    cost: 3000,
    type: "boost",
    effect: { target: "event", multiplier: 2 },
  },
};

export const SHOP_ITEM_IDS = Object.keys(SHOP_CONFIG) as ShopItemId[];
