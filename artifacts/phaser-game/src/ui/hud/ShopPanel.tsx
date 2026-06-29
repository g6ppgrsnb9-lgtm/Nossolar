import { useEffect, useState } from "react";
import { getGameBridge } from "../../game/core/GameRegistry";
import { ShopStateEntry } from "../../shared/types/EventTypes";

export function ShopPanel() {
  const [items, setItems] = useState<ShopStateEntry[]>([]);
  const [gold, setGold] = useState(0);
  const [collapsed, setCollapsed] = useState(true);

  useEffect(() => {
    const bridge = getGameBridge();
    if (!bridge) return;

    setItems(bridge.getShopState());
    setGold(bridge.getGold());

    const unsubShop = bridge.onShopStateChanged((state) => setItems([...state]));
    const unsubGold = bridge.onGoldChange((g) => setGold(g));

    return () => {
      unsubShop();
      unsubGold();
    };
  }, []);

  if (items.length === 0) return null;

  return (
    <div
      style={{
        position: "absolute",
        top: 12,
        left: 12,
        backgroundColor: "rgba(0, 0, 0, 0.78)",
        color: "#fff",
        fontFamily: "monospace",
        fontSize: 12,
        borderRadius: 6,
        overflow: "hidden",
        minWidth: 220,
        maxWidth: 250,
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
        <span>🏪 LOJA</span>
        <span style={{ opacity: 0.7 }}>{collapsed ? "▼" : "▲"}</span>
      </div>

      {!collapsed && (
        <div style={{ padding: "6px 8px", display: "flex", flexDirection: "column", gap: 10 }}>
          {items.map((item) => {
            const canAfford = gold >= item.cost;
            return (
              <div
                key={item.id}
                style={{
                  opacity: item.purchased ? 0.55 : 1,
                  borderBottom: "1px solid rgba(255,255,255,0.08)",
                  paddingBottom: 8,
                }}
              >
                {/* Title */}
                <div style={{ fontWeight: "bold", fontSize: 11, marginBottom: 2 }}>
                  {item.purchased ? "✅ " : "🛒 "}
                  {item.name}
                </div>

                {/* Description */}
                <div style={{ color: "#aaa", fontSize: 10, marginBottom: 5, lineHeight: 1.4 }}>
                  {item.description}
                </div>

                {/* Cost + Button */}
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <span style={{ color: "#f4c25a", fontSize: 11, fontWeight: "bold" }}>
                    🪙 {item.cost}
                  </span>

                  {item.purchased ? (
                    <span style={{ fontSize: 10, color: "#4caf50" }}>Adquirido</span>
                  ) : (
                    <button
                      disabled={!canAfford}
                      onClick={() => {
                        const bridge = getGameBridge();
                        bridge?.buyShopItem(item.id);
                      }}
                      style={{
                        backgroundColor: canAfford
                          ? "rgba(180, 110, 10, 0.9)"
                          : "rgba(80, 80, 80, 0.6)",
                        color: canAfford ? "#fff" : "#888",
                        border: "none",
                        borderRadius: 3,
                        padding: "3px 8px",
                        fontFamily: "monospace",
                        fontSize: 11,
                        cursor: canAfford ? "pointer" : "not-allowed",
                        fontWeight: "bold",
                      }}
                      onMouseEnter={(e) => {
                        if (canAfford)
                          (e.currentTarget as HTMLButtonElement).style.backgroundColor =
                            "rgba(220, 150, 20, 0.95)";
                      }}
                      onMouseLeave={(e) => {
                        if (canAfford)
                          (e.currentTarget as HTMLButtonElement).style.backgroundColor =
                            "rgba(180, 110, 10, 0.9)";
                      }}
                    >
                      Comprar
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
