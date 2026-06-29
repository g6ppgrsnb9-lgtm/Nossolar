import { useEffect, useRef, useState } from "react";
import { getGameBridge, getMapData } from "../../game/core/GameRegistry";
import {
  BUILDING_CONFIG,
  getUpgradeCost,
  getLevelProduction,
  getSellValue,
} from "../../game/config/BuildingConfig";
import { TileType } from "../../shared/types/MapTypes";

type TileInfo = {
  x: number;
  y: number;
  type: TileType;
  level: number;
} | null;

const TILE_LABELS: Partial<Record<TileType, string>> = {
  grass:    "Grama",
  water:    "Água",
  stone:    "Pedra",
  empty:    "Vazio",
  building: "Construção",
  house:    "Casa",
  mine:     "Mina",
};

function readTile(x: number, y: number): TileInfo {
  const mapData = getMapData();
  if (!mapData) return null;
  const tile = mapData.getTile(x, y);
  if (!tile) return null;
  return { x: tile.x, y: tile.y, type: tile.type, level: tile.level };
}

export function SelectedTilePanel() {
  const [tileInfo, setTileInfo] = useState<TileInfo>(null);
  const selectedPos = useRef<{ x: number; y: number } | null>(null);

  useEffect(() => {
    const bridge = getGameBridge();
    if (!bridge) return;

    const unsubSelect = bridge.onSelectedTileChange((selected) => {
      selectedPos.current = selected;
      setTileInfo(readTile(selected.x, selected.y));
    });

    const unsubGold = bridge.onGoldChange(() => {
      if (selectedPos.current) {
        setTileInfo(readTile(selectedPos.current.x, selectedPos.current.y));
      }
    });

    const unsubSold = bridge.onBuildingSold(({ x, y }) => {
      if (selectedPos.current?.x === x && selectedPos.current?.y === y) {
        setTileInfo(readTile(x, y));
      }
    });

    return () => {
      unsubSelect();
      unsubGold();
      unsubSold();
    };
  }, []);

  if (!tileInfo) return null;

  const buildConfig = BUILDING_CONFIG[tileInfo.type];
  const label = TILE_LABELS[tileInfo.type] ?? tileInfo.type;
  const isBuilding = !!buildConfig;

  const upgradeCost = buildConfig ? getUpgradeCost(buildConfig, tileInfo.level) : null;
  const currentProd = buildConfig ? getLevelProduction(buildConfig, tileInfo.level) : null;
  const futureProd  = buildConfig ? getLevelProduction(buildConfig, tileInfo.level + 1) : null;
  const sellVal     = buildConfig ? getSellValue(buildConfig, tileInfo.level) : null;

  function handleUpgrade() {
    if (!tileInfo) return;
    getGameBridge()?.requestUpgrade(tileInfo.x, tileInfo.y);
  }

  function handleSell() {
    if (!tileInfo) return;
    getGameBridge()?.sellBuilding(tileInfo.x, tileInfo.y);
  }

  return (
    <div
      style={{
        position: "absolute",
        bottom: 12,
        left: 12,
        backgroundColor: "rgba(0, 0, 0, 0.78)",
        color: "#ffffff",
        padding: "10px 14px",
        fontFamily: "monospace",
        fontSize: 13,
        lineHeight: 1.75,
        borderRadius: 4,
        minWidth: 185,
        pointerEvents: isBuilding ? "auto" : "none",
      }}
    >
      <div style={{ fontWeight: "bold", opacity: 0.55, fontSize: 10, pointerEvents: "none" }}>
        TILE ({tileInfo.x}, {tileInfo.y})
      </div>

      <div style={{ fontWeight: "bold", fontSize: 14, pointerEvents: "none" }}>
        {isBuilding ? `${label} — Nível ${tileInfo.level}` : `Terreno — ${label}`}
      </div>

      {buildConfig && (
        <>
          <div style={{ opacity: 0.85, fontSize: 12, pointerEvents: "none" }}>
            ⚡ Produção agora: <strong>{currentProd}/tick</strong>
          </div>
          <div style={{ opacity: 0.65, fontSize: 11, pointerEvents: "none" }}>
            ⬆ Após upgrade: {futureProd}/tick
          </div>

          <div style={{ display: "flex", gap: 6, marginTop: 7 }}>
            <button
              onClick={handleUpgrade}
              title={`Upgrade — custo: ${upgradeCost} 💰`}
              style={{
                flex: 1,
                padding: "5px 6px",
                fontFamily: "monospace",
                fontSize: 11,
                fontWeight: "bold",
                cursor: "pointer",
                border: "none",
                borderRadius: 3,
                backgroundColor: "#b07010",
                color: "#fff",
              }}
            >
              ⬆ {upgradeCost}💰
            </button>
            <button
              onClick={handleSell}
              title={`Vender — recebe: ${sellVal} 💰`}
              style={{
                flex: 1,
                padding: "5px 6px",
                fontFamily: "monospace",
                fontSize: 11,
                fontWeight: "bold",
                cursor: "pointer",
                border: "none",
                borderRadius: 3,
                backgroundColor: "#2a6b3a",
                color: "#fff",
              }}
            >
              💰 +{sellVal}
            </button>
          </div>
        </>
      )}
    </div>
  );
}
