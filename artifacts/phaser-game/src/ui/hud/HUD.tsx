import { SelectedTilePanel } from "./SelectedTilePanel";
import { GameInfoPanel } from "./GameInfoPanel";
import { ModeSelector } from "./ModeSelector";
import { ActionFeedback } from "./ActionFeedback";

export function HUD() {
  return (
    <>
      <SelectedTilePanel />
      <GameInfoPanel />
      <ModeSelector />
      <ActionFeedback />
    </>
  );
}
