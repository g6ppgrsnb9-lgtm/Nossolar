import { useEffect, useRef, useState } from "react";
import { getGameBridge, getMapData } from "../../game/core/GameRegistry";
import { BUILDING_CONFIG, getUpgradeCost } from "../../game/config/BuildingConfig";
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

    return () => {
      unsubSelect();
      unsubGold();
    };
  }, []);

  if (!tileInfo) return null;

  const buildConfig = BUILDING_CONFIG[tileInfo.type];
  const label = TILE_LABELS[tileInfo.type] ?? tileInfo.type;
  const isBuilding = !!buildConfig;
  const upgradeCost = buildConfig ? getUpgradeCost(buildConfig, tileInfo.level) : null;

  function handleUpgrade() {
    if (!tileInfo) return;
    const bridge = getGameBridge();
    bridge?.requestUpgrade(tileInfo.x, tileInfo.y);
  }

  return (
    <div
      style={{
        position: "absolute",
        bottom: 12,
        left: 12,
        backgroundColor: "rgba(0, 0, 0, 0.75)",
        color: "#ffffff",
        padding: "10px 14px",
        fontFamily: "monospace",
        fontSize: 13,
        lineHeight: 1.7,
        borderRadius: 4,
        minWidth: 170,
        pointerEvents: isBuilding ? "auto" : "none",
      }}
    >
      <div style={{ fontWeight: "bold", opacity: 0.6, fontSize: 11, pointerEvents: "none" }}>
        TILE ({tileInfo.x}, {tileInfo.y})
      </div>
      <div style={{ fontWeight: "bold", pointerEvents: "none" }}>
        {isBuilding ? `${label} — Nível ${tileInfo.level}` : `Terreno — ${label}`}
      </div>
      {buildConfig && (
        <>
          <div style={{ opacity: 0.8, fontSize: 12, pointerEvents: "none" }}>
            💰 Custo base: {buildConfig.cost}
          </div>
          <div style={{ opacity: 0.8, fontSize: 12, pointerEvents: "none" }}>
            ⚡ Produção: +{(buildConfig.production * Math.pow(buildConfig.productionMultiplier, tileInfo.level - 1)).toFixed(1)}/s
          </div>
          <button
            onClick={handleUpgrade}
            style={{
              marginTop: 6,
              padding: "4px 10px",
              fontFamily: "monospace",
              fontSize: 12,
              fontWeight: "bold",
              cursor: "pointer",
              border: "none",
              borderRadius: 3,
              backgroundColor: "#c47f17",
              color: "#fff",
              width: "100%",
            }}
          >
            ⬆ Upgrade — {upgradeCost} 💰
          </button>
        </>
      )}
    </div>
  );
}
