import { EventBus } from "../../core/EventBus";
import { GameEventId, EVENT_CONFIG, EVENT_IDS } from "../../config/EventConfig";
import { StartEventEvent, ShopEffectAppliedEvent } from "../../../shared/types/EventTypes";

export type ActiveEvent = {
  id: GameEventId;
  remaining: number;
  multiplier: number;
  target?: "mine" | "all";
  label: string;
};

/**
 * Base probability per tick that a random event auto-triggers (3%).
 * Multiplied by autoEventMultiplier when the shop boost is purchased.
 */
const BASE_AUTO_EVENT_CHANCE = 0.03;

export class EventManager {
  private eventBus: EventBus;
  private activeEvent: ActiveEvent | null = null;

  /** > 0 once the eventChance shop item is purchased. */
  private autoEventMultiplier = 0;

  // stored so we can clean up in destroy()
  private onStartEvent: (data: StartEventEvent) => void;
  private onGameTick: () => void;
  private onShopEffect: (data: ShopEffectAppliedEvent) => void;

  constructor(eventBus: EventBus) {
    this.eventBus = eventBus;

    this.onStartEvent = ({ eventId }: StartEventEvent) => {
      this.startEvent(eventId);
    };

    this.onGameTick = () => {
      this.tick();
    };

    this.onShopEffect = (data: ShopEffectAppliedEvent) => {
      if (data.target === "event") {
        // Enable auto-triggering and increase the rate
        const prev = this.autoEventMultiplier === 0 ? 1 : this.autoEventMultiplier;
        this.autoEventMultiplier = prev * data.multiplier;
      }
    };

    eventBus.on("startEvent", this.onStartEvent);
    eventBus.on("gameTick", this.onGameTick);
    eventBus.on("shopEffectApplied", this.onShopEffect);
  }

  startEvent(eventId: GameEventId) {
    const config = EVENT_CONFIG[eventId];
    if (!config) return;

    this.activeEvent = {
      id: eventId,
      remaining: config.duration,
      multiplier: config.multiplier,
      target: config.target,
      label: config.label,
    };

    this.eventBus.emit("eventStarted", { ...this.activeEvent });
  }

  private tick() {
    // Auto-trigger a random event when the shop boost is active and no event is running
    if (this.autoEventMultiplier > 0 && !this.activeEvent) {
      const chance = BASE_AUTO_EVENT_CHANCE * this.autoEventMultiplier;
      if (Math.random() < chance) {
        const randomId = EVENT_IDS[Math.floor(Math.random() * EVENT_IDS.length)];
        this.startEvent(randomId);
        return; // skip tick since we just started a fresh event
      }
    }

    if (!this.activeEvent) return;

    // Check first so the event ends AFTER ResourceManager processes
    // this tick (ResourceManager is registered after EventManager).
    if (this.activeEvent.remaining <= 0) {
      this.endEvent();
      return;
    }

    this.activeEvent.remaining -= 1;
    this.eventBus.emit("eventTick", { ...this.activeEvent });
  }

  getActiveEvent(): ActiveEvent | null {
    return this.activeEvent;
  }

  private endEvent() {
    if (!this.activeEvent) return;
    const ended = { id: this.activeEvent.id, label: this.activeEvent.label };
    this.activeEvent = null;
    this.eventBus.emit("eventEnded", ended);
  }

  destroy() {
    this.eventBus.off("startEvent", this.onStartEvent);
    this.eventBus.off("gameTick", this.onGameTick);
    this.eventBus.off("shopEffectApplied", this.onShopEffect);
  }
}
