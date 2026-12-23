
import {
  Building2,
  Layers3,
  Maximize2,
  BedDouble,
  Bath,
  Hash,
  CalendarDays,
} from "lucide-react";

const translations = {
  ar: {
    title: "معلومات العقار",
    code: "كود الوحدة",
    building: "المبنى",
    floor: "الدور",
    area: "المساحة",
    bedrooms: "غرف النوم",
    bathrooms: "الحمامات",
    delivery: "موعد التسليم",
    sqm: "م²",
  },
  en: {
    title: "Property Information",
    code: "Unit Code",
    building: "Building",
    floor: "Floor",
    area: "Area",
    bedrooms: "Bedrooms",
    bathrooms: "Bathrooms",
    delivery: "Delivery Date",
    sqm: "m²",
  },
};

function localized(value, locale) {
  if (typeof value === "string") return value;

  return value?.[locale] ?? value?.ar ?? "";
}

function PropertyInfoItem({ icon: Icon, label, value }) {
  return (
    <div className="flex items-center gap-3 rounded-2xl border border-[#E7EEEC] bg-white p-4">
      <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-[#EAF8F6] text-[#20AAA6]">
        <Icon size={21} strokeWidth={1.8} />
      </div>

      <div className="min-w-0">
        <p className="text-xs text-[#929AAB]">
          {label}
        </p>

        <p className="mt-1 break-words text-sm font-bold text-[#071F1D]">
          {value}
        </p>
      </div>
    </div>
  );
}

export function PropertyInformation({
  item,
  offering,
  locale = "ar",
}) {
  const t = translations[locale] ?? translations.ar;

  const building = offering.buildings?.find(
    (entry) =>
      String(entry.id) === String(item.buildingId)
  );

  const fields = [
    {
      key: "code",
      icon: Hash,
      label: t.code,
      value: item.code,
    },
    {
      key: "building",
      icon: Building2,
      label: t.building,
      value:
        localized(building?.label, locale) ||
        item.buildingId,
    },
    {
      key: "floor",
      icon: Layers3,
      label: t.floor,
      value: item.floor,
    },
    {
      key: "area",
      icon: Maximize2,
      label: t.area,
      value:
        item.area != null
          ? `${item.area} ${t.sqm}`
          : null,
    },
    {
      key: "bedrooms",
      icon: BedDouble,
      label: t.bedrooms,
      value: item.bedrooms,
    },
    {
      key: "bathrooms",
      icon: Bath,
      label: t.bathrooms,
      value: item.bathrooms,
    },
    {
      key: "delivery",
      icon: CalendarDays,
      label: t.delivery,
      value: item.deliveryDate,
    },
  ].filter(
    (field) =>
      field.value !== null &&
      field.value !== undefined &&
      field.value !== ""
  );

  if (fields.length === 0) return null;

  return (
    <section className="space-y-4">
      <h2 className="text-xl font-black text-[#071F1D]">
        {t.title}
      </h2>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {fields.map((field) => (
          <PropertyInfoItem
            key={field.key}
            icon={field.icon}
            label={field.label}
            value={field.value}
          />
        ))}
      </div>
    </section>
  );
}
