import { SelectedTilePanel } from "./SelectedTilePanel";
import { GameInfoPanel } from "./GameInfoPanel";
import { ModeSelector } from "./ModeSelector";
import { BuildSelector } from "./BuildSelector";
import { ActionFeedback } from "./ActionFeedback";

export function HUD() {
  return (
    <>
      <SelectedTilePanel />
      <GameInfoPanel />
      <ModeSelector />
      <BuildSelector />
      <ActionFeedback />
    </>
  );
}
