import Phaser from "phaser";

export class BootScene extends Phaser.Scene {
  constructor() {
    super({ key: "BootScene" });
  }

  preload() {
    console.log("Boot carregando…");
  }

  create() {
    console.log("Jogo iniciado");
    this.scene.start("MainScene");
  }
}
