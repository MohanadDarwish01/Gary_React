
import { PromotionCard } from "@/components/cards/promotion-card";

export function PromotionsSection({
  locale = "ar",
  promotions = [],
  className = "",
}) {
  if (!promotions.length) return null;

  return (
    <section
      aria-label={
        locale === "ar"
          ? "عروض وفرص جاري العقارية"
          : "JARY Real Estate Promotions"
      }
      className={`grid grid-cols-1 gap-2 ${className}`}
    >
      {promotions.map((promotion) => (
        <PromotionCard
          key={promotion.id}
          promotion={promotion}
          locale={locale}
        />
      ))}
    </section>
  );
}
