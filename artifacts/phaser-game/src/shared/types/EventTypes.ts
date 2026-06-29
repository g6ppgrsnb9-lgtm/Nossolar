import type { GameEventId } from "../../game/config/EventConfig";
import type { ShopItemId } from "../../game/config/ShopConfig";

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

export type StartEventEvent = { eventId: GameEventId };
export type EventStartedEvent = {
  id: GameEventId;
  remaining: number;
  multiplier: number;
  target?: "mine" | "all";
  label: string;
};
export type EventTickEvent = {
  id: GameEventId;
  remaining: number;
  multiplier: number;
  target?: "mine" | "all";
  label: string;
};
export type EventEndedEvent = { id: GameEventId; label: string };

// ── Mission events ───────────────────────────────────────────────
export type BuildingPlacedEvent = Record<string, never>;
export type BuildingUpgradedEvent = Record<string, never>;
export type TileMinedEvent = Record<string, never>;
export type AddGoldEvent = { amount: number };
export type MissionCompletedEvent = { id: string; title: string; reward: number };
export type MissionStateEntry = {
  id: string;
  title: string;
  description: string;
  progress: number;
  target: number;
  rewardGold: number;
  completed: boolean;
};
export type MissionStateChangedEvent = MissionStateEntry[];

// ── Character events ─────────────────────────────────────────────
export type CharacterJob = "worker" | "miner" | "builder" | null;
export type CharacterSnapshot = {
  id: string;
  name: string;
  age: number;
  needs: { hunger: number; energy: number; happiness: number };
  job: CharacterJob;
  isAlive: boolean;
};
export type CreateCharacterEvent = { name: string };
export type FeedCharacterEvent = { id: string; amount: number };
export type RestCharacterEvent = { id: string; amount: number };
export type AssignJobEvent = { id: string; job: CharacterJob };
export type CharacterCreatedEvent = CharacterSnapshot;
export type CharacterUpdatedEvent = CharacterSnapshot;
export type CharacterDiedEvent = CharacterSnapshot;
export type CharactersStateChangedEvent = CharacterSnapshot[];

// ── Shop events ──────────────────────────────────────────────────
export type BuyShopItemEvent = { itemId: ShopItemId };
export type ShopItemPurchasedEvent = { itemId: ShopItemId; name: string };
export type ShopEffectAppliedEvent = {
  target: "mine" | "house" | "event" | "all";
  multiplier: number;
  unlockEvent?: string;
};
export type ShopStateEntry = {
  id: ShopItemId;
  name: string;
  description: string;
  cost: number;
  type: string;
  effectTarget: string;
  effectMultiplier: number;
  purchased: boolean;
};
export type ShopStateChangedEvent = ShopStateEntry[];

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
  startEvent: StartEventEvent;
  eventStarted: EventStartedEvent;
  eventTick: EventTickEvent;
  eventEnded: EventEndedEvent;
  // Mission events
  buildingPlaced: BuildingPlacedEvent;
  buildingUpgraded: BuildingUpgradedEvent;
  tileMined: TileMinedEvent;
  addGold: AddGoldEvent;
  missionCompleted: MissionCompletedEvent;
  missionStateChanged: MissionStateChangedEvent;
  // Character events
  createCharacter: CreateCharacterEvent;
  feedCharacter: FeedCharacterEvent;
  restCharacter: RestCharacterEvent;
  assignJob: AssignJobEvent;
  characterCreated: CharacterCreatedEvent;
  characterUpdated: CharacterUpdatedEvent;
  characterDied: CharacterDiedEvent;
  charactersStateChanged: CharactersStateChangedEvent;
  // Shop events
  buyShopItem: BuyShopItemEvent;
  shopItemPurchased: ShopItemPurchasedEvent;
  shopEffectApplied: ShopEffectAppliedEvent;
  shopStateChanged: ShopStateChangedEvent;
};

export type GameEventName = keyof GameEventMap;
