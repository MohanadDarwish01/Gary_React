
"use client";

import { useState } from "react";

import { validateReservationSelection } from "../lib/reservation-selection";

export function useReservationSelection(offeringType) {
  const [selectedItem, setSelectedItem] = useState(null);
  const [error, setError] = useState(null);

  function selectItem(item) {
    const validation = validateReservationSelection(
      item,
      offeringType
    );

    if (!validation.valid) {
      setSelectedItem(null);
      setError(validation.code);
      return false;
    }

    setSelectedItem(item);
    setError(null);

    return true;
  }

  function clearSelection() {
    setSelectedItem(null);
    setError(null);
  }

  return {
    selectedItem,
    isOpen: selectedItem !== null,
    error,
    selectItem,
    clearSelection,
  };
}
