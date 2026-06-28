export class SelectionManager {
  private selectedTile: { x: number; y: number } | null = null;

  setSelectedTile(x: number, y: number) {
    this.selectedTile = { x, y };
  }

  getSelectedTile(): { x: number; y: number } | null {
    return this.selectedTile;
  }
}
