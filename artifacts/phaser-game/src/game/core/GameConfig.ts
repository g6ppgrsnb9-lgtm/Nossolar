import Phaser from "phaser";
import { BootScene } from "../scenes/BootScene";
import { MainScene } from "../scenes/MainScene";

export function getGameConfig(containerId: string): Phaser.Types.Core.GameConfig {
  return {
    type: Phaser.AUTO,
    width: 800,
    height: 600,
    parent: containerId,
    backgroundColor: "#1a1a1a",
    scene: [BootScene, MainScene],
  };
}
