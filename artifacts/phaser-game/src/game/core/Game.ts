import Phaser from "phaser";
import { getGameConfig } from "./GameConfig";

export class Game {
  private phaserGame: Phaser.Game;

  constructor(containerId: string) {
    this.phaserGame = new Phaser.Game(getGameConfig(containerId));
  }

  destroy() {
    this.phaserGame.destroy(true);
  }
}
