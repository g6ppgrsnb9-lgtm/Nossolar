import Phaser from "phaser";
import { EventBus } from "../../core/EventBus";

const TICK_INTERVAL = 1000;

export class TimeSystem {
  constructor(scene: Phaser.Scene, eventBus: EventBus) {
    scene.time.addEvent({
      delay: TICK_INTERVAL,
      loop: true,
      callback: () => {
        eventBus.emit("gameTick", {
          delta: TICK_INTERVAL,
          time: scene.time.now,
        });
      },
    });
  }
}
