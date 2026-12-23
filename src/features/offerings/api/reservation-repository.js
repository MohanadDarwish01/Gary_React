
// Reservation API integration is intentionally pending.
//
// Required backend decisions:
// - Authentication and authorization
// - Reservation endpoint and HTTP method
// - Unit vs investment-share payloads
// - Share quantity validation
// - Availability and capacity checks
// - Idempotency / duplicate submission handling
// - Payment or reservation-deposit lifecycle
//
// Never treat frontend availability as authoritative.

export const reservationRepository = {
  async createReservation(request) {
    throw new Error(
      "Reservation API integration is not configured yet."
    );
  },
};
