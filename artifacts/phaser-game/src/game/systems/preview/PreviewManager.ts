import Phaser from "phaser";
import { EventBus } from "../../core/EventBus";
import { GameBridge } from "../../core/GameBridge";
import { TileType } from "../../../shared/types/MapTypes";
import { BUILDING_CONFIG } from "../../config/BuildingConfig";

const TILE_SIZE = 32;

const PREVIEW_COLORS: Partial<Record<TileType, number>> = {
  house: 0xe8a838,
  mine:  0x6b3a2a,
};

const COLOR_INVALID = 0xff0000;

export class PreviewManager {
  private scene: Phaser.Scene;
  private eventBus: EventBus;
  private gameBridge: GameBridge;

  private graphics: Phaser.GameObjects.Graphics;

  private currentTileX: number = -1;
  private currentTileY: number = -1;
  private currentType: TileType | null = null;
  private currentCanBuild: boolean = true;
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
      this.currentTileX = x;
      this.currentTileY = y;
      this.currentType = this.gameBridge.getBuildType();
      this.updatePreviewValidation();
    });

    this.gameBridge.onModeChange((mode) => {
      if (mode !== "build") this.hide();
    });

    this.gameBridge.onBuildTypeChanged((type) => {
      this.currentType = type;
      if (this.visible) this.updatePreviewValidation();
    });

    this.gameBridge.onGoldChange(() => {
      if (this.visible) this.updatePreviewValidation();
    });
  }

  private updatePreviewValidation() {
    if (this.currentTileX < 0 || !this.currentType) return;

    const config = BUILDING_CONFIG[this.currentType];
    if (!config) {
      this.hide();
      return;
    }

    const gold = this.gameBridge.getGold();
    const canBuild = gold >= config.baseCost;

    if (
      this.visible &&
      canBuild === this.currentCanBuild
    ) {
      return;
    }

    this.currentCanBuild = canBuild;
    this.redraw();
  }

  private redraw() {
    const color = this.currentCanBuild
      ? (PREVIEW_COLORS[this.currentType!] ?? 0xffffff)
      : COLOR_INVALID;

    const alpha = this.currentCanBuild ? 0.5 : 0.3;

    this.graphics.clear();
    this.graphics.fillStyle(color, alpha);
    this.graphics.fillRect(
      this.currentTileX * TILE_SIZE,
      this.currentTileY * TILE_SIZE,
      TILE_SIZE,
      TILE_SIZE
    );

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
