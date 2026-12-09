
const names = [
  {
    ar: "كمبوند رونق الأشجار",
    en: "Ronaq Al Ashjar Compound",
  },
  {
    ar: "قطعة 81 — بيت الوطن",
    en: "Plot 81 — Beit Al Watan",
  },
  {
    ar: "كمبوند لايك فيو",
    en: "Lake View Compound",
  },
];

export const offerings = Array.from(
  { length: 12 },
  (_, index) => {
    const investment = index % 3 !== 2;

    return {
      id: index + 1,
      slug: `offering-${index + 1}`,
      title: names[index % names.length],
      location: {
        ar: "القاهرة الجديدة",
        en: "New Cairo",
      },
      governorate: "cairo",
      city: "new-cairo",
      type: investment ? "investment" : "units",
      typeLabel: investment
        ? { ar: "استثماري", en: "Investment" }
        : { ar: "وحدات", en: "Units" },
      status: index % 4 === 0 ? "upcoming" : "open",
      statusLabel:
        index % 4 === 0
          ? { ar: "قريباً", en: "Upcoming" }
          : { ar: "متاح الآن", en: "Open" },
      image: `/assets/images/projects/project-${(index % 3) + 1}.jpg`,
      startingPrice: 500000,
      deposit: 50000,
      availableUnits: 20 + index * 3,
    };
  }
);
