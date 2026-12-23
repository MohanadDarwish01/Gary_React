
/**
 * JARY — Offerings Mock Details
 *
 * Independent from General Units / nearbyUnits.
 *
 * 10 offerings:
 * - 4 Units offerings
 * - 6 Investment offerings
 *
 * All prices, availability, payment plans, property
 * specifications and descriptions are DEMO DATA.
 */

// -----------------------------------------------------
// Buildings
// -----------------------------------------------------

const BUILDINGS = [
  { id: "A", label: { ar: "المبنى A", en: "Building A" } },
  { id: "B", label: { ar: "المبنى B", en: "Building B" } },
  { id: "C", label: { ar: "المبنى C", en: "Building C" } },
];

// -----------------------------------------------------
// Locations — approximate demo coordinates
// -----------------------------------------------------

const LOCATIONS = {
  newCairo: {
    name: { ar: "القاهرة الجديدة", en: "New Cairo" },
    latitude: 30.0286,
    longitude: 31.4913,
    isApproximate: true,
    previewImage: null,
  },

  nasrCity: {
    name: { ar: "مدينة نصر", en: "Nasr City" },
    latitude: 30.0566,
    longitude: 31.3301,
    isApproximate: true,
    previewImage: null,
  },

  zayed: {
    name: { ar: "الشيخ زايد", en: "Sheikh Zayed" },
    latitude: 30.0477,
    longitude: 30.976,
    isApproximate: true,
    previewImage: null,
  },

  october: {
    name: { ar: "مدينة 6 أكتوبر", en: "6th of October" },
    latitude: 29.9285,
    longitude: 30.9188,
    isApproximate: true,
    previewImage: null,
  },
};

// -----------------------------------------------------
// Developers
// -----------------------------------------------------


const DEVELOPERS = {
  jary: {
    id: 1,
    name: {
      ar: "جاري للتطوير العقاري",
      en: "JARY Development",
    },
    shortName: "JARY",
    logo: null,
    location: {
      ar: "القاهرة الجديدة، التجمع الخامس",
      en: "New Cairo, Fifth Settlement",
    },
    description: {
      ar: "مشروعات سكنية عصرية تضم وحدات متنوعة ومساحات مختلفة لتناسب احتياجات العملاء.",
      en: "Contemporary residential projects with a variety of unit types and layouts.",
    },
  },

  palmHills: {
    id: 2,
    name: {
      ar: "بالم هيلز",
      en: "Palm Hills",
    },
    shortName: "PH",
    logo: null,
    location: {
      ar: "الشيخ زايد، الجيزة",
      en: "Sheikh Zayed, Giza",
    },
    description: {
      ar: "مجموعة من المشروعات السكنية ذات التصميم العصري والمساحات المتنوعة.",
      en: "Residential developments featuring modern design and diverse layouts.",
    },
  },

  emaar: {
    id: 3,
    name: {
      ar: "إعمار مصر",
      en: "Emaar Misr",
    },
    shortName: "EMAAR",
    logo: null,
    location: {
      ar: "القاهرة الجديدة",
      en: "New Cairo",
    },
    description: {
      ar: "تجربة سكنية متكاملة تجمع بين التصميم الحديث والمساحات المفتوحة.",
      en: "Integrated residential living combining modern architecture and open spaces.",
    },
  },

  mountainView: {
    id: 4,
    name: {
      ar: "ماونتن فيو",
      en: "Mountain View",
    },
    shortName: "MV",
    logo: null,
    location: {
      ar: "مدينة 6 أكتوبر",
      en: "6th of October City",
    },
    description: {
      ar: "مشروعات سكنية بمساحات مختلفة وبيئة معيشية تعتمد على التصميم العصري.",
      en: "Residential projects offering varied spaces and contemporary living environments.",
    },
  },

  ora: {
    id: 5,
    name: {
      ar: "أورا للتطوير العقاري",
      en: "ORA Developers",
    },
    shortName: "ORA",
    logo: null,
    location: {
      ar: "الشيخ زايد",
      en: "Sheikh Zayed",
    },
    description: {
      ar: "مجموعة من الوحدات السكنية بتصميمات حديثة ومساحات تناسب أنماط الحياة المختلفة.",
      en: "Modern residential units with flexible layouts for different lifestyles.",
    },
  },

  hassanAllam: {
    id: 6,
    name: {
      ar: "حسن علام",
      en: "Hassan Allam",
    },
    shortName: "HA",
    logo: null,
    location: {
      ar: "القاهرة الجديدة",
      en: "New Cairo",
    },
    description: {
      ar: "مشروعات عقارية تجمع بين التصميم الحديث وتنوع الوحدات والمساحات.",
      en: "Real estate developments combining modern design with a range of unit sizes.",
    },
  },
};


// -----------------------------------------------------
// Offering-specific image references
// -----------------------------------------------------

const PROPERTY_IMAGES = [
  "/assets/images/units/unit-1.jpg",
  "/assets/images/units/unit-2.jpg",
  "/assets/images/units/unit-3.jpg",
  "/assets/images/units/unit-4.jpg",
  "/assets/images/units/unit-5.jpg",
];

function getPropertyImages(position, count = 4) {
  return Array.from({ length: count }, (_, index) => {
    const imageIndex =
      (position + index) % PROPERTY_IMAGES.length;

    return PROPERTY_IMAGES[imageIndex];
  });
}

// -----------------------------------------------------
// Property types
// -----------------------------------------------------

const UNIT_TYPES = [
  { ar: "شقة", en: "Apartment" },
  { ar: "دوبلكس", en: "Duplex" },
  { ar: "شقة", en: "Apartment" },
  { ar: "فيلا", en: "Villa" },
  { ar: "شقة", en: "Apartment" },
  { ar: "دوبلكس", en: "Duplex" },
];

// -----------------------------------------------------
// Demo property descriptions
// -----------------------------------------------------

const DESCRIPTIONS = [
  {
    ar: "شقة فاخرة بإطلالة بانورامية، تتميز بتصميم عصري ومساحات داخلية مريحة وتوزيع عملي للغرف.",
    en: "A luxury apartment with panoramic views, modern interiors, comfortable spaces and a practical room layout.",
  },
  {
    ar: "وحدة سكنية بتصميم أنيق، تضم مساحات معيشة واسعة وتشطيبات عصرية مناسبة للحياة اليومية.",
    en: "An elegant residential property featuring spacious living areas and contemporary finishes.",
  },
  {
    ar: "شقة مميزة بتقسيم داخلي عملي وإضاءة طبيعية، مع مساحات مناسبة للعائلات.",
    en: "A premium apartment with practical interior planning, natural lighting and family-friendly spaces.",
  },
  {
    ar: "فيلا عصرية بمساحات واسعة وتوزيع داخلي يوفر الخصوصية والراحة.",
    en: "A contemporary villa with generous spaces and a layout designed for comfort and privacy.",
  },
  {
    ar: "وحدة سكنية تجمع بين التصميم الحديث والاستغلال الجيد للمساحات.",
    en: "A modern residential unit combining contemporary design with efficient use of space.",
  },
  {
    ar: "دوبلكس فاخر بتصميم مميز ومساحات متعددة الاستخدامات تناسب أسلوب الحياة العصري.",
    en: "A luxury duplex featuring versatile spaces and a distinctive contemporary design.",
  },
];

// -----------------------------------------------------
// Demo property features
// -----------------------------------------------------

const PROPERTY_FEATURES = [
  {
    id: "parking",
    label: {
      ar: "جراج خاص",
      en: "Private Parking",
    },
    available: true,
  },
  {
    id: "security",
    label: {
      ar: "أمن وحراسة",
      en: "Security",
    },
    available: true,
  },
  {
    id: "elevator",
    label: {
      ar: "مصعد",
      en: "Elevator",
    },
    available: true,
  },
  {
    id: "balcony",
    label: {
      ar: "بلكونة",
      en: "Balcony",
    },
    available: true,
  },
  {
    id: "modern-design",
    label: {
      ar: "تصميم عصري",
      en: "Modern Design",
    },
    available: true,
  },
  {
    id: "near-services",
    label: {
      ar: "بالقرب من الخدمات",
      en: "Near Essential Services",
    },
    available: true,
  },
];

// -----------------------------------------------------
// Demo payment plans — units only
// These are illustrative, interest-free calculations.
// -----------------------------------------------------

function createPaymentPlans(unitId, price) {
  return [
    {
      id: `${unitId}-plan-1`,

      title: {
        ar: "خطة الدفع الأولى",
        en: "First Payment Plan",
      },

      description: {
        ar: "مقدم 20% وتقسيط على 5 سنوات",
        en: "20% down payment over 5 years",
      },

      downPayment: Math.round(price * 0.2),

      monthlyInstallment: Number(
        ((price * 0.8) / 60).toFixed(2)
      ),

      duration: {
        ar: "5 سنوات",
        en: "5 Years",
      },

      durationMonths: 60,
      totalPrice: price,
    },

    {
      id: `${unitId}-plan-2`,

      title: {
        ar: "خطة الدفع الثانية",
        en: "Second Payment Plan",
      },

      description: {
        ar: "مقدم 30% وتقسيط على 7 سنوات",
        en: "30% down payment over 7 years",
      },

      downPayment: Math.round(price * 0.3),

      monthlyInstallment: Number(
        ((price * 0.7) / 84).toFixed(2)
      ),

      duration: {
        ar: "7 سنوات",
        en: "7 Years",
      },

      durationMonths: 84,
      totalPrice: price,
    },
  ];
}

// -----------------------------------------------------
// Demo contract terms
// -----------------------------------------------------

function createContractTerms() {
  return [
    {
      ar: "يتم تأكيد تفاصيل الوحدة والسعر النهائي قبل توقيع العقد.",
      en: "Property details and the final price are confirmed before signing the contract.",
    },
    {
      ar: "تخضع جميع شروط الدفع والتعاقد للموافقة النهائية من الجهة المسؤولة.",
      en: "Payment and contract terms are subject to final approval by the responsible party.",
    },
    {
      ar: "هذه البيانات تجريبية لغرض عرض التصميم فقط وليست عرضًا تعاقديًا.",
      en: "These details are for design demonstration only and do not constitute a contractual offer.",
    },
  ];
}

// -----------------------------------------------------
// Inventory generator
// -----------------------------------------------------

function createInventory({
  offeringId,
  type,
  basePrice,
  deposit,
  image = null,
}) {
  const units = [];
  const shares = [];

  const areas = [180, 165, 145, 200, 175, 220];

  BUILDINGS.forEach((building, buildingIndex) => {
    for (let index = 0; index < 2; index++) {
      const position = buildingIndex * 2 + index;

      const number = 101 + position;
      const id = offeringId * 100 + position + 1;

      const code = `${building.id}-${number}`;

      const price = basePrice + position * 75000;

      const images = getPropertyImages(
        (offeringId - 1 + position) %
          PROPERTY_IMAGES.length
      );

      const common = {
        id,
        code,

        buildingId: building.id,

        title: {
          ar: `وحدة ${code}`,
          en: `Unit ${code}`,
        },

        image: image ?? images[0],
        images,

        price,
        reservationDeposit: deposit,
        currency: "EGP",

        area: areas[position],
        floor: index + 1,

        bedrooms: position % 2 === 0 ? 3 : 2,
        bathrooms: position % 2 === 0 ? 2 : 3,

        unitType: UNIT_TYPES[position],

        deliveryDate: "2029-12-01",

        description: DESCRIPTIONS[position],

        features: PROPERTY_FEATURES.map((feature) => ({
          ...feature,
          label: { ...feature.label },
        })),

        paymentPlans:
          type === "units"
            ? createPaymentPlans(id, price)
            : [],

        contractTerms: createContractTerms(),

        // Add a verified video URL when available.
        tourVideo: null,
      };

      if (type === "units") {
        units.push({
          ...common,

          isAvailable: position !== 5,
        });
      }

      if (type === "investment") {
        const totalShares = 20;

        shares.push({
          ...common,

          isAvailable: position !== 5,

          totalShares,

          availableShares:
            position === 5 ? 0 : 15 - position,

          // Demo price per investment share.
          sharePrice: Math.round(price / totalShares),
        });
      }
    }
  });

  return { units, shares };
}

// -----------------------------------------------------
// Offering seed data
// -----------------------------------------------------

const offeringSeeds = [
  {
    id: 1,
    slug: "beit-al-watan-f81",
    title: {
      ar: "بيت الوطن F81",
      en: "Beit Al Watan F81",
    },
    type: "units",
    status: "open",
    location: LOCATIONS.newCairo,
    governorate: "cairo",
    city: "new-cairo",
    developer: DEVELOPERS.jary,
    startingPrice: 2000000,
    reservationDeposit: 50000,
    images: getPropertyImages(0),
  },

  {
    id: 2,
    slug: "beit-al-watan-investment",
    title: {
      ar: "فرص استثمارية في بيت الوطن",
      en: "Beit Al Watan Investment",
    },
    type: "investment",
    status: "open",
    location: LOCATIONS.newCairo,
    governorate: "cairo",
    city: "new-cairo",
    developer: DEVELOPERS.jary,
    startingPrice: 2000000,
    reservationDeposit: 300,
    images: getPropertyImages(1),
  },

  {
    id: 3,
    slug: "palm-hills-investment",
    title: {
      ar: "فرص استثمارية في بالم هيلز",
      en: "Palm Hills Investment",
    },
    type: "investment",
    status: "open",
    location: LOCATIONS.zayed,
    governorate: "giza",
    city: "sheikh-zayed",
    developer: DEVELOPERS.palmHills,
    startingPrice: 3200000,
    reservationDeposit: 10000,
    images: getPropertyImages(2),
  },

  {
    id: 4,
    slug: "emaar-residences",
    title: {
      ar: "وحدات إعمار السكنية",
      en: "Emaar Residences",
    },
    type: "units",
    status: "upcoming",
    location: LOCATIONS.newCairo,
    governorate: "cairo",
    city: "new-cairo",
    developer: DEVELOPERS.emaar,
    startingPrice: 4500000,
    reservationDeposit: 100000,
    images: getPropertyImages(3),
  },

  {
    id: 5,
    slug: "mountain-view-investment",
    title: {
      ar: "استثمار ماونتن فيو",
      en: "Mountain View Investment",
    },
    type: "investment",
    status: "open",
    location: LOCATIONS.october,
    governorate: "giza",
    city: "6-october",
    developer: DEVELOPERS.mountainView,
    startingPrice: 2800000,
    reservationDeposit: 15000,
    images: getPropertyImages(4),
  },

  {
    id: 6,
    slug: "ora-residential-units",
    title: {
      ar: "وحدات أورا السكنية",
      en: "ORA Residential Units",
    },
    type: "units",
    status: "open",
    location: LOCATIONS.zayed,
    governorate: "giza",
    city: "sheikh-zayed",
    developer: DEVELOPERS.ora,
    startingPrice: 3900000,
    reservationDeposit: 75000,
    images: getPropertyImages(0),
  },

  {
    id: 7,
    slug: "hassan-allam-investment",
    title: {
      ar: "فرص حسن علام الاستثمارية",
      en: "Hassan Allam Investment",
    },
    type: "investment",
    status: "upcoming",
    location: LOCATIONS.newCairo,
    governorate: "cairo",
    city: "new-cairo",
    developer: DEVELOPERS.hassanAllam,
    startingPrice: 3500000,
    reservationDeposit: 20000,
    images: getPropertyImages(1),
  },

  {
    id: 8,
    slug: "nasr-city-investment",
    title: {
      ar: "استثمار مدينة نصر",
      en: "Nasr City Investment",
    },
    type: "investment",
    status: "open",
    location: LOCATIONS.nasrCity,
    governorate: "cairo",
    city: "nasr-city",
    developer: DEVELOPERS.jary,
    startingPrice: 1700000,
    reservationDeposit: 5000,
    images: getPropertyImages(2),
  },

  {
    id: 9,
    slug: "october-gardens-units",
    title: {
      ar: "وحدات حدائق أكتوبر",
      en: "October Gardens Units",
    },
    type: "units",
    status: "upcoming",
    location: LOCATIONS.october,
    governorate: "giza",
    city: "6-october",
    developer: DEVELOPERS.jary,
    startingPrice: 1600000,
    reservationDeposit: 40000,
    images: getPropertyImages(3),
  },

  {
    id: 10,
    slug: "zayed-investment-opportunities",
    title: {
      ar: "فرص الشيخ زايد الاستثمارية",
      en: "Zayed Investment Opportunities",
    },
    type: "investment",
    status: "closed",
    location: LOCATIONS.zayed,
    governorate: "giza",
    city: "sheikh-zayed",
    developer: DEVELOPERS.jary,
    startingPrice: 4200000,
    reservationDeposit: 25000,
    images: getPropertyImages(4),
  },
];

// -----------------------------------------------------
// Final offering details
// -----------------------------------------------------

export const offeringDetails = offeringSeeds.map((seed) => {
  const inventory = createInventory({
    offeringId: seed.id,
    type: seed.type,
    basePrice: seed.startingPrice,
    deposit: seed.reservationDeposit,
    image: seed.images[0] ?? null,
  });

  const canReserve = seed.status === "open";

  const items =
    seed.type === "investment"
      ? inventory.shares
      : inventory.units;

  const availableCount = !canReserve
    ? 0
    : seed.type === "investment"
      ? items.reduce(
          (total, item) =>
            total + (item.availableShares ?? 0),
          0
        )
      : items.filter((item) => item.isAvailable).length;

  return {
    ...seed,

    currency: "EGP",

    image: seed.images[0] ?? null,

    deposit: seed.reservationDeposit,

    buildings: BUILDINGS,

    inventory,

    canReserve,
    availableCount,

    reservationEndsAt: null,
    totalReservations: null,
    reservedCount: null,
  };
});

// -----------------------------------------------------
// Helpers
// -----------------------------------------------------

export function getOfferingBySlug(slug) {
  return (
    offeringDetails.find(
      (offering) => offering.slug === slug
    ) ?? null
  );
}
