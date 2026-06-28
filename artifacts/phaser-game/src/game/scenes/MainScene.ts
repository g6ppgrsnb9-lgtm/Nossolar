import Phaser from "phaser";
import { GridRenderer } from "../systems/map/GridRenderer";

export class MainScene extends Phaser.Scene {
  constructor() {
    super({ key: "MainScene" });
  }

  create() {
    const gridRenderer = new GridRenderer(this);
    gridRenderer.draw();
  }
}
