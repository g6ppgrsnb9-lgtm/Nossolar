import { EventBus } from "../../core/EventBus";
import { GameEventId, EVENT_CONFIG } from "../../config/EventConfig";
import { StartEventEvent } from "../../../shared/types/EventTypes";

export type ActiveEvent = {
  id: GameEventId;
  remaining: number;
  multiplier: number;
  target?: "mine" | "all";
  label: string;
};

export class EventManager {
  private eventBus: EventBus;
  private activeEvent: ActiveEvent | null = null;

  // stored so we can clean up in destroy()
  private onStartEvent: (data: StartEventEvent) => void;
  private onGameTick: () => void;

  constructor(eventBus: EventBus) {
    this.eventBus = eventBus;

    this.onStartEvent = ({ eventId }: StartEventEvent) => {
      this.startEvent(eventId);
    };

    this.onGameTick = () => {
      this.tick();
    };

    eventBus.on("startEvent", this.onStartEvent);
    eventBus.on("gameTick", this.onGameTick);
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
  }
}
