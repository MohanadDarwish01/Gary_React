
import { offeringDetails } from "./offering-details";

const typeLabels = {
  units: {
    ar: "وحدات",
    en: "Units",
  },
  investment: {
    ar: "استثماري",
    en: "Investment",
  },
};

const statusLabels = {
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

export const offerings = offeringDetails.map((offering) => ({
  id: offering.id,
  slug: offering.slug,

  title: offering.title,

  location: offering.location.name,

  governorate: offering.governorate,
  city: offering.city,

  type: offering.type,
  typeLabel: typeLabels[offering.type],

  status: offering.status,
  statusLabel: statusLabels[offering.status],

  image: offering.images[0] ?? null,

  startingPrice: offering.startingPrice,
  deposit: offering.reservationDeposit,
  currency: offering.currency,

  availableUnits: offering.availableCount,
}));

export function getOfferingListingBySlug(slug) {
  return offerings.find((offering) => offering.slug === slug);
}
