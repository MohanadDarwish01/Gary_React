
"use client";

import { Modal } from "@/components/ui/modal";
import { formatInventoryPrice } from "@/lib/inventory-formatters";

const translations = {
  ar: {
    title: "تفاصيل الحجز",
    unit: "الوحدة المختارة",
    share: "الحصة الاستثمارية",
    price: "السعر",
    deposit: "مقدم الحجز",
    availableShares: "الحصص المتاحة",
    currency: "EGP",
    close: "إغلاق",
    unavailable:
      "تنفيذ الحجز غير متاح حالياً. سيتم تفعيله بعد ربط نظام الحجوزات.",
  },
  en: {
    title: "Reservation Details",
    unit: "Selected Unit",
    share: "Investment Share",
    price: "Price",
    deposit: "Reservation Deposit",
    availableShares: "Available Shares",
    currency: "EGP",
    close: "Close",
    unavailable:
      "Reservations are not available yet. Booking will be enabled after backend integration.",
  },
};

function DetailRow({ label, value }) {
  return (
    <div className="flex items-center justify-between gap-4 border-b border-gray-100 py-3">
      <span className="text-sm text-[#929AAB]">
        {label}
      </span>

      <strong className="text-sm font-bold text-[#071F1D]">
        {value}
      </strong>
    </div>
  );
}

export function ReservationModal({
  open,
  onClose,
  item,
  offeringType,
  locale = "ar",
}) {
  const t = translations[locale] ?? translations.ar;
  const isInvestment = offeringType === "investment";

  return (
    <Modal
      open={open}
      onClose={onClose}
      locale={locale}
      title={t.title}
      size="md"
      footer={
        <button
          type="button"
          onClick={onClose}
          className="min-h-11 rounded-xl bg-[#071F1D] px-6 text-sm font-bold text-white transition hover:bg-[#16413D]"
        >
          {t.close}
        </button>
      }
    >
      {item && (
        <div className="space-y-4">
          <div className="rounded-2xl bg-[#EAF9F7] p-4">
            <p className="text-xs text-[#929AAB]">
              {isInvestment ? t.share : t.unit}
            </p>

            <h3
              dir="ltr"
              className="mt-2 text-xl font-black text-[#071F1D]"
            >
              {item.code}
            </h3>
          </div>

          <div>
            <DetailRow
              label={t.price}
              value={
                item.price == null
                  ? "—"
                  : `${formatInventoryPrice(item.price)} ${t.currency}`
              }
            />

            <DetailRow
              label={t.deposit}
              value={
                item.reservationDeposit == null
                  ? "—"
                  : `${formatInventoryPrice(item.reservationDeposit)} ${t.currency}`
              }
            />

            {isInvestment && (
              <DetailRow
                label={t.availableShares}
                value={item.availableShares ?? "—"}
              />
            )}
          </div>

          <p
            role="status"
            className="rounded-xl border border-[#D3EBE7] bg-[#F2FBFA] p-4 text-sm leading-7 text-[#46716E]"
          >
            {t.unavailable}
          </p>
        </div>
      )}
    </Modal>
  );
}
