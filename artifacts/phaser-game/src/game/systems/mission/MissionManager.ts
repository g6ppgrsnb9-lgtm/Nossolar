import { EventBus } from "../../core/EventBus";
import { MISSION_CONFIG, MissionId, MissionConfigEntry } from "../../config/MissionConfig";

export type MissionState = {
  id: MissionId;
  title: string;
  description: string;
  progress: number;
  target: number;
  rewardGold: number;
  completed: boolean;
};

export class MissionManager {
  private eventBus: EventBus;
  private progress: Record<MissionId, number>;
  private completed: Set<MissionId>;

  // stored refs for cleanup
  private onTileMined: () => void;
  private onBuildingPlaced: () => void;
  private onBuildingUpgraded: () => void;

  constructor(eventBus: EventBus) {
    this.eventBus = eventBus;

    this.progress = {
      mine100: 0,
      build5: 0,
      upgrade3: 0,
    };
    this.completed = new Set();

    this.onTileMined = () => this.addProgress("mine", 1);
    this.onBuildingPlaced = () => this.addProgress("build", 1);
    this.onBuildingUpgraded = () => this.addProgress("upgrade", 1);

    eventBus.on("tileMined", this.onTileMined);
    eventBus.on("buildingPlaced", this.onBuildingPlaced);
    eventBus.on("buildingUpgraded", this.onBuildingUpgraded);

    // Emit initial state so GameBridge and HUD have data from the start
    this.emitStateChanged();
  }

  private addProgress(type: MissionConfigEntry["type"], value: number) {
    let changed = false;

    for (const mission of Object.values(MISSION_CONFIG)) {
      if (mission.type !== type) continue;
      if (this.completed.has(mission.id)) continue;

      this.progress[mission.id] = Math.min(
        this.progress[mission.id] + value,
        mission.target
      );
      changed = true;

      if (this.progress[mission.id] >= mission.target) {
        this.completeMission(mission.id);
        // completeMission already emits state change
        return;
      }
    }

    if (changed) {
      this.emitStateChanged();
    }
  }

  private completeMission(id: MissionId) {
    const mission = MISSION_CONFIG[id];
    if (!mission) return;

    this.completed.add(id);

    this.eventBus.emit("missionCompleted", {
      id,
      title: mission.title,
      reward: mission.rewardGold,
    });

    this.eventBus.emit("addGold", { amount: mission.rewardGold });

    this.emitStateChanged();
  }

  private emitStateChanged() {
    this.eventBus.emit("missionStateChanged", this.getMissionState());
  }

  getMissionState(): MissionState[] {
    return Object.values(MISSION_CONFIG).map((m) => ({
      id: m.id,
      title: m.title,
      description: m.description,
      progress: this.progress[m.id],
      target: m.target,
      rewardGold: m.rewardGold,
      completed: this.completed.has(m.id),
    }));
  }

  destroy() {
    this.eventBus.off("tileMined", this.onTileMined);
    this.eventBus.off("buildingPlaced", this.onBuildingPlaced);
    this.eventBus.off("buildingUpgraded", this.onBuildingUpgraded);
  }
}
