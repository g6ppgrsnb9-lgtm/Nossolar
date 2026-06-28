import { useEffect, useState } from "react";
import { getGameBridge } from "../../game/core/GameRegistry";

export function ActionFeedback() {
  const [message, setMessage] = useState<string | null>(null);

  useEffect(() => {
    const bridge = getGameBridge();
    if (!bridge) return;

    let timeout: ReturnType<typeof setTimeout>;

    const unsubscribe = bridge.onBuildFailed((data) => {
      setMessage(`❌ Ouro insuficiente (${data.cost} necessário)`);
      clearTimeout(timeout);
      timeout = setTimeout(() => setMessage(null), 1500);
    });

    return () => {
      unsubscribe();
      clearTimeout(timeout);
    };
  }, []);

  if (!message) return null;

  return (
    <div
      style={{
        position: "absolute",
        top: 80,
        left: "50%",
        transform: "translateX(-50%)",
        backgroundColor: "rgba(160, 30, 30, 0.9)",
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
      {message}
    </div>
  );
}
