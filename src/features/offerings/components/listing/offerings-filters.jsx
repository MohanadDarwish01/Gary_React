
"use client";

import { useEffect, useRef } from "react";

import { FilterPanel } from "@/components/ui/filters/filter-panel";
import { useUrlFilters } from "@/hooks/use-url-filters";
import { offeringsFilters } from "../../config/offerings";

const DEBOUNCE_DELAY = 400;

// Only numeric range fields need debouncing.
const debouncedKeys = new Set(
  offeringsFilters
    .filter((field) => field.type === "range")
    .flatMap((field) => [field.minKey, field.maxKey])
);

export function OfferingsFilters({ locale = "ar" }) {
  const {
    values,
    setValues,
    apply,
    reset,
    error,
  } = useUrlFilters(offeringsFilters);

  const timerRef = useRef(null);

  // Cleanup pending updates when component unmounts.
  useEffect(() => {
    return () => {
      if (timerRef.current) {
        clearTimeout(timerRef.current);
      }
    };
  }, []);

  function clearPendingUpdate() {
    if (timerRef.current) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  }

  function handleFilterChange(nextValues) {
    const changedKeys = Object.keys(nextValues).filter(
      (key) => nextValues[key] !== values[key]
    );

    if (!changedKeys.length) return;

    // Update the inputs immediately.
    setValues(nextValues);

    // Cancel a previous pending update.
    clearPendingUpdate();

    // Price ranges are debounced.
    const shouldDebounce = changedKeys.every(
      (key) => debouncedKeys.has(key)
    );

    if (shouldDebounce) {
      timerRef.current = setTimeout(() => {
        apply(nextValues);
        timerRef.current = null;
      }, DEBOUNCE_DELAY);

      return;
    }

    // Select fields apply immediately.
    apply(nextValues);
  }

  function handleReset() {
    clearPendingUpdate();
    reset();
  }

  const errorMessage =
    error === "INVALID_RANGE"
      ? locale === "ar"
        ? "الحد الأدنى يجب ألا يتجاوز الحد الأقصى."
        : "Minimum cannot exceed maximum."
      : "";

  return (
    <FilterPanel
      locale={locale}
      title={
        locale === "ar"
          ? "تصفية الطروحات"
          : "Filter Offerings"
      }
      fields={offeringsFilters}
      values={values}
      onChange={handleFilterChange}
      onApply={apply}
      onReset={handleReset}
      showApplyButton={false}
      error={errorMessage}
    />
  );
}
