
export const OFFERING_TYPES = {
  UNITS: "units",
  INVESTMENT: "investment",
};

export const offeringTypeConfig = {
  units: {
    priceKey: "startingPrice",
    depositKey: "reservationDeposit",
    inventoryKey: "units",

    labels: {
      ar: {
        price: "سعر الوحدة يبدأ من",
        deposit: "مقدم الحجز",
        inventory: "الوحدات المتاحة",
        available: "وحدة",
        action: "احجز الآن",
      },
      en: {
        price: "Unit price starts from",
        deposit: "Reservation Deposit",
        inventory: "Available Units",
        available: "Units",
        action: "Reserve Now",
      },
    },
  },

  investment: {
    priceKey: "startingPrice",
    depositKey: "reservationDeposit",
    inventoryKey: "shares",

    labels: {
      ar: {
        price: "سعر الحصة يبدأ من",
        deposit: "مقدم حجز الحصة يبدأ من",
        inventory: "الحصص المتاحة",
        available: "حصة",
        action: "احجز الآن",
      },
      en: {
        price: "Share price starts from",
        deposit: "Share reservation starts from",
        inventory: "Available Shares",
        available: "Shares",
        action: "Reserve Now",
      },
    },
  },
};

export function getOfferingConfig(type) {
  return offeringTypeConfig[type] ?? null;
}
