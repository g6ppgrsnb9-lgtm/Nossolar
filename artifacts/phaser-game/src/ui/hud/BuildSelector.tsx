import { useEffect, useState } from "react";
import { getGameBridge } from "../../game/core/GameRegistry";
import { BUILDING_CONFIG } from "../../game/config/BuildingConfig";
import { TileType } from "../../shared/types/MapTypes";

const BUILDING_ENTRIES = Object.entries(BUILDING_CONFIG) as [TileType, { baseCost: number; baseProduction: number }][];

const LABELS: Partial<Record<TileType, string>> = {
  house: "Casa",
  mine:  "Mina",
};

export function BuildSelector() {
  const [activeBuildType, setActiveBuildType] = useState<TileType>("house");
  const [mode, setMode] = useState("build");

  useEffect(() => {
    const bridge = getGameBridge();
    if (!bridge) return;
    setActiveBuildType(bridge.getBuildType());
    setMode(bridge.getMode());
    const unsubBuildType = bridge.onBuildTypeChanged((type) => setActiveBuildType(type));
    const unsubMode = bridge.onModeChange((m) => setMode(m));
    return () => {
      unsubBuildType();
      unsubMode();
    };
  }, []);

  if (mode !== "build") return null;

  function handleSelect(type: TileType) {
    const bridge = getGameBridge();
    if (!bridge) return;
    bridge.setBuildType(type);
  }

  return (
    <div
      style={{
        position: "absolute",
        top: 12,
        right: 140,
        display: "flex",
        flexDirection: "column",
        gap: 6,
        pointerEvents: "auto",
      }}
    >
      {BUILDING_ENTRIES.map(([type, config]) => {
        const isActive = activeBuildType === type;
        return (
          <button
            key={type}
            onClick={() => handleSelect(type)}
            style={{
              padding: "6px 10px",
              fontFamily: "monospace",
              fontSize: 12,
              fontWeight: "bold",
              cursor: "pointer",
              borderRadius: 4,
              border: isActive ? "2px solid #fff" : "2px solid transparent",
              backgroundColor: isActive ? "#c47f17" : "rgba(0,0,0,0.6)",
              color: "#fff",
              textAlign: "left",
              minWidth: 110,
            }}
          >
            <div>{LABELS[type] ?? type}</div>
            <div style={{ fontWeight: "normal", fontSize: 10, opacity: 0.85 }}>
              💰 {config.baseCost} · ⚡ +{config.baseProduction}/s
            </div>
          </button>
        );
      })}
    </div>
  );
}
