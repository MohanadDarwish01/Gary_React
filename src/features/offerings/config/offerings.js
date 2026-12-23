
const governorates = [
  { value: "cairo", label: { ar: "القاهرة", en: "Cairo" } },
  { value: "giza", label: { ar: "الجيزة", en: "Giza" } },
];

const cities = [
  {
    value: "new-cairo",
    parentValue: "cairo",
    label: { ar: "القاهرة الجديدة", en: "New Cairo" },
  },
  {
    value: "nasr-city",
    parentValue: "cairo",
    label: { ar: "مدينة نصر", en: "Nasr City" },
  },
  {
    value: "sheikh-zayed",
    parentValue: "giza",
    label: { ar: "الشيخ زايد", en: "Sheikh Zayed" },
  },
];

export const offeringsFilters = [
  {
    key: "governorate",
    type: "select",
    label: { ar: "المحافظة", en: "Governorate" },
    options: governorates,
  },
  {
    key: "city",
    type: "select",
    label: { ar: "المدينة", en: "City" },
    dependsOn: "governorate",
    options: cities,
  },
  {
    key: "price",
    type: "range",
    minKey: "price_min",
    maxKey: "price_max",
    label: { ar: "نطاق السعر", en: "Price Range" },
    suffix: { ar: "جنيه مصري", en: "EGP" },
    min: 0,
  },
  {
    key: "status",
    type: "select",
    label: { ar: "حالة الطرح", en: "Offering Status" },
    options: [
      { value: "upcoming", label: { ar: "قريباً", en: "Upcoming" } },
      { value: "open", label: { ar: "متاح الآن", en: "Open" } },
      { value: "closed", label: { ar: "مغلق", en: "Closed" } },
    ],
  },
];
