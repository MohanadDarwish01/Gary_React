
const translated = (ar, en) => ({ ar, en });

const numberOptions = (count) =>
  Array.from({ length: count }, (_, i) => ({
    value: String(i + 1),
    label: String(i + 1),
  }));

const common = {
  floor: {
    key: "floor",
    type: "choice",
    label: translated("الدور", "Floor"),
    options: [
      { value: "0", label: translated("الأرضي", "Ground") },
      { value: "1", label: translated("الأول", "First") },
      { value: "2", label: translated("الثاني", "Second") },
      { value: "3", label: translated("الثالث", "Third") },
    ],
  },

  unitType: {
    key: "unitType",
    type: "choice",
    label: translated("نوع الوحدة", "Unit Type"),
    options: [
      { value: "penthouse", label: translated("بنتهاوس", "Penthouse") },
      { value: "studio", label: translated("استوديو", "Studio") },
      { value: "commercial", label: translated("تجاري", "Commercial") },
      { value: "duplex", label: translated("دوبلكس", "Duplex") },
    ],
  },

  area: {
    key: "area",
    type: "range",
    minKey: "areaMin",
    maxKey: "areaMax",
    label: translated("مساحة الوحدة", "Unit Area"),
    suffix: translated("م²", "m²"),
  },

  bedrooms: {
    key: "bedrooms",
    type: "choice",
    label: translated("غرف النوم", "Bedrooms"),
    options: [
      ...numberOptions(4).map((o) => ({
        ...o,
        label: translated(o.label, o.label),
      })),
      { value: "5+", label: translated("+5", "5+") },
    ],
  },

  bathrooms: {
    key: "bathrooms",
    type: "choice",
    label: translated("الحمامات", "Bathrooms"),
    options: [
      ...numberOptions(4).map((o) => ({
        ...o,
        label: translated(o.label, o.label),
      })),
      { value: "5+", label: translated("+5", "5+") },
    ],
  },

  price: {
    key: "price",
    type: "range",
    minKey: "priceMin",
    maxKey: "priceMax",
    label: translated("سعر الوحدة", "Unit Price"),
    suffix: translated("EGP", "EGP"),
  },

  sharesBand: {
    key: "sharesBand",
    type: "choice",
    label: translated("الحصص المتاحة", "Available Shares"),
    options: [
      { value: "1-5", label: translated("1–5", "1–5") },
      { value: "6-10", label: translated("6–10", "6–10") },
      { value: "10+", label: translated("أكثر من 10", "More than 10") },
    ],
  },
};

export const inventoryFilterSchemas = {
  units: {
    primary: [
      common.floor,
      common.unitType,
      common.area,
    ],
    secondary: [
      common.bedrooms,
      common.bathrooms,
      common.price,
    ],
  },

  investment: {
    primary: [
      common.floor,
      common.unitType,
      common.area,
      {
        ...common.price,
        label: translated("سعر الحصة", "Share Price"),
      },
    ],
    secondary: [
      common.sharesBand,
      common.bedrooms,
      common.bathrooms,
    ],
  },
};
