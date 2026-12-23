
import {
  Check,
  CheckCircle2,
} from "lucide-react";

function localized(value, locale) {
  if (typeof value === "string") return value;

  return value?.[locale] ?? value?.ar ?? "";
}

function getFeatureLabel(feature, locale) {
  if (typeof feature === "string") {
    return feature;
  }

  return localized(
    feature?.label ?? feature?.name ?? feature?.title,
    locale
  );
}

export function PropertyFeatures({
  features = [],
  locale = "ar",
}) {
  const isArabic = locale === "ar";

  const items = Array.isArray(features)
    ? features
        .filter(
          (feature) =>
            feature != null && feature.available !== false
        )
        .map((feature) => ({
          id:
            typeof feature === "object"
              ? feature.id ?? null
              : null,
          label: getFeatureLabel(feature, locale),
        }))
        .filter((feature) => feature.label)
    : [];

  if (!items.length) return null;

  return (
    <section
      dir={isArabic ? "rtl" : "ltr"}
      className="space-y-5"
    >
      <div className="flex items-center gap-3">
        <div className="flex size-10 items-center justify-center rounded-xl bg-[#EAF8F6] text-[#20AAA6]">
          <CheckCircle2 size={22} />
        </div>

        <h2 className="text-xl font-black text-[#071F1D]">
          {isArabic
            ? "مميزات العقار"
            : "Property Features"}
        </h2>
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {items.map((feature, index) => (
          <div
            key={feature.id ?? `${feature.label}-${index}`}
            className="flex min-h-14 items-center gap-3 rounded-xl border border-[#E7EEEC] bg-white px-4 py-3"
          >
            <div className="flex size-8 shrink-0 items-center justify-center rounded-full bg-[#EAF8F6] text-[#20AAA6]">
              <Check size={17} strokeWidth={2.5} />
            </div>

            <span className="text-sm font-semibold text-[#071F1D]">
              {feature.label}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}
