
import { Carousel } from "@/components/ui/carousel";
import { SectionHeading } from "@/components/ui/section-heading";
import { UnitCard } from "@/features/units/components/unit-card";

export function UnitsSection({
  locale = "ar",
  units = [],
  filter = "all",
  title,
  layout = "carousel",
  visibleItems = 3,
  showViewAll = true,
  viewAllHref,
  className = "",
}) {
  const isArabic = locale === "ar";

  const filteredUnits = units.filter((unit) => {
    switch (filter) {
      case "exchange":
        return unit.isExchange === true;

      case "sale":
        return unit.isForSale === true;

      case "installments":
        return unit.installments === true;

      case "all":
      default:
        return true;
    }
  });

  const titles = {
    all: isArabic ? "جميع الوحدات" : "All Units",
    nearby: isArabic ? "الوحدات القريبة" : "Nearby Units",
    exchange: isArabic ? "متاح للبدل" : "Available for Exchange",
    sale: isArabic ? "وحدات للبيع" : "Units for Sale",
    installments: isArabic ? "متاح للتقسيط" : "Installments Available",
  };

  const sectionTitle = title ?? titles[filter] ?? titles.all;

  if (!filteredUnits.length) return null;

  return (
    <section className={`min-w-0 ${className}`}>
      <SectionHeading
        locale={locale}
        title={sectionTitle}
        showAction={showViewAll}
        href={
          viewAllHref ??
          `/${locale}/units${
            filter !== "all" ? `?filter=${filter}` : ""
          }`
        }
      />

      {layout === "carousel" ? (
        <Carousel
          locale={locale}
          mobileItems={1.15}
          tabletItems={2}
          desktopItems={visibleItems}
          gap={14}
          ariaLabel={sectionTitle}
          showArrows={filteredUnits.length > 1}
        >
          {filteredUnits.map((unit) => (
            <UnitCard
              key={unit.id}
              unit={unit}
              locale={locale}
            />
          ))}
        </Carousel>
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {filteredUnits.map((unit) => (
            <UnitCard
              key={unit.id}
              unit={unit}
              locale={locale}
            />
          ))}
        </div>
      )}
    </section>
  );
}
