import { useEffect } from "react";
import { Game } from "../game/core/Game";
import { HUD } from "../ui/hud/HUD";

function App() {
  useEffect(() => {
    const game = new Game("game-container");
    return () => {
      game.destroy();
    };
  }, []);

  return (
    <div style={{ position: "relative", width: "100vw", height: "100vh" }}>
      <div
        id="game-container"
        style={{ width: "100%", height: "100%", margin: 0, padding: 0 }}
      />
      <HUD />
    </div>
  );
}

export default App;
