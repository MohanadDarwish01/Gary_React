
import { Countdown } from "@/components/ui/countdown";

export function OfferingCountdown({
  offering,
  locale = "ar",
}) {
  const isArabic = locale === "ar";

  const total = offering.totalReservations ?? null;
  const reserved = offering.reservedCount ?? null;

  const hasProgress =
    Number.isFinite(total) &&
    Number.isFinite(reserved) &&
    total > 0 &&
    reserved >= 0;

  const safeReserved = hasProgress
    ? Math.min(reserved, total)
    : 0;

  const percentage = hasProgress
    ? Math.round((safeReserved / total) * 100)
    : 0;

  const remaining = hasProgress
    ? total - safeReserved
    : null;

  return (
    <Countdown
      deadline={offering.reservationEndsAt}
      locale={locale}
      title={
        isArabic
          ? "ينتهي الطرح خلال"
          : "Offering Ends In"
      }
    >
      {hasProgress && (
        <div className="space-y-3">
          <div className="flex items-center justify-between gap-3 text-xs">
            <span className="font-bold text-[#A76720]">
              {percentage}%
            </span>

            <span className="text-[#8C683E]">
              {isArabic
                ? `تم حجز ${safeReserved} من ${total}`
                : `${safeReserved} of ${total} reserved`}
            </span>
          </div>

          <div
            role="progressbar"
            aria-valuenow={safeReserved}
            aria-valuemin={0}
            aria-valuemax={total}
            aria-label={
              isArabic
                ? "نسبة الحجوزات"
                : "Reservation Progress"
            }
            className="h-2 overflow-hidden rounded-full bg-[#FBE1C2]"
          >
            <div
              className="h-full rounded-full bg-[#EB901D]"
              style={{ width: `${percentage}%` }}
            />
          </div>

          <p className="text-xs text-[#8C683E]">
            {isArabic
              ? `المتبقي ${remaining} حجز`
              : `${remaining} reservations remaining`}
          </p>
        </div>
      )}
    </Countdown>
  );
}
