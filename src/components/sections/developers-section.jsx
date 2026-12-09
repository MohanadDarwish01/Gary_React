
import { DeveloperCard } from "@/components/cards/developer-card";
import { Carousel } from "@/components/ui/carousel";
import { SectionHeading } from "@/components/ui/section-heading";

export function DevelopersSection({
  locale = "ar",
  developers = [],
  title,
  showViewAll = true,
  layout = "carousel",
  className = "",
}) {
  const isArabic = locale === "ar";

  const sectionTitle =
    title ?? (isArabic ? "المطورون" : "Developers");

  if (!developers.length) return null;

  return (
    <section
      aria-label={sectionTitle}
      className={`min-w-0 ${className}`}
    >
      <SectionHeading
        locale={locale}
        title={sectionTitle}
        href={
          showViewAll
            ? `/${locale}/developers`
            : undefined
        }
        showAction={showViewAll}
      />

      {layout === "carousel" ? (
        <Carousel
          locale={locale}
          mobileItems={2.5}
          tabletItems={4}
          desktopItems={6}
          gap={16}
          showArrows={false}
          ariaLabel={sectionTitle}
        >
          {developers.map((developer) => (
            <DeveloperCard
              key={developer.id}
              locale={locale}
              developer={developer}
              size="md"
              className="mx-auto"
            />
          ))}
        </Carousel>
      ) : (
        <div className="grid grid-cols-3 justify-items-center gap-5 sm:grid-cols-4 lg:grid-cols-6">
          {developers.map((developer) => (
            <DeveloperCard
              key={developer.id}
              locale={locale}
              developer={developer}
              size="md"
            />
          ))}
        </div>
      )}
    </section>
  );
}
