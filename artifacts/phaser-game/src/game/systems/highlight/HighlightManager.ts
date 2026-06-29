import Phaser from "phaser";
import { EventBus } from "../../core/EventBus";
import { GameBridge } from "../../core/GameBridge";
import { BUILDING_CONFIG } from "../../config/BuildingConfig";

const TILE_SIZE = 32;
const COLOR_VALID   = 0x00ff00;
const COLOR_INVALID = 0xff0000;

export class HighlightManager {
  private scene: Phaser.Scene;
  private gameBridge: GameBridge;

  private graphics: Phaser.GameObjects.Graphics;

  private currentTileX: number = -1;
  private currentTileY: number = -1;
  private visible: boolean = false;

  constructor(scene: Phaser.Scene, eventBus: EventBus, gameBridge: GameBridge) {
    this.scene = scene;
    this.gameBridge = gameBridge;

    this.graphics = this.scene.add.graphics();
    this.graphics.setDepth(11);

    eventBus.on("tileHovered", ({ x, y }) => {
      this.currentTileX = x;
      this.currentTileY = y;
      this.redraw();
    });

    this.gameBridge.onModeChange(() => {
      if (this.visible) this.redraw();
    });

    this.gameBridge.onGoldChange(() => {
      if (this.visible) this.redraw();
    });

    this.gameBridge.onBuildTypeChanged(() => {
      if (this.visible) this.redraw();
    });
  }

  private resolveColor(): number {
    const mode = this.gameBridge.getMode();

    if (mode === "demolish") return COLOR_INVALID;

    const type = this.gameBridge.getBuildType();
    const config = BUILDING_CONFIG[type];
    if (!config) return COLOR_INVALID;

    const canBuild = this.gameBridge.getGold() >= config.baseCost;
    return canBuild ? COLOR_VALID : COLOR_INVALID;
  }

  private redraw() {
    if (this.currentTileX < 0 || this.currentTileY < 0) return;

    const color = this.resolveColor();

    this.graphics.clear();
    this.graphics.lineStyle(2, color, 0.9);
    this.graphics.strokeRect(
      this.currentTileX * TILE_SIZE + 1,
      this.currentTileY * TILE_SIZE + 1,
      TILE_SIZE - 2,
      TILE_SIZE - 2
    );
    this.graphics.fillStyle(color, 0.15);
    this.graphics.fillRect(
      this.currentTileX * TILE_SIZE,
      this.currentTileY * TILE_SIZE,
      TILE_SIZE,
      TILE_SIZE
    );

    this.visible = true;
  }

  hide() {
    this.graphics.clear();
    this.visible = false;
    this.currentTileX = -1;
    this.currentTileY = -1;
  }

  destroy() {
    this.graphics.destroy();
  }
}
