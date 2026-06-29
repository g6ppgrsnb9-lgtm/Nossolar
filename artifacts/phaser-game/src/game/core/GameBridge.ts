import { EventBus } from "./EventBus";
import { TileSelectedEvent, BuildFailedEvent, GameSavedEvent, GameLoadedEvent, BuildingSoldEvent, SellFailedEvent, EventStartedEvent, EventTickEvent, EventEndedEvent, AddGoldEvent, MissionCompletedEvent, MissionStateChangedEvent, MissionStateEntry, ShopStateChangedEvent, ShopStateEntry, ShopItemPurchasedEvent, CharacterSnapshot, CharactersStateChangedEvent, CharacterDiedEvent, CharacterJob } from "../../shared/types/EventTypes";
import { GameMode } from "../../shared/types/GameMode";
import { TileType } from "../../shared/types/MapTypes";
import { GameEventId } from "../config/EventConfig";
import { SHOP_CONFIG, ShopItemId } from "../config/ShopConfig";

type TileCallback = (tile: { x: number; y: number }) => void;
type ModeCallback = (mode: GameMode) => void;
type GoldCallback = (gold: number) => void;
type BuildFailedCallback = (data: BuildFailedEvent) => void;
type GameSavedCallback = (data: GameSavedEvent) => void;
type GameLoadedCallback = (data: GameLoadedEvent) => void;
type BuildTypeCallback = (type: TileType) => void;
type BuildingSoldCallback = (data: BuildingSoldEvent) => void;
type SellFailedCallback = (data: SellFailedEvent) => void;
type EventStartedCallback = (data: EventStartedEvent) => void;
type EventTickCallback = (data: EventTickEvent) => void;
type EventEndedCallback = (data: EventEndedEvent) => void;
type MissionCompletedCallback = (data: MissionCompletedEvent) => void;
type MissionStateChangedCallback = (data: MissionStateChangedEvent) => void;
type ShopStateChangedCallback = (data: ShopStateChangedEvent) => void;
type ShopItemPurchasedCallback = (data: ShopItemPurchasedEvent) => void;
type CharactersChangedCallback = (data: CharactersStateChangedEvent) => void;
type CharacterDiedCallback = (data: CharacterDiedEvent) => void;

export class GameBridge {
  private eventBus: EventBus;

  private selectedTile: { x: number; y: number } | null = null;
  private tileListeners: TileCallback[] = [];

  private currentMode: GameMode = "build";
  private modeListeners: ModeCallback[] = [];

  private currentGold: number = 100;
  private goldListeners: GoldCallback[] = [];

  private buildFailedListeners: BuildFailedCallback[] = [];
  private gameSavedListeners: GameSavedCallback[] = [];
  private gameLoadedListeners: GameLoadedCallback[] = [];

  private currentBuildType: TileType = "house";
  private buildTypeListeners: BuildTypeCallback[] = [];

  private buildingSoldListeners: BuildingSoldCallback[] = [];
  private sellFailedListeners: SellFailedCallback[] = [];

  private eventStartedListeners: EventStartedCallback[] = [];
  private eventTickListeners: EventTickCallback[] = [];
  private eventEndedListeners: EventEndedCallback[] = [];

  private missionState: MissionStateEntry[] = [];
  private missionCompletedListeners: MissionCompletedCallback[] = [];
  private missionStateChangedListeners: MissionStateChangedCallback[] = [];

  private shopState: ShopStateEntry[] = [];
  private shopStateChangedListeners: ShopStateChangedCallback[] = [];
  private shopItemPurchasedListeners: ShopItemPurchasedCallback[] = [];

  private characters: CharacterSnapshot[] = [];
  private charactersChangedListeners: CharactersChangedCallback[] = [];
  private characterDiedListeners: CharacterDiedCallback[] = [];

  constructor(eventBus: EventBus) {
    this.eventBus = eventBus;

    eventBus.on("tileSelected", (data: TileSelectedEvent) => {
      this.selectedTile = { x: data.x, y: data.y };
      for (const cb of this.tileListeners) cb(this.selectedTile);
    });

    eventBus.on("buildFailed", (data: BuildFailedEvent) => {
      for (const cb of this.buildFailedListeners) cb(data);
    });

    eventBus.on("gameSaved", (data: GameSavedEvent) => {
      for (const cb of this.gameSavedListeners) cb(data);
    });

    eventBus.on("gameLoaded", (data: GameLoadedEvent) => {
      for (const cb of this.gameLoadedListeners) cb(data);
    });

    eventBus.on("buildingSold", (data: BuildingSoldEvent) => {
      for (const cb of this.buildingSoldListeners) cb(data);
    });

    eventBus.on("sellFailed", (data: SellFailedEvent) => {
      for (const cb of this.sellFailedListeners) cb(data);
    });

    eventBus.on("eventStarted", (data: EventStartedEvent) => {
      for (const cb of this.eventStartedListeners) cb(data);
    });

    eventBus.on("eventTick", (data: EventTickEvent) => {
      for (const cb of this.eventTickListeners) cb(data);
    });

    eventBus.on("eventEnded", (data: EventEndedEvent) => {
      for (const cb of this.eventEndedListeners) cb(data);
    });

    eventBus.on("addGold", (data: AddGoldEvent) => {
      this.setGold(this.currentGold + data.amount);
    });

    eventBus.on("missionCompleted", (data: MissionCompletedEvent) => {
      for (const cb of this.missionCompletedListeners) cb(data);
    });

    eventBus.on("missionStateChanged", (data: MissionStateChangedEvent) => {
      this.missionState = data;
      for (const cb of this.missionStateChangedListeners) cb(data);
    });

    eventBus.on("shopStateChanged", (data: ShopStateChangedEvent) => {
      this.shopState = data;
      for (const cb of this.shopStateChangedListeners) cb(data);
    });

    eventBus.on("shopItemPurchased", (data: ShopItemPurchasedEvent) => {
      for (const cb of this.shopItemPurchasedListeners) cb(data);
    });

    eventBus.on("charactersStateChanged", (data: CharactersStateChangedEvent) => {
      this.characters = data;
      for (const cb of this.charactersChangedListeners) cb(data);
    });

    eventBus.on("characterDied", (data: CharacterDiedEvent) => {
      for (const cb of this.characterDiedListeners) cb(data);
    });
  }

  getSelectedTile(): { x: number; y: number } | null { return this.selectedTile; }

  onSelectedTileChange(callback: TileCallback): () => void {
    this.tileListeners.push(callback);
    return () => { this.tileListeners = this.tileListeners.filter((cb) => cb !== callback); };
  }

  offSelectedTileChange(callback: TileCallback) {
    this.tileListeners = this.tileListeners.filter((cb) => cb !== callback);
  }

  getMode(): GameMode { return this.currentMode; }

  setMode(mode: GameMode) {
    this.currentMode = mode;
    for (const cb of this.modeListeners) cb(mode);
  }

  onModeChange(callback: ModeCallback): () => void {
    this.modeListeners.push(callback);
    return () => { this.modeListeners = this.modeListeners.filter((cb) => cb !== callback); };
  }

  getGold(): number { return this.currentGold; }

  setGold(gold: number) {
    this.currentGold = gold;
    for (const cb of this.goldListeners) cb(gold);
  }

  onGoldChange(callback: GoldCallback): () => void {
    this.goldListeners.push(callback);
    return () => { this.goldListeners = this.goldListeners.filter((cb) => cb !== callback); };
  }

  onBuildFailed(callback: BuildFailedCallback): () => void {
    this.buildFailedListeners.push(callback);
    return () => { this.buildFailedListeners = this.buildFailedListeners.filter((cb) => cb !== callback); };
  }

  onGameSaved(callback: GameSavedCallback): () => void {
    this.gameSavedListeners.push(callback);
    return () => { this.gameSavedListeners = this.gameSavedListeners.filter((cb) => cb !== callback); };
  }

  onGameLoaded(callback: GameLoadedCallback): () => void {
    this.gameLoadedListeners.push(callback);
    return () => { this.gameLoadedListeners = this.gameLoadedListeners.filter((cb) => cb !== callback); };
  }

  getBuildType(): TileType { return this.currentBuildType; }

  setBuildType(type: TileType) {
    this.currentBuildType = type;
    for (const cb of this.buildTypeListeners) cb(type);
  }

  onBuildTypeChanged(callback: BuildTypeCallback): () => void {
    this.buildTypeListeners.push(callback);
    return () => { this.buildTypeListeners = this.buildTypeListeners.filter((cb) => cb !== callback); };
  }

  requestUpgrade(x: number, y: number) {
    this.eventBus.emit("upgradeRequested", { x, y });
  }

  sellBuilding(x: number, y: number) {
    this.eventBus.emit("sellRequested", { x, y });
  }

  onBuildingSold(callback: BuildingSoldCallback): () => void {
    this.buildingSoldListeners.push(callback);
    return () => { this.buildingSoldListeners = this.buildingSoldListeners.filter((cb) => cb !== callback); };
  }

  onSellFailed(callback: SellFailedCallback): () => void {
    this.sellFailedListeners.push(callback);
    return () => { this.sellFailedListeners = this.sellFailedListeners.filter((cb) => cb !== callback); };
  }

  // ── Event system ────────────────────────────────────────────────
  startEvent(eventId: GameEventId) {
    this.eventBus.emit("startEvent", { eventId });
  }

  onEventStarted(callback: EventStartedCallback): () => void {
    this.eventStartedListeners.push(callback);
    return () => { this.eventStartedListeners = this.eventStartedListeners.filter((cb) => cb !== callback); };
  }

  onEventTick(callback: EventTickCallback): () => void {
    this.eventTickListeners.push(callback);
    return () => { this.eventTickListeners = this.eventTickListeners.filter((cb) => cb !== callback); };
  }

  onEventEnded(callback: EventEndedCallback): () => void {
    this.eventEndedListeners.push(callback);
    return () => { this.eventEndedListeners = this.eventEndedListeners.filter((cb) => cb !== callback); };
  }

  // ── Mission system ───────────────────────────────────────────────
  getMissionState(): MissionStateEntry[] { return this.missionState; }

  onMissionCompleted(callback: MissionCompletedCallback): () => void {
    this.missionCompletedListeners.push(callback);
    return () => { this.missionCompletedListeners = this.missionCompletedListeners.filter((cb) => cb !== callback); };
  }

  onMissionStateChanged(callback: MissionStateChangedCallback): () => void {
    this.missionStateChangedListeners.push(callback);
    return () => { this.missionStateChangedListeners = this.missionStateChangedListeners.filter((cb) => cb !== callback); };
  }

  // ── Shop system ─────────────────────────────────────────────────
  getShopState(): ShopStateEntry[] { return this.shopState; }

  buyShopItem(itemId: ShopItemId | string) {
    const id = itemId as ShopItemId;
    const item = SHOP_CONFIG[id];
    if (!item) return;
    // Guard against double-spend: check purchase state before touching gold
    const alreadyPurchased = this.shopState.some((s) => s.id === id && s.purchased);
    if (alreadyPurchased) return;
    if (this.currentGold < item.cost) return;
    // Atomic: deduct then emit — ShopManager's own Set prevents re-entry
    this.setGold(this.currentGold - item.cost);
    this.eventBus.emit("buyShopItem", { itemId: id });
  }

  onShopStateChanged(callback: ShopStateChangedCallback): () => void {
    this.shopStateChangedListeners.push(callback);
    return () => { this.shopStateChangedListeners = this.shopStateChangedListeners.filter((cb) => cb !== callback); };
  }

  onShopItemPurchased(callback: ShopItemPurchasedCallback): () => void {
    this.shopItemPurchasedListeners.push(callback);
    return () => { this.shopItemPurchasedListeners = this.shopItemPurchasedListeners.filter((cb) => cb !== callback); };
  }

  // ── Character system ────────────────────────────────────────────
  getCharacters(): CharacterSnapshot[] { return this.characters; }

  createCharacter(name: string) {
    this.eventBus.emit("createCharacter", { name });
  }

  feedCharacter(id: string, amount: number) {
    this.eventBus.emit("feedCharacter", { id, amount });
  }

  restCharacter(id: string, amount: number) {
    this.eventBus.emit("restCharacter", { id, amount });
  }

  assignJob(id: string, job: CharacterJob) {
    this.eventBus.emit("assignJob", { id, job });
  }

  onCharactersChanged(callback: CharactersChangedCallback): () => void {
    this.charactersChangedListeners.push(callback);
    return () => { this.charactersChangedListeners = this.charactersChangedListeners.filter((cb) => cb !== callback); };
  }

  onCharacterDied(callback: CharacterDiedCallback): () => void {
    this.characterDiedListeners.push(callback);
    return () => { this.characterDiedListeners = this.characterDiedListeners.filter((cb) => cb !== callback); };
  }
}
