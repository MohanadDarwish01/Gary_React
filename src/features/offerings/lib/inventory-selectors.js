
import { filterInventory } from "@/lib/inventory-filters";

const INVENTORY_KEYS = {
  units: "units",
  investment: "shares",
};

export function getOfferingInventory(offering) {
  const key = INVENTORY_KEYS[offering?.type];

  if (!key) return [];

  return offering.inventory?.[key] ?? [];
}

export function getInventoryBuildings(offering) {
  return offering?.buildings ?? [];
}

export function selectInventory({
  items = [],
  buildingId = "",
  filters = {},
}) {
  const buildingItems = buildingId
    ? items.filter(
        (item) => String(item.buildingId) === String(buildingId)
      )
    : items;

  return filterInventory(buildingItems, filters);
}

export function getInventorySummary({
  offering,
  buildingId = "",
  filters = {},
}) {
  const allItems = getOfferingInventory(offering);

  const filteredItems = selectInventory({
    items: allItems,
    buildingId,
    filters,
  });

  return {
    items: filteredItems,
    total: allItems.length,
    filteredCount: filteredItems.length,
    type: offering?.type ?? null,
  };
}
