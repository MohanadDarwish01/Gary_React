
export const defaultInventoryFilters = {
  priceMin: "",
  priceMax: "",
  areaMin: "",
  areaMax: "",
  floor: "",
  bathrooms: "",
  bedrooms: "",
  unitType: "",
  sharesBand: "",
};

function matchesCount(actual, selected) {
  if (selected === "" || selected == null) return true;
  if (actual == null) return false;

  if (selected === "5+") {
    return Number(actual) >= 5;
  }

  return Number(actual) === Number(selected);
}

function matchesSharesBand(count, band) {
  if (!band) return true;
  if (count == null) return false;

  const value = Number(count);
  if (!Number.isFinite(value)) return false;

  if (band === "1-5") return value >= 1 && value <= 5;
  if (band === "6-10") return value >= 6 && value <= 10;
  if (band === "10+") return value > 10;

  return true;
}

function matchesRange(value, min, max) {
  const hasMin = min !== "" && min != null;
  const hasMax = max !== "" && max != null;

  if (!hasMin && !hasMax) return true;
  if (value == null || !Number.isFinite(Number(value))) {
    return false;
  }

  const number = Number(value);

  return (
    (!hasMin || number >= Number(min)) &&
    (!hasMax || number <= Number(max))
  );
}

export function filterInventory(items = [], filters = {}) {
  return items.filter((item) => {
    if (
      !matchesRange(
        item.price,
        filters.priceMin,
        filters.priceMax
      )
    ) return false;

    if (
      !matchesRange(
        item.area,
        filters.areaMin,
        filters.areaMax
      )
    ) return false;

    if (
      filters.floor !== "" &&
      filters.floor != null &&
      String(item.floor) !== String(filters.floor)
    ) return false;

    if (!matchesCount(item.bedrooms, filters.bedrooms)) {
      return false;
    }

    if (!matchesCount(item.bathrooms, filters.bathrooms)) {
      return false;
    }

    if (
      filters.unitType &&
      item.unitType !== filters.unitType
    ) return false;

    if (
      !matchesSharesBand(
        item.availableShares,
        filters.sharesBand
      )
    ) return false;

    return true;
  });
}

export function validateInventoryFilters(filters) {
  for (const [minKey, maxKey] of [
    ["priceMin", "priceMax"],
    ["areaMin", "areaMax"],
  ]) {
    const min = filters[minKey];
    const max = filters[maxKey];

    for (const value of [min, max]) {
      if (
        value !== "" &&
        value != null &&
        (!Number.isFinite(Number(value)) || Number(value) < 0)
      ) {
        return false;
      }
    }

    if (
      min !== "" &&
      max !== "" &&
      min != null &&
      max != null &&
      Number(min) > Number(max)
    ) {
      return false;
    }
  }

  return true;
}
