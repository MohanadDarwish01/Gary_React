
import { OfferingShareCard } from "../components/cards/offering-share-card";
import { OfferingUnitCard } from "@/features/offerings/components/cards/offering-unit-card";

export const inventoryCardRegistry = {
  units: {
    Component: OfferingUnitCard,
    itemProp: "unit",
  },

  investment: {
    Component: OfferingShareCard,
    itemProp: "share",
  },
};

export function getInventoryCardConfig(type) {
  return inventoryCardRegistry[type] ?? null;
}
