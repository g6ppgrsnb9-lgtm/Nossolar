import { useEffect, useState } from "react";
import { getGameBridge } from "../../game/core/GameRegistry";
import { GameMode } from "../../shared/types/GameMode";

export function GameInfoPanel() {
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

  return (
    <div
      style={{
        position: "absolute",
        top: 12,
        left: "50%",
        transform: "translateX(-50%)",
        backgroundColor: "rgba(0, 0, 0, 0.7)",
        color: "#ffffff",
        padding: "6px 16px",
        fontFamily: "monospace",
        fontSize: 14,
        fontWeight: "bold",
        borderRadius: 4,
        pointerEvents: "none",
        letterSpacing: 1,
      }}
    >
      Mode: {currentMode.toUpperCase()}
    </div>
  );
}
