
"use client";

import { InventoryControls } from "@/components/ui/inventory/inventory-controls";
import { Pagination } from "@/components/ui/pagination";

import { useOfferingInventory } from "@/features/offerings/hooks/use-offering-inventory";
import { getInventoryCardConfig } from "@/features/offerings/config/inventory-card-registry";
import { inventoryFilterSchemas } from "../../config/inventory-filter-fields";
import { getOfferingConfig } from "../../config/offering-types";

export function OfferingInventory({
  offering,
  locale = "ar",
  onReserve,
}) {
  const isArabic = locale === "ar";

  const config = getOfferingConfig(offering.type);
  const cardConfig = getInventoryCardConfig(offering.type);
  const filterSchema =
    inventoryFilterSchemas[offering.type];

  const {
    buildings,
    filteredItems,
    visibleItems,
    pagination,

    activeBuilding,
    draftFilters,
    appliedFilters,
    error,

    setDraftFilters,
    applyFilters,
    resetFilters,
    changeBuilding,
    changePage,
    getPreviewCount,
  } = useOfferingInventory({
    offering,
    locale,
    perPage: 6,
  });

  if (!config || !cardConfig || !filterSchema) {
    return null;
  }

  const t = config.labels[locale] ?? config.labels.ar;

  return (
    <section
      dir={isArabic ? "rtl" : "ltr"}
      aria-label={t.inventory}
      className="min-w-0 space-y-5"
    >
      {/* Section heading */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-black text-[#071F1D]">
            {t.inventory}
          </h2>

          <p className="mt-1 text-sm text-[#929AAB]">
            {filteredItems.length} {t.available}
          </p>
        </div>
      </div>

      {/* Filters & building tabs */}
      <InventoryControls
        locale={locale}
        buildings={buildings}
        activeBuilding={activeBuilding}
        onBuildingChange={changeBuilding}
        filters={draftFilters}
        appliedFilters={appliedFilters}
        onFilterChange={setDraftFilters}
        onApply={applyFilters}
        onReset={resetFilters}
        filterSchema={filterSchema}
        resultsCount={filteredItems.length}
        getPreviewCount={getPreviewCount}
        error={error}
      />


      {/* Conditional Inventory Cards */}
      {visibleItems.length > 0 ? (
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {visibleItems.map((item) => {
            const Card = cardConfig.Component;

            return (
              <Card
                key={`${offering.id}-${item.id}`}
                locale={locale}
                onReserve={onReserve}
                {...{
                  [cardConfig.itemProp]: item,
                }}
              />
            );
          })}
        </div>
      ) : (
        <div className="rounded-[20px] border border-dashed border-[#D5E9E6] bg-[#F8FCFB] px-5 py-12 text-center">
          <p className="text-sm font-medium text-[#929AAB]">
            {isArabic
              ? "لا توجد عناصر مطابقة للفلاتر المحددة."
              : "No inventory matches the selected filters."}
          </p>
        </div>
      )}


      {/* Global reusable pagination */}
      {pagination.totalPages > 1 && (
        <Pagination
          locale={locale}
          currentPage={pagination.currentPage}
          totalPages={pagination.totalPages}
          onPageChange={changePage}
          className="pt-4"
        />
      )}
    </section>
  );
}
