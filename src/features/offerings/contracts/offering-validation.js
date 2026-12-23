
import {
  OFFERING_TYPES,
  OFFERING_STATUSES,
} from "./offering-types";

const validTypes = Object.values(OFFERING_TYPES);
const validStatuses = Object.values(OFFERING_STATUSES);

export function validateOfferingDetails(offering) {
  const errors = [];

  if (!offering || typeof offering !== "object") {
    return {
      valid: false,
      errors: ["Offering must be an object"],
    };
  }

  if (offering.id == null) {
    errors.push("Missing offering id");
  }

  if (
    typeof offering.slug !== "string" ||
    !offering.slug.trim()
  ) {
    errors.push("Missing offering slug");
  }

  if (!validTypes.includes(offering.type)) {
    errors.push("Invalid offering type");
  }

  if (!validStatuses.includes(offering.status)) {
    errors.push("Invalid offering status");
  }

  if (
    !offering.title ||
    typeof offering.title.ar !== "string" ||
    typeof offering.title.en !== "string"
  ) {
    errors.push("Invalid localized title");
  }

  if (
    !offering.inventory ||
    !Array.isArray(offering.inventory.units) ||
    !Array.isArray(offering.inventory.shares)
  ) {
    errors.push("Invalid inventory structure");
  }

  if (
    offering.type === OFFERING_TYPES.UNITS &&
    offering.inventory &&
    Array.isArray(offering.inventory.shares) &&
    offering.inventory.shares.length > 0
  ) {
    errors.push(
      "Units offering must not contain investment shares"
    );
  }

  if (
    offering.type === OFFERING_TYPES.INVESTMENT &&
    offering.inventory &&
    Array.isArray(offering.inventory.units) &&
    offering.inventory.units.length > 0
  ) {
    errors.push(
      "Investment offering must not contain units"
    );
  }

  if (typeof offering.canReserve !== "boolean") {
    errors.push("Invalid reservation availability");
  }

  if (
    offering.status !== OFFERING_STATUSES.OPEN &&
    offering.canReserve === true
  ) {
    errors.push(
      "Non-open offering cannot allow reservations"
    );
  }

  return {
    valid: errors.length === 0,
    errors,
  };
}
