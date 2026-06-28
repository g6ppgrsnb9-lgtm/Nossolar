import { useEffect, useState } from "react";
import { getGameBridge } from "../../game/core/GameRegistry";
import { GameMode } from "../../shared/types/GameMode";

export function GameInfoPanel() {
  const [currentMode, setCurrentMode] = useState<GameMode>(() => {
    const bridge = getGameBridge();
    return bridge ? bridge.getMode() : "build";
  });

  const [gold, setGold] = useState<number>(() => {
    const bridge = getGameBridge();
    return bridge ? bridge.getGold() : 100;
  });

  useEffect(() => {
    const bridge = getGameBridge();
    if (!bridge) return;

    const unsubMode = bridge.onModeChange((mode) => setCurrentMode(mode));
    const unsubGold = bridge.onGoldChange((g) => setGold(g));

    return () => {
      unsubMode();
      unsubGold();
    };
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
        lineHeight: 1.7,
      }}
    >
      <div>Mode: {currentMode.toUpperCase()}</div>
      <div>Gold: {gold}</div>
    </div>
  );
}
