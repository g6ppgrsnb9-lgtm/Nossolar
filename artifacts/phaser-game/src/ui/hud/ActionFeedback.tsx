import { useEffect, useRef, useState } from "react";
import { getGameBridge } from "../../game/core/GameRegistry";

type FeedbackEntry = {
  message: string;
  color: string;
};

const FEEDBACK_DURATION = 1500;

export function ActionFeedback() {
  const [feedback, setFeedback] = useState<FeedbackEntry | null>(null);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  function show(message: string, color: string) {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    setFeedback({ message, color });
    timeoutRef.current = setTimeout(() => setFeedback(null), FEEDBACK_DURATION);
  }

  useEffect(() => {
    const bridge = getGameBridge();
    if (!bridge) return;

    const unsubBuildFailed = bridge.onBuildFailed((data) => {
      show(`❌ Ouro insuficiente (${data.cost} necessário)`, "rgba(160, 30, 30, 0.9)");
    });

    const unsubSaved = bridge.onGameSaved(() => {
      show("💾 Jogo salvo", "rgba(30, 100, 30, 0.9)");
    });

    const unsubLoaded = bridge.onGameLoaded(() => {
      show("📂 Jogo carregado", "rgba(30, 60, 140, 0.9)");
    });

    const unsubSold = bridge.onBuildingSold((data) => {
      show(`💰 Vendido (+${data.gold} ouro)`, "rgba(30, 100, 30, 0.9)");
    });

    const unsubSellFailed = bridge.onSellFailed(() => {
      show("❌ Nada para vender", "rgba(160, 30, 30, 0.9)");
    });

    return () => {
      unsubBuildFailed();
      unsubSaved();
      unsubLoaded();
      unsubSold();
      unsubSellFailed();
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, []);

  if (!feedback) return null;

  return (
    <div
      style={{
        position: "absolute",
        top: 80,
        left: "50%",
        transform: "translateX(-50%)",
        backgroundColor: feedback.color,
        color: "#ffffff",
        padding: "8px 18px",
        fontFamily: "monospace",
        fontSize: 13,
        fontWeight: "bold",
        borderRadius: 4,
        pointerEvents: "none",
        whiteSpace: "nowrap",
      }}
    >
      {feedback.message}
    </div>
  );
}
