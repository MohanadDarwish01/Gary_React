
import { ArrowLeft, ArrowRight } from "lucide-react";

import {
  localized,
  formatInventoryPrice,
} from "@/lib/inventory-formatters";
import { InventoryCardLayout } from "../../../../components/cards/inventory-card-layout";

export function OfferingUnitCard({
  unit,
  locale = "ar",
  onReserve,
  className = "",
}) {
  const isArabic = locale === "ar";
  const Arrow = isArabic ? ArrowLeft : ArrowRight;

  const available = unit.isAvailable === true;

  const labels = isArabic
    ? {
        badge: "متاح حالياً",
        unavailable: "غير متاح",
        area: "المساحة",
        floor: "الدور",
        startingPrice: "سعر الوحدة",
        deposit: "مقدم الحجز",
        reserve: "احجز الآن",
        currency: "EGP",
      }
    : {
        badge: "Available",
        unavailable: "Unavailable",
        area: "Area",
        floor: "Floor",
        startingPrice: "Unit Price",
        deposit: "Booking Deposit",
        reserve: "Reserve Now",
        currency: "EGP",
      };

  return (
    <InventoryCardLayout
      locale={locale}
      className={className}
      image={unit.image}
      imageAlt={localized(unit.title, locale) || unit.code}
      code={unit.code}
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
          onClick={() => onReserve?.(unit)}
          className="flex min-h-9 w-full items-center justify-center gap-1.5 rounded-lg bg-gradient-to-l from-[#20AAA6] to-[#08C4BC] px-2 text-[11px] font-bold text-white transition hover:brightness-95 disabled:cursor-not-allowed disabled:opacity-50"
        >
          {labels.reserve}
          <Arrow size={14} />
        </button>
      }
    >
      <div className="space-y-1.5">
        <p className="truncate text-[10px] text-[#929AAB]">
          {localized(unit.unitType, locale)}
          {unit.area != null && ` · ${unit.area} m²`}
          {unit.floor != null && ` · ${labels.floor} ${unit.floor}`}
        </p>

        <div className="flex flex-wrap items-baseline justify-between gap-1">
          <span className="text-[10px] text-[#929AAB]">
            {labels.startingPrice}
          </span>

          <strong dir="ltr" className="text-[11px] text-[#20AAA6]">
            {formatInventoryPrice(unit.price)} {labels.currency}
          </strong>
        </div>

        <div className="flex flex-wrap items-baseline justify-between gap-1">
          <span className="text-[10px] text-[#929AAB]">
            {labels.deposit}
          </span>

          <strong dir="ltr" className="text-[11px] text-[#20AAA6]">
            {formatInventoryPrice(unit.reservationDeposit)}{" "}
            {labels.currency}
          </strong>
        </div>
      </div>
    </InventoryCardLayout>
  );
}
