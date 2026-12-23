
export const defaultInventoryFilters = {
  priceMin: "",
  priceMax: "",
  areaMin: "",
  areaMax: "",
  floor: "",
  bathrooms: "",
};

export function filterInventory(items = [], filters = {}) {
  return items.filter((item) => {
    const {
      priceMin,
      priceMax,
      areaMin,
      areaMax,
      floor,
      bathrooms,
    } = filters;

    const price = Number(item.price);
    const area = Number(item.area);

    if (priceMin !== "" && priceMin != null) {
      if (!Number.isFinite(price) || price < Number(priceMin)) {
        return false;
      }
    }

    if (priceMax !== "" && priceMax != null) {
      if (!Number.isFinite(price) || price > Number(priceMax)) {
        return false;
      }
    }

    if (areaMin !== "" && areaMin != null) {
      if (!Number.isFinite(area) || area < Number(areaMin)) {
        return false;
      }
    }

    if (areaMax !== "" && areaMax != null) {
      if (!Number.isFinite(area) || area > Number(areaMax)) {
        return false;
      }
    }

    if (floor !== "" && floor != null) {
      if (String(item.floor) !== String(floor)) return false;
    }

    if (bathrooms !== "" && bathrooms != null) {
      if (Number(item.bathrooms) !== Number(bathrooms)) {
        return false;
      }
    }

    return true;
  });
}

export function validateInventoryFilters(filters) {
  const ranges = [
    ["priceMin", "priceMax"],
    ["areaMin", "areaMax"],
  ];

  for (const [minKey, maxKey] of ranges) {
    const min = filters[minKey];
    const max = filters[maxKey];

    if (
      min !== "" &&
      max !== "" &&
      min != null &&
      max != null &&
      (
        !Number.isFinite(Number(min)) ||
        !Number.isFinite(Number(max)) ||
        Number(min) > Number(max)
      )
    ) {
      return false;
    }
  }

  return true;
}
