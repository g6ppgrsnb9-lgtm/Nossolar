import { useEffect } from "react";
import { Game } from "../game/core/Game";

function App() {
  useEffect(() => {
    const game = new Game("game-container");
    return () => {
      game.destroy();
    };
  }, []);

  return (
    <div
      id="game-container"
      style={{ width: "100vw", height: "100vh", margin: 0, padding: 0 }}
    />
  );
}

export default App;
