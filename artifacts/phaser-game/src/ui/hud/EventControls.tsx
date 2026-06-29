import { getGameBridge } from "../../game/core/GameRegistry";
import { GameEventId } from "../../game/config/EventConfig";

const EVENTS: { id: GameEventId; label: string; emoji: string }[] = [
  { id: "doubleGold", label: "Ouro Duplo", emoji: "🪙" },
  { id: "boostMine", label: "Boost Mina", emoji: "⛏️" },
];

export function EventControls() {
  function handleStartEvent(eventId: GameEventId) {
    const bridge = getGameBridge();
    if (!bridge) return;
    bridge.startEvent(eventId);
  }

  return (
    <div
      style={{
        position: "absolute",
        bottom: 60,
        right: 12,
        display: "flex",
        flexDirection: "column",
        gap: 6,
        pointerEvents: "auto",
      }}
    >
      {EVENTS.map((ev) => (
        <button
          key={ev.id}
          onClick={() => handleStartEvent(ev.id)}
          style={{
            backgroundColor: "rgba(180, 110, 10, 0.88)",
            color: "#fff",
            border: "1px solid rgba(255,200,80,0.5)",
            borderRadius: 4,
            padding: "5px 10px",
            fontFamily: "monospace",
            fontSize: 12,
            fontWeight: "bold",
            cursor: "pointer",
            whiteSpace: "nowrap",
            letterSpacing: 0.4,
          }}
          onMouseEnter={(e) => {
            (e.currentTarget as HTMLButtonElement).style.backgroundColor =
              "rgba(210, 140, 20, 0.95)";
          }}
          onMouseLeave={(e) => {
            (e.currentTarget as HTMLButtonElement).style.backgroundColor =
              "rgba(180, 110, 10, 0.88)";
          }}
        >
          {ev.emoji} {ev.label}
        </button>
      ))}
    </div>
  );
}
