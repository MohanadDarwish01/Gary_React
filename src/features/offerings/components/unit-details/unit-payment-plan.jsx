
"use client";

import { useState } from "react";
import { CalendarDays, Wallet, CheckCircle2 } from "lucide-react";

const translations = {
  ar: {
    title: "خطط الدفع",
    empty: "لا توجد خطط دفع متاحة حاليًا.",
    downPayment: "المقدم",
    monthlyInstallment: "القسط الشهري",
    duration: "مدة التقسيط",
    totalPrice: "إجمالي السعر",
    selectPlan: "عرض الخطة",
    selectedPlan: "الخطة المختارة",
    notAvailable: "غير محدد",
  },
  en: {
    title: "Payment Plans",
    empty: "No payment plans are available yet.",
    downPayment: "Down Payment",
    monthlyInstallment: "Monthly Installment",
    duration: "Installment Duration",
    totalPrice: "Total Price",
    selectPlan: "View Plan",
    selectedPlan: "Selected Plan",
    notAvailable: "Not specified",
  },
};

function localized(value, locale) {
  if (typeof value === "string") return value;

  return value?.[locale] ?? value?.ar ?? "";
}

function formatMoney(value, currency = "EGP") {
  if (value == null || !Number.isFinite(Number(value))) {
    return "—";
  }

  const formatted = new Intl.NumberFormat("en-EG", {
    maximumFractionDigits: 2,
  }).format(Number(value));

  return `${formatted} ${currency}`;
}

function PlanDetail({ icon: Icon, label, value }) {
  return (
    <div className="flex items-center gap-3 rounded-xl bg-[#F5FAF9] p-4">
      <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-[#E4F6F3] text-[#20AAA6]">
        <Icon size={20} />
      </div>

      <div className="min-w-0">
        <p className="text-xs text-[#929AAB]">{label}</p>
        <p className="mt-1 text-sm font-bold text-[#071F1D]">
          {value}
        </p>
      </div>
    </div>
  );
}

export function UnitPaymentPlan({
  plans = [],
  currency = "EGP",
  locale = "ar",
}) {
  const t = translations[locale] ?? translations.ar;

  const validPlans = Array.isArray(plans)
    ? plans.filter((plan) => plan && typeof plan === "object")
    : [];

  const [selectedIndex, setSelectedIndex] = useState(0);

  if (!validPlans.length) {
    return (
      <div className="rounded-2xl border border-[#E7EEEC] bg-[#F9FCFB] p-6">
        <h2 className="mb-3 text-xl font-black text-[#071F1D]">
          {t.title}
        </h2>
        <p className="text-sm text-[#697C79]">{t.empty}</p>
      </div>
    );
  }

  const activeIndex = Math.min(
    selectedIndex,
    validPlans.length - 1
  );
  const selectedPlan = validPlans[activeIndex];

  const details = [
    {
      key: "downPayment",
      icon: Wallet,
      label: t.downPayment,
      value: formatMoney(selectedPlan.downPayment, currency),
    },
    {
      key: "monthlyInstallment",
      icon: CalendarDays,
      label: t.monthlyInstallment,
      value: formatMoney(
        selectedPlan.monthlyInstallment,
        currency
      ),
    },
    {
      key: "duration",
      icon: CalendarDays,
      label: t.duration,
      value: localized(selectedPlan.duration, locale) ||
        t.notAvailable,
    },
    {
      key: "totalPrice",
      icon: Wallet,
      label: t.totalPrice,
      value: formatMoney(selectedPlan.totalPrice, currency),
    },
  ];

  return (
    <section
      dir={locale === "ar" ? "rtl" : "ltr"}
      className="space-y-5"
    >
      <h2 className="text-xl font-black text-[#071F1D]">
        {t.title}
      </h2>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {validPlans.map((plan, index) => {
          const active = activeIndex === index;

          return (
            <button
              type="button"
              key={plan.id ?? index}
              onClick={() => setSelectedIndex(index)}
              aria-pressed={active}
              className={`flex items-center justify-between gap-3 rounded-2xl border p-4 text-start transition ${
                active
                  ? "border-[#20AAA6] bg-[#EAF8F6]"
                  : "border-[#E7EEEC] bg-white hover:border-[#B7DDD8]"
              }`}
            >
              <div>
                <p className="text-sm font-bold text-[#071F1D]">
                  {localized(plan.title, locale) ||
                    `${t.selectPlan} ${index + 1}`}
                </p>

                {plan.description && (
                  <p className="mt-1 text-xs text-[#697C79]">
                    {localized(plan.description, locale)}
                  </p>
                )}
              </div>

              {active && (
                <CheckCircle2
                  size={20}
                  className="shrink-0 text-[#20AAA6]"
                />
              )}
            </button>
          );
        })}
      </div>

      <div className="rounded-2xl border border-[#E7EEEC] bg-white p-5">
        <div className="mb-5 flex items-center gap-2">
          <CheckCircle2
            size={20}
            className="text-[#20AAA6]"
          />

          <h3 className="font-bold text-[#071F1D]">
            {localized(selectedPlan.title, locale) ||
              t.selectedPlan}
          </h3>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {details.map((detail) => (
            <PlanDetail
              key={detail.key}
              icon={detail.icon}
              label={detail.label}
              value={detail.value}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
