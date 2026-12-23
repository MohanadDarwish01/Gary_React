
"use client";

import {
  MapPin,
  Maximize2,
  Circle,
} from "lucide-react";

function localized(value, locale) {
  if (typeof value === "string") return value;
  return value?.[locale] ?? value?.ar ?? "";
}

function formatMoney(value) {
  if (value == null || !Number.isFinite(Number(value))) {
    return "—";
  }

  return new Intl.NumberFormat("en-EG", {
    maximumFractionDigits: 0,
  }).format(Number(value));
}

export function PropertyPriceSummary({
  offering,
  item,
  type = "units",
  locale = "ar",
}) {
  const ar = locale === "ar";
  const isInvestment = type === "investment";

  const available =
    offering.status === "open" &&
    offering.canReserve === true &&
    (isInvestment
      ? Number(item.availableShares) > 0
      : item.isAvailable === true);

  const currency = offering.currency ?? "EGP";

  const location = localized(
    offering.location?.name,
    locale
  );

  return (
    <aside className="min-w-0 space-y-3">
      {/* Price + availability */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-baseline gap-1.5">
          <span className="text-[10px] font-medium text-[#7D8986]">
            {currency}
          </span>

          <strong
            dir="ltr"
            className="text-[27px] font-black leading-none tracking-tight text-[#20AAA6] sm:text-[30px]"
          >
            {formatMoney(item.price)}
          </strong>
        </div>

        <span
          className={`rounded-lg px-2.5 py-1.5 text-[10px] font-semibold ${
            available
              ? "bg-[#58B432] text-white"
              : "bg-[#EEF1F0] text-[#78847F]"
          }`}
        >
          {available
            ? isInvestment
              ? ar
                ? `متاح ${item.availableShares} حصة`
                : `${item.availableShares} shares`
              : ar
                ? "متاح حالياً"
                : "Available Now"
            : ar
              ? "غير متاح"
              : "Unavailable"}
        </span>
      </div>

      {/* Location and area */}
      <div className="space-y-2">
        {location && (
          <div className="flex items-center gap-1.5 text-xs font-medium text-[#20AAA6]">
            <MapPin size={16} className="shrink-0" />
            <span>{location}</span>
          </div>
        )}

        {item.area != null && (
          <div className="flex items-center gap-1.5 text-xs font-medium text-[#20AAA6]">
            <Maximize2 size={16} className="shrink-0" />
            <span>
              {item.area} {ar ? "م²" : "m²"}
            </span>
          </div>
        )}
      </div>

      {/* Divider */}
      <div className="border-t border-[#E0E6E3] pt-3">
        <div className="flex flex-wrap items-center gap-2 text-[11px]">
          <Circle
            size={10}
            fill="#20AAA6"
            className="shrink-0 text-[#20AAA6]"
          />

          <span className="text-[#929B99]">
            {isInvestment
              ? ar
                ? "مقدم حجز الحصة"
                : "Share Reservation Deposit"
              : ar
                ? "جدية الحجز"
                : "Reservation Deposit"}
          </span>

          <span className="font-semibold text-[#20AAA6]">
            <bdi>
              {formatMoney(item.reservationDeposit)}{" "}
              {currency}
            </bdi>
          </span>
        </div>
      </div>

      {/* Visual matches the reference, action is not live */}
      <button
        type="button"
        disabled
        title={
          ar
            ? "التعاقد والشراء سيتاحان بعد ربط نظام الحجوزات"
            : "Contracting and purchasing will be enabled after booking integration"
        }
        className="flex min-h-11 w-full cursor-not-allowed items-center justify-center rounded-xl bg-gradient-to-l from-[#09C9BD] to-[#25A89F] px-5 text-sm font-semibold text-white"
      >
        {isInvestment
          ? ar
            ? "اشتري الآن"
            : "Buy Now"
          : ar
            ? "تعاقد الآن"
            : "Contract Now"}
      </button>
    </aside>
  );
}
