
const VALID_TYPES = ["units", "investment"];

function toNumberOrNull(value) {
  if (value === null || value === undefined || value === "") {
    return null;
  }

  const number = Number(value);

  return Number.isFinite(number) ? number : null;
}

function toLocalized(value) {
  if (typeof value === "string") {
    return {
      ar: value,
      en: value,
    };
  }

  return {
    ar: value?.ar ?? "",
    en: value?.en ?? "",
  };
}

function toStringOrNull(value) {
  if (typeof value !== "string") return null;

  const trimmed = value.trim();

  return trimmed || null;
}

function adaptLocation(location) {
  if (!location) {
    return {
      name: { ar: "", en: "" },
      latitude: null,
      longitude: null,
      isApproximate: false,
      previewImage: null,
    };
  }

  const latitude = toNumberOrNull(location.latitude);
  const longitude = toNumberOrNull(location.longitude);

  return {
    name: toLocalized(location.name),

    latitude:
      latitude !== null &&
        latitude >= -90 &&
        latitude <= 90
        ? latitude
        : null,

    longitude:
      longitude !== null &&
        longitude >= -180 &&
        longitude <= 180
        ? longitude
        : null,

    isApproximate: location.isApproximate === true,

    previewImage: location.previewImage ?? null,
  };
}

function adaptDeveloper(developer) {
  if (!developer) return null;

  return {
    ...developer,

    name: toLocalized(developer.name),
    logo: developer.logo ?? null,
  };
}

function adaptInventoryItem(item) {
  if (!item || item.id == null) {
    throw new Error("Inventory item id is required");
  }

  return {
    // Preserve future API and feature-specific fields.
    ...item,

    id: item.id,
    code: item.code ?? "",

    title: toLocalized(item.title),

    buildingId: item.buildingId ?? null,

    image: item.image ?? null,

    images: Array.isArray(item.images)
      ? item.images.filter(
        (image) =>
          typeof image === "string" &&
          image.trim().length > 0
      )
      : item.image
        ? [item.image]
        : [],

    price: toNumberOrNull(item.price),

    sharePrice: toNumberOrNull(item.sharePrice),

    reservationDeposit: toNumberOrNull(
      item.reservationDeposit
    ),

    area: toNumberOrNull(item.area),
    floor: toNumberOrNull(item.floor),
    bedrooms: toNumberOrNull(item.bedrooms),
    bathrooms: toNumberOrNull(item.bathrooms),

    unitType: toLocalized(item.unitType),

    isAvailable: item.isAvailable === true,

    availableShares: toNumberOrNull(
      item.availableShares
    ),

    totalShares: toNumberOrNull(item.totalShares),

    deliveryDate: item.deliveryDate ?? null,

    description: item.description
      ? toLocalized(item.description)
      : null,

    paymentPlans: Array.isArray(item.paymentPlans)
      ? item.paymentPlans
      : [],

    contractTerms: Array.isArray(item.contractTerms)
      ? item.contractTerms
      : [],

    tourVideo: toStringOrNull(item.tourVideo),

    features: Array.isArray(item.features)
      ? item.features
      : [],
  };
}

function adaptInventory(inventory) {
  return {
    units: Array.isArray(inventory?.units)
      ? inventory.units.map(adaptInventoryItem)
      : [],

    shares: Array.isArray(inventory?.shares)
      ? inventory.shares.map(adaptInventoryItem)
      : [],
  };
}

export function adaptOfferingDetail(offering) {
  if (!offering || typeof offering !== "object") {
    throw new Error("Invalid offering details");
  }

  if (!VALID_TYPES.includes(offering.type)) {
    throw new Error(
      `Unsupported offering type: ${offering.type}`
    );
  }

  if (offering.id == null || !offering.slug) {
    throw new Error(
      "Offering id and slug are required"
    );
  }

  const reservationEndsAt =
    typeof offering.reservationEndsAt === "string" &&
      Number.isFinite(Date.parse(offering.reservationEndsAt))
      ? offering.reservationEndsAt
      : null;

  const canReserve = offering.status === "open";

  const inventory = adaptInventory(offering.inventory);

  // Item availability is only actionable when the
  // parent offering is open.
  if (!canReserve) {
    inventory.units = inventory.units.map((unit) => ({
      ...unit,
      isAvailable: false,
    }));

    inventory.shares = inventory.shares.map((share) => ({
      ...share,
      isAvailable: false,
      availableShares: 0,
    }));
  }

  return {
    // Preserve optional offering metadata.
    ...offering,

    id: offering.id,
    slug: String(offering.slug),

    type: offering.type,
    status: offering.status ?? null,

    canReserve,

    title: toLocalized(offering.title),

    developer: adaptDeveloper(offering.developer),

    images: Array.isArray(offering.images)
      ? offering.images.filter(
        (image) =>
          typeof image === "string" &&
          image.trim().length > 0
      )
      : [],

    location: adaptLocation(offering.location),

    governorate: offering.governorate ?? null,
    city: offering.city ?? null,

    startingPrice: toNumberOrNull(
      offering.startingPrice
    ),

    reservationDeposit: toNumberOrNull(
      offering.reservationDeposit
    ),

    currency: offering.currency ?? "EGP",

    availableCount: canReserve
      ? toNumberOrNull(offering.availableCount)
      : 0,

    buildings: Array.isArray(offering.buildings)
      ? offering.buildings.map((building) => ({
        ...building,
        id: building.id,
        label: toLocalized(building.label),
      }))
      : [],

    inventory,

    reservationEndsAt,

    totalReservations: toNumberOrNull(
      offering.totalReservations
    ),

    reservedCount: toNumberOrNull(
      offering.reservedCount
    ),
  };
}
