import Phaser from "phaser";
import { EventBus } from "../../core/EventBus";
import { GameBridge } from "../../core/GameBridge";
import { TileType } from "../../../shared/types/MapTypes";

const TILE_SIZE = 32;

const PREVIEW_COLORS: Partial<Record<TileType, number>> = {
  house: 0xe8a838,
  mine:  0x6b3a2a,
};

export class PreviewManager {
  private scene: Phaser.Scene;
  private eventBus: EventBus;
  private gameBridge: GameBridge;

  private graphics: Phaser.GameObjects.Graphics;
  private lastTileX: number = -1;
  private lastTileY: number = -1;
  private lastType: TileType | null = null;
  private visible: boolean = false;

  constructor(scene: Phaser.Scene, eventBus: EventBus, gameBridge: GameBridge) {
    this.scene = scene;
    this.eventBus = eventBus;
    this.gameBridge = gameBridge;

    this.graphics = this.scene.add.graphics();
    this.graphics.setDepth(10);

    this.eventBus.on("tileHovered", ({ x, y }) => {
      const mode = this.gameBridge.getMode();
      if (mode !== "build") {
        this.hide();
        return;
      }
      const type = this.gameBridge.getBuildType();
      this.showAt(x, y, type);
    });

    this.gameBridge.onModeChange((mode) => {
      if (mode !== "build") this.hide();
    });

    this.gameBridge.onBuildTypeChanged(() => {
      if (this.visible) {
        this.redraw(this.lastTileX, this.lastTileY, this.gameBridge.getBuildType());
      }
    });
  }

  private showAt(x: number, y: number, type: TileType) {
    if (x === this.lastTileX && y === this.lastTileY && type === this.lastType) return;
    this.redraw(x, y, type);
  }

  private redraw(x: number, y: number, type: TileType) {
    const color = PREVIEW_COLORS[type];
    if (color === undefined) {
      this.hide();
      return;
    }

    this.graphics.clear();
    this.graphics.fillStyle(color, 0.5);
    this.graphics.fillRect(x * TILE_SIZE, y * TILE_SIZE, TILE_SIZE, TILE_SIZE);

    this.lastTileX = x;
    this.lastTileY = y;
    this.lastType = type;
    this.visible = true;
  }

  private hide() {
    this.graphics.clear();
    this.visible = false;
  }

  destroy() {
    this.graphics.destroy();
  }
}
