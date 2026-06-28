import { useEffect, useState } from "react";
import { getGameBridge, getMapData } from "../../game/core/GameRegistry";

type TileInfo = {
  x: number;
  y: number;
  type: string;
} | null;

export function SelectedTilePanel() {
  const [tileInfo, setTileInfo] = useState<TileInfo>(null);

  useEffect(() => {
    const interval = setInterval(() => {
      const bridge = getGameBridge();
      const mapData = getMapData();
      if (!bridge || !mapData) return;

      const selected = bridge.getSelectedTile();
      if (!selected) return;

      const tile = mapData.getTile(selected.x, selected.y);
      if (!tile) return;

      setTileInfo({ x: tile.x, y: tile.y, type: tile.type });
    }, 100);

    return () => clearInterval(interval);
  }, []);

  if (!tileInfo) return null;

  return (
    <div
      style={{
        position: "absolute",
        top: 12,
        left: 12,
        backgroundColor: "rgba(0, 0, 0, 0.7)",
        color: "#ffffff",
        padding: "8px 12px",
        fontFamily: "monospace",
        fontSize: 14,
        lineHeight: 1.6,
        borderRadius: 4,
        pointerEvents: "none",
      }}
    >
      <div>Tile: ({tileInfo.x}, {tileInfo.y})</div>
      <div>Type: {tileInfo.type}</div>
    </div>
  );
}
