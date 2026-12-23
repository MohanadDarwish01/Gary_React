
/**
 * @typedef {"units" | "investment"} OfferingType
 */

/**
 * @typedef {"open" | "upcoming" | "closed"} OfferingStatus
 */

/**
 * @typedef {Object} LocalizedText
 * @property {string} ar
 * @property {string} en
 */

/**
 * @typedef {Object} OfferingLocation
 * @property {LocalizedText} name
 * @property {number|null} latitude
 * @property {number|null} longitude
 * @property {boolean} isApproximate
 * @property {string|null} previewImage
 */

/**
 * @typedef {Object} OfferingInventoryItem
 * @property {string|number} id
 * @property {string} code
 * @property {LocalizedText} title
 * @property {string|null} buildingId
 * @property {string|null} image
 * @property {string[]} images
 * @property {number|null} price
 * @property {number|null} reservationDeposit
 * @property {number|null} area
 * @property {number|null} floor
 * @property {number|null} bedrooms
 * @property {number|null} bathrooms
 * @property {boolean} isAvailable
 */

/**
 * @typedef {OfferingInventoryItem & {
 *   deliveryDate: string|null,
 *   paymentPlans: Array,
 *   features: Array,
 *   contractTerms: Array,
 *   tourVideo: string|null
 * }} OfferingUnit
 */

/**
 * @typedef {OfferingInventoryItem & {
 *   sharePrice: number|null,
 *   totalShares: number|null,
 *   availableShares: number|null,
 *   contractTerms: Array
 * }} OfferingInvestment
 */

/**
 * @typedef {Object} OfferingDetails
 * @property {string|number} id
 * @property {string} slug
 * @property {OfferingType} type
 * @property {OfferingStatus} status
 * @property {LocalizedText} title
 * @property {OfferingLocation} location
 * @property {string} currency
 * @property {number|null} startingPrice
 * @property {number|null} reservationDeposit
 * @property {boolean} canReserve
 * @property {{units: OfferingUnit[], shares: OfferingInvestment[]}} inventory
 */

export const OFFERING_TYPES = Object.freeze({
  UNITS: "units",
  INVESTMENT: "investment",
});

export const OFFERING_STATUSES = Object.freeze({
  OPEN: "open",
  UPCOMING: "upcoming",
  CLOSED: "closed",
});
