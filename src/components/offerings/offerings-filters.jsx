
"use client";

import { FilterPanel } from "@/components/ui/filters/filter-panel";
import { useUrlFilters } from "@/hooks/use-url-filters";
import { offeringsFilters } from "@/config/filters/offerings";

export function OfferingsFilters({ locale = "ar" }) {
  const {
    values,
    setValues,
    apply,
    reset,
    error,
  } = useUrlFilters(offeringsFilters);

  return (
    <FilterPanel
      locale={locale}
      title={locale === "ar" ? "تصفية الطروحات" : "Filter Offerings"}
      fields={offeringsFilters}
      values={values}
      onChange={setValues}
      onApply={apply}
      onReset={reset}
      error={
        error === "INVALID_RANGE"
          ? locale === "ar"
            ? "الحد الأدنى يجب ألا يتجاوز الحد الأقصى."
            : "Minimum cannot exceed maximum."
          : ""
      }
    />
  );
}
