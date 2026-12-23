
"use client";

import { SlidersHorizontal } from "lucide-react";
import { FilterField } from "./filter-field";
import { FilterActions } from "./filter-actions";

export function FilterPanel({
  fields = [],
  values = {},
  onChange,
  onApply,
  onReset,
  locale = "ar",
  title,
  className = "",
  error = "",
  showApplyButton = true,
}) {
  const isArabic = locale === "ar";

  function handleChange(key, value) {
    const next = { ...values, [key]: value };

    // Clear dependent fields when a parent selection changes.
    fields.forEach((field) => {
      if (field.dependsOn === key) {
        next[field.key] = "";
      }
    });

    onChange(next);
  }

  function handleSubmit(event) {
    event.preventDefault();
    onApply(values);
  }

  return (
    <section
      dir={isArabic ? "rtl" : "ltr"}
      aria-label={title ?? (isArabic ? "تصفية النتائج" : "Filter Results")}
      className={`min-w-0 rounded-[24px] border border-[#E7ECEC] bg-white p-5 shadow-[0_4px_24px_rgba(0,0,0,0.06)] sm:p-6 ${className}`}
    >
      <div className="mb-6 flex items-center gap-3 border-b border-gray-100 pb-5">
        <span className="flex size-10 items-center justify-center rounded-xl bg-[#E1F7F5] text-[#20AAA6]">
          <SlidersHorizontal size={20} />
        </span>

        <h2 className="text-lg font-black text-[#071F1D]">
          {title ?? (isArabic ? "تصفية النتائج" : "Filter Results")}
        </h2>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {fields.map((field) => (
          <FilterField
            key={field.key}
            field={field}
            values={values}
            onChange={handleChange}
            locale={locale}
          />
        ))}

        {error && (
          <p role="alert" className="text-sm text-red-600">
            {error}
          </p>
        )}

        <FilterActions
          applyLabel={isArabic ? "عرض النتائج" : "Show Results"}
          resetLabel={isArabic ? "إعادة تعيين" : "Reset Filters"}
          onReset={onReset}
          showApply={showApplyButton}
        />
      </form>
    </section>
  );
}
