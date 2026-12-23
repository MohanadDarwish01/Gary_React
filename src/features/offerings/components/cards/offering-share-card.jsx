
import { ArrowLeft, ArrowRight } from "lucide-react";

import {
  localized,
  formatInventoryPrice,
} from "@/lib/inventory-formatters";
import { InventoryCardLayout } from "../../../../components/cards/inventory-card-layout";

export function OfferingShareCard({
  share,
  locale = "ar",
  onReserve,
  className = "",
}) {
  const isArabic = locale === "ar";
  const Arrow = isArabic ? ArrowLeft : ArrowRight;

  const availableShares = Math.max(
    0,
    Number(share.availableShares) || 0
  );

  const available = availableShares > 0;

  const labels = isArabic
    ? {
        badge: "متاح حالياً",
        unavailable: "نفدت الحصص",
        sharePrice: "سعر الحصة",
        deposit: "مقدم الحجز",
        shares: "حصة متاحة",
        reserve: "احجز الآن",
        currency: "EGP",
      }
    : {
        badge: "Available",
        unavailable: "Sold Out",
        sharePrice: "Share Price",
        deposit: "Reservation Deposit",
        shares: "Shares Available",
        reserve: "Reserve Now",
        currency: "EGP",
      };

  return (
    <InventoryCardLayout
      locale={locale}
      className={className}
      image={share.image}
      imageAlt={localized(share.title, locale) || share.code}
      code={share.code}
      badge={
        <span
          className={`rounded-full px-2 py-1 text-[9px] font-bold ${
            available
              ? "bg-[#62AD24] text-white"
              : "bg-gray-100 text-gray-500"
          }`}
        >
          {available ? labels.badge : labels.unavailable}
        </span>
      }
      action={
        <button
          type="button"
          disabled={!available || !onReserve}
          onClick={() => onReserve?.(share)}
          className="flex min-h-9 w-full items-center justify-center gap-1.5 rounded-lg bg-gradient-to-l from-[#20AAA6] to-[#08C4BC] px-2 text-[11px] font-bold text-white transition hover:brightness-95 disabled:cursor-not-allowed disabled:opacity-50"
        >
          {labels.reserve}
          <Arrow size={14} />
        </button>
      }
    >
      <div className="space-y-1.5">
        <p className="truncate text-[10px] text-[#929AAB]">
          {localized(share.unitType, locale)}
          {share.area != null && ` · ${share.area} m²`}
        </p>

        <div className="flex flex-wrap justify-between gap-1 text-[10px]">
          <span className="text-[#929AAB]">
            {labels.sharePrice}
          </span>

          <strong dir="ltr" className="text-[#20AAA6]">
            {formatInventoryPrice(share.price)} EGP
          </strong>
        </div>

        <div className="flex flex-wrap justify-between gap-1 text-[10px]">
          <span className="text-[#929AAB]">
            {labels.deposit}
          </span>

          <strong dir="ltr" className="text-[#20AAA6]">
            {formatInventoryPrice(share.reservationDeposit)} EGP
          </strong>
        </div>

        <div className="flex items-center justify-between gap-2 rounded-lg bg-[#FFF4E7] px-2 py-1.5">
          <span className="text-[10px] font-medium text-[#B87822]">
            {labels.shares}
          </span>

          <strong className="text-[12px] text-[#A76720]">
            {availableShares}
          </strong>
        </div>
      </div>
    </InventoryCardLayout>
  );
}
