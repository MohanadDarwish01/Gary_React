
export function filterOfferings(offerings, filters = {}) {
  const query = (filters.search ?? "").trim().toLowerCase();

  const min = filters.price_min
    ? Number(filters.price_min)
    : null;

  const max = filters.price_max
    ? Number(filters.price_max)
    : null;

  return offerings.filter((offering) => {
    if (query) {
      const searchable = [
        offering.title?.ar,
        offering.title?.en,
        offering.location?.ar,
        offering.location?.en,
      ].join(" ").toLowerCase();

      if (!searchable.includes(query)) return false;
    }

    if (
      filters.governorate &&
      offering.governorate !== filters.governorate
    ) {
      return false;
    }

    if (filters.city && offering.city !== filters.city) {
      return false;
    }

    if (filters.status && offering.status !== filters.status) {
      return false;
    }

    if (min !== null && offering.startingPrice < min) {
      return false;
    }

    if (max !== null && offering.startingPrice > max) {
      return false;
    }

    if (filters.type && offering.type !== filters.type) {
      return false;
    }

    return true;
  });
}
