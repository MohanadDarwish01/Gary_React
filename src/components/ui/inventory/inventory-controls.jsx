
"use client";

import { useState } from "react";
import {
  RotateCcw,
  SlidersHorizontal,
  X,
} from "lucide-react";

import { Modal } from "@/components/ui/modal";
import { RangeField } from "@/components/ui/filters/range-field";
import { FilterChoice } from "./filter-choice";

const translations = {
  ar: {
    title: "تصفية النتائج",
    open: "اختر الفلاتر",
    building: "رقم المبنى",
    all: "الكل",
    from: "الحد الأدنى",
    to: "الحد الأعلى",
    reset: "إعادة ضبط",
    apply: "عرض النتائج",
    available: "متاح",
    selected: "الفلاتر المحددة",
    remove: "إزالة الفلتر",
    invalid: "تحقق من نطاق السعر والمساحة.",
  },
  en: {
    title: "Filter Results",
    open: "Choose Filters",
    building: "Building",
    all: "All",
    from: "Minimum",
    to: "Maximum",
    reset: "Reset",
    apply: "Show Results",
    available: "Available",
    selected: "Active Filters",
    remove: "Remove filter",
    invalid: "Check the price and area ranges.",
  },
};

function getText(value, locale) {
  if (value == null) return "";
  return typeof value === "object"
    ? value[locale] ?? value.ar ?? ""
    : String(value);
}

function FilterField({ field, filters, onChange, locale, t }) {
  const label = getText(field.label, locale);

  if (field.type === "range") {
    return (
      <RangeField
        label={label}
        minId={`inventory-${field.minKey}`}
        maxId={`inventory-${field.maxKey}`}
        minValue={filters[field.minKey] ?? ""}
        maxValue={filters[field.maxKey] ?? ""}
        onMinChange={(value) => onChange(field.minKey, value)}
        onMaxChange={(value) => onChange(field.maxKey, value)}
        minLabel={t.from}
        maxLabel={t.to}
        min={0}
        step={1}
        suffix={getText(field.suffix, locale)}
      />
    );
  }

  if (field.type === "choice") {
    return (
      <FilterChoice
        label={label}
        value={filters[field.key] ?? ""}
        onChange={(value) => onChange(field.key, value)}
        options={field.options.map((option) => ({
          value: option.value,
          label: getText(option.label, locale),
        }))}
      />
    );
  }

  return null;
}

export function InventoryControls({
  locale = "ar",
  buildings = [],
  activeBuilding = "",
  onBuildingChange,
  filters = {},
  appliedFilters = {},
  onFilterChange,
  onApply,
  onReset,
  filterSchema = { primary: [], secondary: [] },
  resultsCount = 0,
  getPreviewCount,
  error = "",
  className = "",
}) {
  const [open, setOpen] = useState(false);
  const [draftBuilding, setDraftBuilding] = useState(activeBuilding);

  const t = translations[locale] ?? translations.ar;

  const allFields = [
    ...filterSchema.primary,
    ...filterSchema.secondary,
  ];

  const previewCount = getPreviewCount
    ? getPreviewCount(filters, draftBuilding)
    : resultsCount;

  const activeFields = allFields.flatMap((field) => {
    const keys =
      field.type === "range"
        ? [field.minKey, field.maxKey]
        : [field.key];

    return keys
      .filter((key) => {
        const value = appliedFilters[key];
        return value !== "" && value != null;
      })
      .map((key) => ({
        key,
        label: `${getText(field.label, locale)}: ${appliedFilters[key]}`,
      }));
  });

  function openModal() {
    // Always start with the currently applied filters.
    onFilterChange({ ...appliedFilters });
    setDraftBuilding(activeBuilding);
    setOpen(true);
  }

  function closeModal() {
    // Discard unsaved changes.
    onFilterChange({ ...appliedFilters });
    setDraftBuilding(activeBuilding);
    setOpen(false);
  }

  function updateFilter(key, value) {
    onFilterChange({
      ...filters,
      [key]: value,
    });
  }

  function applyFilters() {
    // Parent validates and commits the draft.
    const success = onApply?.(filters, draftBuilding);

    if (success === true) {
      setOpen(false);
    }
  }

  function resetModalDraft() {
    // Reset only the draft.
    // Results remain unchanged until Apply.
    const emptyFilters = Object.fromEntries(
      Object.keys(filters).map((key) => [key, ""])
    );

    onFilterChange(emptyFilters);
    setDraftBuilding("");
  }

  function resetFilters() {
    onReset?.();
    setDraftBuilding("");
  }

  function removeFilter(key) {
    // Removing an applied chip is an immediate action.
    const next = {
      ...appliedFilters,
      [key]: "",
    };

    onApply?.(next, activeBuilding);
  }

  return (
    <div className={`min-w-0 ${className}`}>
      {/* Header and open button */}
      <div className="mb-4 flex items-center justify-between gap-3">
        <button
          type="button"
          onClick={openModal}
          className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-[#071F1D] px-4 text-sm font-bold text-white transition hover:bg-[#16413D]"
        >
          <SlidersHorizontal size={18} />
          {t.open}
        </button>
      </div>

      {/* Active filters */}
      {activeFields.length > 0 && (
        <div className="mb-5 rounded-2xl bg-[#EAF9F7] p-3">
          <div className="mb-3 flex items-center justify-between gap-3">
            <h3 className="text-sm font-bold text-[#071F1D]">
              {t.selected}
            </h3>

            <button
              type="button"
              onClick={resetFilters}
              className="inline-flex items-center gap-1 text-xs font-semibold text-[#20AAA6]"
            >
              <RotateCcw size={14} />
              {t.reset}
            </button>
          </div>

          <div className="flex flex-wrap gap-2">
            {activeFields.map((field) => (
              <button
                key={field.key}
                type="button"
                onClick={() => removeFilter(field.key)}
                aria-label={`${t.remove}: ${field.label}`}
                className="inline-flex min-h-8 items-center gap-1 rounded-lg border border-[#BEE8E3] bg-[#D7F3F0] px-2.5 text-xs text-[#116C68]"
              >
                {field.label}
                <X size={13} />
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Visible building tabs */}
      <div className="flex overflow-x-auto border-b border-[#E5E9EC]">
        {buildings.map((building) => {
          const active = building.id === activeBuilding;

          return (
            <button
              key={building.id}
              type="button"
              onClick={() => onBuildingChange(building.id)}
              aria-pressed={active}
              className={`relative min-h-12 flex-1 whitespace-nowrap px-4 text-sm font-bold transition-colors ${active
                ? "text-[#20AAA6]"
                : "text-[#929AAB] hover:text-[#20AAA6]"
                }`}
            >
              {getText(building.label, locale) || building.name}

              {active && (
                <span className="absolute inset-x-0 bottom-0 h-[3px] rounded-full bg-[#20AAA6]" />
              )}
            </button>
          );
        })}
      </div>

      {/* Filter Modal */}
      <Modal
        open={open}
        onClose={closeModal}
        locale={locale}
        title={t.title}
        size="xl"
        className="!max-w-[1050px]"
      >
        <div className="space-y-8">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 md:gap-10">
            {/* Primary column */}
            <div className="min-w-0 space-y-7 md:border-e md:border-[#E5E9EC] md:pe-8">
              <FilterChoice
                label={t.building}
                value={draftBuilding}
                onChange={setDraftBuilding}
                options={[
                  { value: "", label: t.all },
                  ...buildings.map((building) => ({
                    value: building.id,
                    label: getText(building.label, locale),
                  })),
                ]}
              />

              {filterSchema.primary.map((field) => (
                <FilterField
                  key={field.key}
                  field={field}
                  filters={filters}
                  onChange={updateFilter}
                  locale={locale}
                  t={t}
                />
              ))}
            </div>

            {/* Secondary column */}
            <div className="min-w-0 space-y-7">
              {filterSchema.secondary.map((field) => (
                <FilterField
                  key={field.key}
                  field={field}
                  filters={filters}
                  onChange={updateFilter}
                  locale={locale}
                  t={t}
                />
              ))}
            </div>
          </div>

          {error && (
            <p role="alert" className="text-sm font-medium text-red-600">
              {error}
            </p>
          )}

          {/* Modal actions */}
          <div className="grid grid-cols-1 gap-3 border-t border-[#E5E9EC] pt-5 sm:grid-cols-2">
            <button
              type="button"
              onClick={applyFilters}
              className="flex min-h-12 items-center justify-center rounded-xl bg-gradient-to-l from-[#08C4BC] to-[#20AAA6] px-5 text-sm font-bold text-white transition hover:brightness-95"
            >
              {previewCount} {t.available} — {t.apply}
            </button>

            <button
              type="button"
              onClick={resetModalDraft}
              className="flex min-h-12 items-center justify-center gap-2 rounded-xl border border-[#20AAA6] bg-white px-5 text-sm font-bold text-[#20AAA6] transition hover:bg-[#EAF9F7]"
            >
              <RotateCcw size={18} />
              {t.reset}
            </button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
