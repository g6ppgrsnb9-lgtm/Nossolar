import { useEffect, useState } from "react";
import { getGameBridge } from "../../game/core/GameRegistry";
import { MissionStateEntry } from "../../shared/types/EventTypes";

export function MissionPanel() {
  const [missions, setMissions] = useState<MissionStateEntry[]>([]);
  const [collapsed, setCollapsed] = useState(false);

  useEffect(() => {
    const bridge = getGameBridge();
    if (!bridge) return;

    // Seed initial state
    setMissions(bridge.getMissionState());

    const unsubChange = bridge.onMissionStateChanged((state) => {
      setMissions([...state]);
    });

    return () => {
      unsubChange();
    };
  }, []);

  if (missions.length === 0) return null;

  return (
    <div
      style={{
        position: "absolute",
        bottom: 12,
        left: 12,
        backgroundColor: "rgba(0, 0, 0, 0.78)",
        color: "#fff",
        fontFamily: "monospace",
        fontSize: 12,
        borderRadius: 6,
        overflow: "hidden",
        minWidth: 210,
        maxWidth: 240,
        pointerEvents: "auto",
        boxShadow: "0 2px 10px rgba(0,0,0,0.5)",
      }}
    >
      {/* Header */}
      <div
        onClick={() => setCollapsed((c) => !c)}
        style={{
          padding: "6px 10px",
          backgroundColor: "rgba(255,255,255,0.08)",
          cursor: "pointer",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          userSelect: "none",
          letterSpacing: 0.5,
          fontWeight: "bold",
          fontSize: 11,
        }}
      >
        <span>📋 MISSÕES</span>
        <span style={{ opacity: 0.7 }}>{collapsed ? "▲" : "▼"}</span>
      </div>

      {!collapsed && (
        <div style={{ padding: "6px 8px", display: "flex", flexDirection: "column", gap: 8 }}>
          {missions.map((m) => {
            const pct = Math.min((m.progress / m.target) * 100, 100);
            return (
              <div key={m.id} style={{ opacity: m.completed ? 0.55 : 1 }}>
                {/* Title row */}
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    marginBottom: 2,
                  }}
                >
                  <span style={{ fontWeight: "bold", fontSize: 11 }}>
                    {m.completed ? "✅ " : ""}
                    {m.title}
                  </span>
                  <span style={{ color: "#f4c25a", fontSize: 10 }}>
                    +{m.rewardGold}🪙
                  </span>
                </div>

                {/* Description */}
                <div style={{ color: "#aaa", fontSize: 10, marginBottom: 3 }}>
                  {m.description}
                </div>

                {/* Progress bar */}
                <div
                  style={{
                    height: 5,
                    backgroundColor: "rgba(255,255,255,0.15)",
                    borderRadius: 3,
                    overflow: "hidden",
                  }}
                >
                  <div
                    style={{
                      width: `${pct}%`,
                      height: "100%",
                      backgroundColor: m.completed ? "#4caf50" : "#f4c25a",
                      borderRadius: 3,
                      transition: "width 0.3s ease",
                    }}
                  />
                </div>

                {/* Count */}
                <div style={{ color: "#888", fontSize: 10, marginTop: 2, textAlign: "right" }}>
                  {m.progress}/{m.target}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
