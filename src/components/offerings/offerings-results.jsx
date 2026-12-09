
import { OfferingCard } from "@/components/cards/offering-card";
import { Tabs } from "@/components/ui/tabs";

export function OfferingsResults({
  locale = "ar",
  offerings = [],
  counts = {},
  activeType = "all",
  basePath,
  searchParams = {},
}) {
  const isArabic = locale === "ar";

  const path = basePath ?? `/${locale}/offerings`;

  function tabUrl(type) {
    const params = new URLSearchParams();

    Object.entries(searchParams).forEach(([key, value]) => {
      if (typeof value === "string" && value) {
        params.set(key, value);
      }
    });

    if (type === "all") {
      params.delete("type");
    } else {
      params.set("type", type);
    }

    params.delete("page");

    const query = params.toString();

    return `${path}${query ? `?${query}` : ""}`;
  }

  const tabs = [
    {
      value: "all",
      label: isArabic ? "الكل" : "All",
      count: counts.all ?? 0,
      href: tabUrl("all"),
    },
    {
      value: "investment",
      label: isArabic ? "استثماري" : "Investment",
      count: counts.investment ?? 0,
      href: tabUrl("investment"),
    },
    {
      value: "units",
      label: isArabic ? "وحدات" : "Units",
      count: counts.units ?? 0,
      href: tabUrl("units"),
    },
  ];

  return (
    <section className="min-w-0">
      <Tabs
        items={tabs}
        value={activeType}
        ariaLabel={isArabic ? "أنواع الطروحات" : "Offering Types"}
        className="mb-6"
      />

      {offerings.length ? (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {offerings.map((offering) => (
            <OfferingCard
              key={offering.id}
              offering={offering}
              locale={locale}
            />
          ))}
        </div>
      ) : (
        <div className="rounded-2xl border border-[#E5E9EC] bg-[#FAFCFC] px-6 py-16 text-center">
          <p className="font-bold text-[#071F1D]">
            {isArabic
              ? "لا توجد طروحات مطابقة"
              : "No matching offerings"}
          </p>
          <p className="mt-2 text-sm text-[#929AAB]">
            {isArabic
              ? "جرّب تغيير معايير البحث."
              : "Try adjusting your search filters."}
          </p>
        </div>
      )}
    </section>
  );
}
