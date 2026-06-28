import { useEffect, useState } from "react";
import { getGameBridge } from "../../game/core/GameRegistry";
import { GameMode } from "../../shared/types/GameMode";

const MODES: { key: GameMode; label: string; activeColor: string }[] = [
  { key: "build", label: "Build", activeColor: "#3a8c4e" },
  { key: "demolish", label: "Demolish", activeColor: "#a33030" },
];

export function ModeSelector() {
  const [currentMode, setCurrentMode] = useState<GameMode>(() => {
    const bridge = getGameBridge();
    return bridge ? bridge.getMode() : "build";
  });

  useEffect(() => {
    const bridge = getGameBridge();
    if (!bridge) return;

    const unsubscribe = bridge.onModeChange((mode) => {
      setCurrentMode(mode);
    });

    return () => unsubscribe();
  }, []);

  function handleSelect(mode: GameMode) {
    const bridge = getGameBridge();
    if (!bridge) return;
    bridge.setMode(mode);
  }

  return (
    <div
      style={{
        position: "absolute",
        top: 12,
        right: 12,
        display: "flex",
        flexDirection: "column",
        gap: 6,
        pointerEvents: "auto",
      }}
    >
      {MODES.map(({ key, label, activeColor }) => {
        const isActive = currentMode === key;
        return (
          <button
            key={key}
            onClick={() => handleSelect(key)}
            style={{
              padding: "6px 14px",
              fontFamily: "monospace",
              fontSize: 13,
              fontWeight: "bold",
              cursor: "pointer",
              border: isActive ? "2px solid #ffffff" : "2px solid transparent",
              borderRadius: 4,
              backgroundColor: isActive ? activeColor : "rgba(0,0,0,0.6)",
              color: "#ffffff",
              transition: "background-color 0.15s",
            }}
          >
            {label}
          </button>
        );
      })}
    </div>
  );
}
