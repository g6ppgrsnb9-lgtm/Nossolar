import { SelectedTilePanel } from "./SelectedTilePanel";
import { GameInfoPanel } from "./GameInfoPanel";
import { ModeSelector } from "./ModeSelector";
import { BuildSelector } from "./BuildSelector";
import { ActionFeedback } from "./ActionFeedback";
import { EventBanner } from "./EventBanner";
import { EventControls } from "./EventControls";
import { MissionPanel } from "./MissionPanel";
import { ShopPanel } from "./ShopPanel";
import { CharacterPanel } from "./CharacterPanel";

export function HUD() {
  return (
    <>
      <SelectedTilePanel />
      <GameInfoPanel />
      <ModeSelector />
      <BuildSelector />
      <ActionFeedback />
      <EventBanner />
      <EventControls />
      <MissionPanel />
      <ShopPanel />
      <CharacterPanel />
    </>
  );
}
