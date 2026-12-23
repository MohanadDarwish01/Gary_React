
import {
  ChartNoAxesColumnIncreasing,
  Coins,
  Wallet,
  Layers3,
} from "lucide-react";

const translations = {
  ar: {
    title: "تفاصيل الاستثمار",
    sharePrice: "سعر الحصة",
    totalShares: "إجمالي الحصص",
    availableShares: "الحصص المتاحة",
    deposit: "مقدم الحجز",
    empty: "لا توجد معلومات استثمارية متاحة حاليًا.",
    unavailable: "غير محدد",
  },
  en: {
    title: "Investment Details",
    sharePrice: "Share Price",
    totalShares: "Total Shares",
    availableShares: "Available Shares",
    deposit: "Reservation Deposit",
    empty: "No investment information is available yet.",
    unavailable: "Not specified",
  },
};

function formatMoney(value, currency) {
  if (value == null || !Number.isFinite(Number(value))) {
    return null;
  }

  return `${new Intl.NumberFormat("en-EG", {
    maximumFractionDigits: 2,
  }).format(Number(value))} ${currency}`;
}

function InvestmentInfoItem({ icon: Icon, label, value }) {
  return (
    <div className="rounded-2xl border border-[#E7EEEC] bg-white p-5">
      <div className="mb-4 flex size-11 items-center justify-center rounded-xl bg-[#EAF8F6] text-[#20AAA6]">
        <Icon size={22} strokeWidth={1.8} />
      </div>

      <p className="text-sm text-[#929AAB]">
        {label}
      </p>

      <p className="mt-2 text-xl font-black text-[#071F1D]">
        {value}
      </p>
    </div>
  );
}

export function InvestmentInformation({
  share,
  currency = "EGP",
  locale = "ar",
}) {
  const t = translations[locale] ?? translations.ar;

  if (!share) return null;

  const fields = [
    {
      key: "sharePrice",
      icon: Coins,
      label: t.sharePrice,
      value: formatMoney(share.sharePrice, currency),
    },
    {
      key: "totalShares",
      icon: Layers3,
      label: t.totalShares,
      value: share.totalShares,
    },
    {
      key: "availableShares",
      icon: ChartNoAxesColumnIncreasing,
      label: t.availableShares,
      value: share.availableShares,
    },
    {
      key: "deposit",
      icon: Wallet,
      label: t.deposit,
      value: formatMoney(share.reservationDeposit, currency),
    },
  ].filter(
    (field) =>
      field.value !== null &&
      field.value !== undefined
  );

  return (
    <section
      dir={locale === "ar" ? "rtl" : "ltr"}
      className="space-y-5"
    >
      <h2 className="text-xl font-black text-[#071F1D]">
        {t.title}
      </h2>

      {fields.length ? (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {fields.map((field) => (
            <InvestmentInfoItem
              key={field.key}
              icon={field.icon}
              label={field.label}
              value={field.value}
            />
          ))}
        </div>
      ) : (
        <div className="rounded-2xl border border-[#E7EEEC] bg-[#F9FCFB] p-6 text-sm text-[#697C79]">
          {t.empty}
        </div>
      )}
    </section>
  );
}
