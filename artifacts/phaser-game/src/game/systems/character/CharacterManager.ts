import { EventBus } from "../../core/EventBus";
import {
  CreateCharacterEvent,
  FeedCharacterEvent,
  RestCharacterEvent,
  AssignJobEvent,
  CharacterSnapshot,
  CharacterJob,
} from "../../../shared/types/EventTypes";

const HUNGER_DECAY = 0.5;
const ENERGY_DECAY = 0.3;
const HAPPINESS_DECAY = 0.2;

function makeSnapshot(char: CharacterData): CharacterSnapshot {
  return { ...char, needs: { ...char.needs } };
}

interface CharacterData {
  id: string;
  name: string;
  age: number;
  needs: { hunger: number; energy: number; happiness: number };
  job: CharacterJob;
  isAlive: boolean;
}

export class CharacterManager {
  private eventBus: EventBus;
  private characters: Map<string, CharacterData> = new Map();

  private onGameTick: () => void;
  private onCreateCharacter: (data: CreateCharacterEvent) => void;
  private onFeedCharacter: (data: FeedCharacterEvent) => void;
  private onRestCharacter: (data: RestCharacterEvent) => void;
  private onAssignJob: (data: AssignJobEvent) => void;

  constructor(eventBus: EventBus) {
    this.eventBus = eventBus;

    this.onGameTick = () => this.tick();

    this.onCreateCharacter = ({ name }: CreateCharacterEvent) => {
      this.createCharacter(name);
    };

    this.onFeedCharacter = ({ id, amount }: FeedCharacterEvent) => {
      const char = this.characters.get(id);
      if (!char || !char.isAlive) return;
      char.needs.hunger = Math.min(100, char.needs.hunger + amount);
      this.eventBus.emit("characterUpdated", makeSnapshot(char));
      this.emitStateChanged();
    };

    this.onRestCharacter = ({ id, amount }: RestCharacterEvent) => {
      const char = this.characters.get(id);
      if (!char || !char.isAlive) return;
      char.needs.energy = Math.min(100, char.needs.energy + amount);
      this.eventBus.emit("characterUpdated", makeSnapshot(char));
      this.emitStateChanged();
    };

    this.onAssignJob = ({ id, job }: AssignJobEvent) => {
      const char = this.characters.get(id);
      if (!char || !char.isAlive) return;
      char.job = job;
      this.eventBus.emit("characterUpdated", makeSnapshot(char));
      this.emitStateChanged();
    };

    eventBus.on("gameTick", this.onGameTick);
    eventBus.on("createCharacter", this.onCreateCharacter);
    eventBus.on("feedCharacter", this.onFeedCharacter);
    eventBus.on("restCharacter", this.onRestCharacter);
    eventBus.on("assignJob", this.onAssignJob);

    // Emit initial empty state so GameBridge/HUD sync immediately
    this.emitStateChanged();
  }

  private createCharacter(name: string): CharacterData {
    const id = `char_${Math.random().toString(36).substring(2, 9)}`;
    const char: CharacterData = {
      id,
      name: name.trim() || `Cidadão ${this.characters.size + 1}`,
      age: 18,
      needs: { hunger: 100, energy: 100, happiness: 100 },
      job: null,
      isAlive: true,
    };
    this.characters.set(id, char);
    this.eventBus.emit("characterCreated", makeSnapshot(char));
    this.emitStateChanged();
    return char;
  }

  private tick() {
    let changed = false;

    this.characters.forEach((char) => {
      if (!char.isAlive) return;

      char.needs.hunger = Math.max(0, char.needs.hunger - HUNGER_DECAY);
      char.needs.energy = Math.max(0, char.needs.energy - ENERGY_DECAY);
      char.needs.happiness = Math.max(0, char.needs.happiness - HAPPINESS_DECAY);

      // Happiness bonus when other needs are well-met
      if (char.needs.hunger > 70 && char.needs.energy > 70) {
        char.needs.happiness = Math.min(100, char.needs.happiness + 0.1);
      }

      if (
        char.needs.hunger <= 0 ||
        char.needs.energy <= 0 ||
        char.needs.happiness <= 0
      ) {
        char.isAlive = false;
        this.eventBus.emit("characterDied", makeSnapshot(char));
      }

      changed = true;
    });

    if (changed) this.emitStateChanged();
  }

  private emitStateChanged() {
    const snapshots = Array.from(this.characters.values()).map(makeSnapshot);
    this.eventBus.emit("charactersStateChanged", snapshots);
  }

  destroy() {
    this.eventBus.off("gameTick", this.onGameTick);
    this.eventBus.off("createCharacter", this.onCreateCharacter);
    this.eventBus.off("feedCharacter", this.onFeedCharacter);
    this.eventBus.off("restCharacter", this.onRestCharacter);
    this.eventBus.off("assignJob", this.onAssignJob);
  }
}
