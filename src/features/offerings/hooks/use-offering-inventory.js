
"use client";

import { useEffect, useMemo, useState } from "react";

import {
  getOfferingInventory,
  getInventoryBuildings,
  selectInventory,
} from "../lib/inventory-selectors";

import {
  defaultInventoryFilters,
  validateInventoryFilters,
} from "@/lib/inventory-filters";

import { paginate } from "@/lib/pagination";

const createEmptyFilters = () => ({
  ...defaultInventoryFilters,
});

export function useOfferingInventory({
  offering,
  perPage = 6,
  locale = "ar",
}) {
  const inventory = useMemo(
    () => getOfferingInventory(offering),
    [offering]
  );

  const buildings = useMemo(
    () => getInventoryBuildings(offering),
    [offering]
  );

  // Empty string means all buildings.
  const [activeBuilding, setActiveBuilding] = useState(
    buildings[0]?.id ?? ""
  );

  const [draftFilters, setDraftFilters] = useState(
    createEmptyFilters
  );

  const [appliedFilters, setAppliedFilters] = useState(
    createEmptyFilters
  );

  const [currentPage, setCurrentPage] = useState(1);
  const [error, setError] = useState("");

  // Reset state if a different offering is loaded
  // without unmounting this component.
  useEffect(() => {
    setActiveBuilding(buildings[0]?.id ?? "");
    setDraftFilters(createEmptyFilters());
    setAppliedFilters(createEmptyFilters());
    setCurrentPage(1);
    setError("");
  }, [offering.id]);

  // Actual displayed inventory.
  const filteredItems = useMemo(
    () =>
      selectInventory({
        items: inventory,
        buildingId: activeBuilding,
        filters: appliedFilters,
      }),
    [inventory, activeBuilding, appliedFilters]
  );

  // Preview count for unsaved modal selections.
  function getPreviewCount(filters, buildingId) {
    return selectInventory({
      items: inventory,
      buildingId,
      filters,
    }).length;
  }

  const pagination = useMemo(
    () => paginate(filteredItems, currentPage, perPage),
    [filteredItems, currentPage, perPage]
  );

  function updateDraftFilters(values) {
    setDraftFilters(values);
    setError("");
  }

  function applyFilters(values, buildingId) {
    if (!validateInventoryFilters(values)) {
      setError(
        locale === "ar"
          ? "تحقق من نطاق السعر والمساحة."
          : "Check the price and area ranges."
      );

      return false;
    }

    setAppliedFilters({ ...values });
    setDraftFilters({ ...values });
    setActiveBuilding(buildingId ?? "");
    setCurrentPage(1);
    setError("");

    return true;
  }

  function changeBuilding(buildingId) {
    setActiveBuilding(buildingId);
    setCurrentPage(1);
    setError("");
  }

  function resetFilters() {
    setDraftFilters(createEmptyFilters());
    setAppliedFilters(createEmptyFilters());
    setActiveBuilding("");
    setCurrentPage(1);
    setError("");
  }

  function changePage(page) {
    if (
      !Number.isSafeInteger(page) ||
      page < 1 ||
      page > pagination.totalPages
    ) {
      return;
    }

    setCurrentPage(page);
  }

  return {
    // Data
    inventory,
    buildings,
    filteredItems,
    visibleItems: pagination.items,
    pagination,

    // State
    activeBuilding,
    draftFilters,
    appliedFilters,
    currentPage,
    error,

    // Actions
    setDraftFilters: updateDraftFilters,
    applyFilters,
    resetFilters,
    changeBuilding,
    changePage,
    getPreviewCount,
  };
}
