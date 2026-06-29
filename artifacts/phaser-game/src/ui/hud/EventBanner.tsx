import { useEffect, useState } from "react";
import { getGameBridge } from "../../game/core/GameRegistry";
import { EventStartedEvent, EventTickEvent, EventEndedEvent } from "../../shared/types/EventTypes";

type BannerState = {
  label: string;
  remaining: number;
  multiplier: number;
  target?: string;
} | null;

export function EventBanner() {
  const [event, setEvent] = useState<BannerState>(null);

  useEffect(() => {
    const bridge = getGameBridge();
    if (!bridge) return;

    const unsubStarted = bridge.onEventStarted((data: EventStartedEvent) => {
      setEvent({
        label: data.label,
        remaining: data.remaining,
        multiplier: data.multiplier,
        target: data.target,
      });
    });

    const unsubTick = bridge.onEventTick((data: EventTickEvent) => {
      setEvent((prev) => {
        if (!prev) return null;
        return { ...prev, remaining: data.remaining };
      });
    });

    const unsubEnded = bridge.onEventEnded((_data: EventEndedEvent) => {
      setEvent(null);
    });

    return () => {
      unsubStarted();
      unsubTick();
      unsubEnded();
    };
  }, []);

  if (!event) return null;

  const targetLabel =
    event.target === "mine" ? " (Minas)" : event.target === "all" ? " (Todos)" : "";

  return (
    <div
      style={{
        position: "absolute",
        bottom: 110,
        left: "50%",
        transform: "translateX(-50%)",
        backgroundColor: "rgba(200, 140, 20, 0.92)",
        color: "#fff",
        padding: "6px 18px",
        fontFamily: "monospace",
        fontSize: 13,
        fontWeight: "bold",
        borderRadius: 4,
        pointerEvents: "none",
        whiteSpace: "nowrap",
        boxShadow: "0 0 8px rgba(255,200,50,0.6)",
        letterSpacing: 0.5,
      }}
    >
      🔥 {event.label}{targetLabel} ×{event.multiplier} — {event.remaining}s
    </div>
  );
}
