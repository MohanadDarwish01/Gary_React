
export function isUnitAvailable(unit) {
  return unit?.isAvailable === true;
}

export function getAvailableShares(share) {
  const count = share?.availableShares;

  if (
    count == null ||
    !Number.isSafeInteger(Number(count)) ||
    Number(count) < 0
  ) {
    return null;
  }

  return Number(count);
}

export function isShareAvailable(share) {
  const count = getAvailableShares(share);

  return count !== null && count > 0;
}

export function isInventoryItemAvailable(item, type) {
  if (type === "units") {
    return isUnitAvailable(item);
  }

  if (type === "investment") {
    return isShareAvailable(item);
  }

  return false;
}

export function getAvailableInventoryCount(items, type) {
  if (!Array.isArray(items)) return null;

  if (type === "units") {
    return items.filter(isUnitAvailable).length;
  }

  if (type === "investment") {
    // Unknown allocation must not be reported as zero.
    if (items.some((item) => getAvailableShares(item) === null)) {
      return null;
    }

    return items.reduce(
      (total, item) => total + getAvailableShares(item),
      0
    );
  }

  return null;
}
