
export const propertyDetailsTabs = {
  units: [
    {
      id: "details",
      label: {
        ar: "تفاصيل العقار",
        en: "Property Details",
      },
    },
    {
      id: "payment",
      label: {
        ar: "خطط الدفع",
        en: "Payment Plans",
      },
    },
    {
      id: "contract",
      label: {
        ar: "شروط التعاقد",
        en: "Contract Terms",
      },
    },
  ],

  investment: [
    {
      id: "details",
      label: {
        ar: "تفاصيل العقار",
        en: "Property Details",
      },
    },
    {
      id: "investment",
      label: {
        ar: "تفاصيل الاستثمار",
        en: "Investment Details",
      },
    },
    {
      id: "contract",
      label: {
        ar: "شروط التعاقد",
        en: "Contract Terms",
      },
    },
  ],
};

export function getPropertyDetailsTabs(type) {
  return propertyDetailsTabs[type] ?? [];
}
