import { EventBus } from "../../core/EventBus";
import { SHOP_CONFIG, ShopItemId } from "../../config/ShopConfig";
import { BuyShopItemEvent } from "../../../shared/types/EventTypes";

export class ShopManager {
  private eventBus: EventBus;
  private purchased: Set<ShopItemId> = new Set();

  private onBuyShopItem: (data: BuyShopItemEvent) => void;

  constructor(eventBus: EventBus) {
    this.eventBus = eventBus;

    this.onBuyShopItem = ({ itemId }: BuyShopItemEvent) => {
      this.applyPurchase(itemId);
    };

    eventBus.on("buyShopItem", this.onBuyShopItem);

    // Emit initial state immediately so GameBridge/HUD have data from the start
    this.eventBus.emit("shopStateChanged", this.getShopState());
  }

  /** Called by GameBridge after it has already validated gold and deducted cost. */
  private applyPurchase(itemId: ShopItemId) {
    const item = SHOP_CONFIG[itemId];
    if (!item || this.purchased.has(itemId)) return;

    this.purchased.add(itemId);

    this.eventBus.emit("shopItemPurchased", { itemId, name: item.name });

    this.eventBus.emit("shopEffectApplied", {
      target: item.effect.target,
      multiplier: item.effect.multiplier ?? 1,
      unlockEvent: item.effect.unlockEvent,
    });

    this.eventBus.emit("shopStateChanged", this.getShopState());
  }

  getShopState() {
    return Object.values(SHOP_CONFIG).map((item) => ({
      id: item.id,
      name: item.name,
      description: item.description,
      cost: item.cost,
      type: item.type,
      effectTarget: item.effect.target,
      effectMultiplier: item.effect.multiplier ?? 1,
      purchased: this.purchased.has(item.id),
    }));
  }

  getPurchased(): ShopItemId[] {
    return Array.from(this.purchased);
  }

  destroy() {
    this.eventBus.off("buyShopItem", this.onBuyShopItem);
  }
}
