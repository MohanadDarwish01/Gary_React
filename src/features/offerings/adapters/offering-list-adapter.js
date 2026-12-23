
const TYPE_LABELS = {
  units: {
    ar: "وحدات",
    en: "Units",
  },
  investment: {
    ar: "استثماري",
    en: "Investment",
  },
};

const STATUS_LABELS = {
  open: {
    ar: "متاح الآن",
    en: "Open Now",
  },
  upcoming: {
    ar: "قريباً",
    en: "Upcoming",
  },
  closed: {
    ar: "مغلق",
    en: "Closed",
  },
};

function toLocalized(value) {
  if (typeof value === "string") {
    return { ar: value, en: value };
  }

  return {
    ar: value?.ar ?? "",
    en: value?.en ?? "",
  };
}

function toNumberOrNull(value) {
  if (value === null || value === undefined || value === "") {
    return null;
  }

  const number = Number(value);

  return Number.isFinite(number) ? number : null;
}

export function adaptOfferingListItem(offering) {
  if (!offering || typeof offering !== "object") {
    throw new Error("Invalid offering listing");
  }

  if (offering.id == null || !offering.slug) {
    throw new Error("Offering id and slug are required");
  }

  return {
    id: offering.id,
    slug: String(offering.slug),

    title: toLocalized(offering.title),
    location: toLocalized(offering.location),

    governorate: offering.governorate ?? null,
    city: offering.city ?? null,

    type: offering.type,
    typeLabel:
      offering.typeLabel ??
      TYPE_LABELS[offering.type] ??
      null,

    status: offering.status,
    statusLabel:
      offering.statusLabel ??
      STATUS_LABELS[offering.status] ??
      null,

    image: offering.image ?? null,

    startingPrice: toNumberOrNull(
      offering.startingPrice
    ),

    deposit: toNumberOrNull(offering.deposit),

    currency: offering.currency ?? "EGP",

    availableUnits: toNumberOrNull(
      offering.availableUnits
    ),
  };
}

export function adaptOfferingList(items = []) {
  if (!Array.isArray(items)) {
    throw new Error("Offerings list must be an array");
  }

  return items.map(adaptOfferingListItem);
}
