import { useEffect, useRef, useState } from "react";
import { getGameBridge } from "../../game/core/GameRegistry";
import { CharacterSnapshot, CharacterJob } from "../../shared/types/EventTypes";

const FEED_AMOUNT = 30;
const REST_AMOUNT = 30;

const JOB_LABELS: Record<NonNullable<CharacterJob>, string> = {
  worker: "Trabalhador",
  miner: "Mineiro",
  builder: "Construtor",
};

function NeedsBar({ label, value, color }: { label: string; value: number; color: string }) {
  const pct = Math.max(0, Math.min(100, value));
  const alertColor = pct < 25 ? "#e74c3c" : pct < 50 ? "#e67e22" : color;
  return (
    <div style={{ marginBottom: 3 }}>
      <div style={{ display: "flex", justifyContent: "space-between", fontSize: 9, opacity: 0.75, marginBottom: 2 }}>
        <span>{label}</span>
        <span>{Math.floor(pct)}</span>
      </div>
      <div style={{ height: 4, backgroundColor: "rgba(255,255,255,0.12)", borderRadius: 2, overflow: "hidden" }}>
        <div
          style={{
            width: `${pct}%`,
            height: "100%",
            backgroundColor: alertColor,
            borderRadius: 2,
            transition: "width 0.3s ease",
          }}
        />
      </div>
    </div>
  );
}

function CharacterCard({ char }: { char: CharacterSnapshot }) {
  const bridge = getGameBridge();
  const dead = !char.isAlive;

  return (
    <div
      style={{
        opacity: dead ? 0.45 : 1,
        padding: "7px 0",
        borderBottom: "1px solid rgba(255,255,255,0.07)",
      }}
    >
      {/* Header row */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: 5 }}>
        <span style={{ fontWeight: "bold", fontSize: 11 }}>
          {dead ? "💀 " : "👤 "}
          {char.name}
        </span>
        <span style={{ fontSize: 9, opacity: 0.55 }}>
          {char.age}a · {char.job ? JOB_LABELS[char.job] : "Sem emprego"}
        </span>
      </div>

      {/* Needs bars */}
      <NeedsBar label="🍎 Fome" value={char.needs.hunger} color="#27ae60" />
      <NeedsBar label="⚡ Energia" value={char.needs.energy} color="#2980b9" />
      <NeedsBar label="😊 Felicidade" value={char.needs.happiness} color="#8e44ad" />

      {/* Actions */}
      {!dead && (
        <div style={{ display: "flex", gap: 4, marginTop: 5, flexWrap: "wrap" }}>
          <ActionButton
            label="🍎 Alimentar"
            onClick={() => bridge?.feedCharacter(char.id, FEED_AMOUNT)}
          />
          <ActionButton
            label="😴 Descansar"
            onClick={() => bridge?.restCharacter(char.id, REST_AMOUNT)}
          />
          <select
            value={char.job ?? ""}
            onChange={(e) => {
              const val = e.target.value as CharacterJob | "";
              bridge?.assignJob(char.id, val === "" ? null : (val as CharacterJob));
            }}
            style={{
              backgroundColor: "rgba(255,255,255,0.1)",
              color: "#ddd",
              border: "1px solid rgba(255,255,255,0.2)",
              borderRadius: 3,
              fontFamily: "monospace",
              fontSize: 10,
              padding: "2px 4px",
              cursor: "pointer",
              flex: 1,
            }}
          >
            <option value="">Sem emprego</option>
            <option value="worker">Trabalhador</option>
            <option value="miner">Mineiro</option>
            <option value="builder">Construtor</option>
          </select>
        </div>
      )}
    </div>
  );
}

function ActionButton({ label, onClick }: { label: string; onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      style={{
        backgroundColor: "rgba(255,255,255,0.1)",
        color: "#ddd",
        border: "1px solid rgba(255,255,255,0.18)",
        borderRadius: 3,
        padding: "2px 6px",
        fontFamily: "monospace",
        fontSize: 10,
        cursor: "pointer",
        whiteSpace: "nowrap",
      }}
      onMouseEnter={(e) =>
        ((e.currentTarget as HTMLButtonElement).style.backgroundColor = "rgba(255,255,255,0.2)")
      }
      onMouseLeave={(e) =>
        ((e.currentTarget as HTMLButtonElement).style.backgroundColor = "rgba(255,255,255,0.1)")
      }
    >
      {label}
    </button>
  );
}

export function CharacterPanel() {
  const [characters, setCharacters] = useState<CharacterSnapshot[]>([]);
  const [collapsed, setCollapsed] = useState(true);
  const [newName, setNewName] = useState("");
  const [adding, setAdding] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const bridge = getGameBridge();
    if (!bridge) return;

    setCharacters(bridge.getCharacters());

    const unsub = bridge.onCharactersChanged((chars) => setCharacters([...chars]));
    return () => unsub();
  }, []);

  function handleAdd() {
    if (!adding) {
      setAdding(true);
      setTimeout(() => inputRef.current?.focus(), 50);
      return;
    }
    const bridge = getGameBridge();
    bridge?.createCharacter(newName || `Cidadão ${characters.length + 1}`);
    setNewName("");
    setAdding(false);
  }

  const aliveCount = characters.filter((c) => c.isAlive).length;

  return (
    <div
      style={{
        position: "absolute",
        top: 12,
        right: 170,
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
        <span>👤 FAMÍLIA ({aliveCount}/{characters.length})</span>
        <span style={{ opacity: 0.7 }}>{collapsed ? "▼" : "▲"}</span>
      </div>

      {!collapsed && (
        <div style={{ padding: "6px 10px", maxHeight: 380, overflowY: "auto" }}>
          {/* Add character row */}
          <div style={{ display: "flex", gap: 4, marginBottom: 8 }}>
            {adding && (
              <input
                ref={inputRef}
                value={newName}
                onChange={(e) => setNewName(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") handleAdd();
                  if (e.key === "Escape") { setAdding(false); setNewName(""); }
                }}
                placeholder="Nome..."
                style={{
                  flex: 1,
                  backgroundColor: "rgba(255,255,255,0.1)",
                  color: "#fff",
                  border: "1px solid rgba(255,255,255,0.25)",
                  borderRadius: 3,
                  fontFamily: "monospace",
                  fontSize: 10,
                  padding: "2px 6px",
                  outline: "none",
                }}
              />
            )}
            <button
              onClick={handleAdd}
              style={{
                backgroundColor: "rgba(39, 174, 96, 0.7)",
                color: "#fff",
                border: "none",
                borderRadius: 3,
                padding: "3px 8px",
                fontFamily: "monospace",
                fontSize: 10,
                cursor: "pointer",
                fontWeight: "bold",
                flex: adding ? "0 0 auto" : 1,
              }}
            >
              {adding ? "✓ Criar" : "+ Novo Personagem"}
            </button>
            {adding && (
              <button
                onClick={() => { setAdding(false); setNewName(""); }}
                style={{
                  backgroundColor: "rgba(200,50,50,0.6)",
                  color: "#fff",
                  border: "none",
                  borderRadius: 3,
                  padding: "3px 6px",
                  fontFamily: "monospace",
                  fontSize: 10,
                  cursor: "pointer",
                }}
              >
                ✕
              </button>
            )}
          </div>

          {characters.length === 0 ? (
            <div style={{ color: "#888", fontSize: 10, textAlign: "center", padding: "8px 0" }}>
              Nenhum personagem criado ainda
            </div>
          ) : (
            characters.map((char) => <CharacterCard key={char.id} char={char} />)
          )}
        </div>
      )}
    </div>
  );
}
