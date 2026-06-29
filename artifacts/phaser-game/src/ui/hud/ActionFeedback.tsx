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

    const unsubEventStarted = bridge.onEventStarted((data) => {
      show(`🔥 Evento: ${data.label} iniciado!`, "rgba(180, 110, 10, 0.95)");
    });

    const unsubEventEnded = bridge.onEventEnded((data) => {
      show(`✅ Evento: ${data.label} encerrado`, "rgba(60, 80, 120, 0.95)");
    });

    const unsubMissionCompleted = bridge.onMissionCompleted((data) => {
      show(`🏆 ${data.title} concluída! +${data.reward} ouro`, "rgba(140, 80, 10, 0.97)");
    });

    const unsubShopPurchased = bridge.onShopItemPurchased((data) => {
      show(`🛒 Comprado: ${data.name}`, "rgba(30, 100, 160, 0.95)");
    });

    const unsubCharacterDied = bridge.onCharacterDied((data) => {
      show(`💀 ${data.name} morreu`, "rgba(120, 30, 30, 0.97)");
    });

    return () => {
      unsubBuildFailed();
      unsubSaved();
      unsubLoaded();
      unsubSold();
      unsubSellFailed();
      unsubEventStarted();
      unsubEventEnded();
      unsubMissionCompleted();
      unsubShopPurchased();
      unsubCharacterDied();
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
