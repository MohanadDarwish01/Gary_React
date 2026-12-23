
import {
  isUnitAvailable,
  isShareAvailable,
} from "./inventory-availability";

export function validateReservationSelection(item, type) {
  if (!item || item.id == null) {
    return {
      valid: false,
      code: "INVALID_ITEM",
    };
  }

  if (type === "units") {
    if (!isUnitAvailable(item)) {
      return {
        valid: false,
        code: "UNIT_UNAVAILABLE",
      };
    }

    return {
      valid: true,
      code: null,
    };
  }

  if (type === "investment") {
    if (!isShareAvailable(item)) {
      return {
        valid: false,
        code: "SHARES_UNAVAILABLE",
      };
    }

    return {
      valid: true,
      code: null,
    };
  }

  return {
    valid: false,
    code: "UNSUPPORTED_TYPE",
  };
}
